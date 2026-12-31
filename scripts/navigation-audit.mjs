import { chromium } from 'playwright-core';
import { spawn } from 'node:child_process';
import fs from 'node:fs/promises';
import path from 'node:path';

const PORT = Number(process.env.AUDIT_PORT || 4192);
const BASE = `http://127.0.0.1:${PORT}`;
const CHROME = process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const inventory = JSON.parse(await fs.readFile('docs/reverse-engineering/phase-2-route-inventory.json', 'utf8'));
const expected = [...new Set(inventory.routes.map((r) => r.path).concat('/services', '/home'))].sort();
const expectedSet = new Set(expected);
const norm = (u, base = BASE) => {
  const x = new URL(u, base);
  if (x.origin !== new URL(BASE).origin) return null;
  let p = x.pathname.replace(/\/+$/, '') || '/';
  if (p === '/blog') p = '/blog/';
  return { path: p, search: x.search, hash: x.hash };
};
let server, browser;
const report = {
  startedAt: new Date().toISOString(),
  base: BASE,
  method: 'Phase 3 Playwright BFS from / and /experience on the local production preview; immersive routes wait for documentElement.dataset.experienceReady === "true"; no form submissions, no external navigation.',
  expectedRoutes: expected.length,
  pages: {},
  brokenInternalLinks: [],
  placeholderLinks: [],
  unknownInternalLinks: [],
  externalLinks: [],
  reachability: {},
  coverage: {},
};
try {
  server = spawn(process.execPath, [path.resolve('node_modules/vite/bin/vite.js'), 'preview', '--host', '127.0.0.1', '--port', String(PORT), '--bypass-lock'], { stdio: 'ignore' });
  for (const start = Date.now(); ;) { try { if ((await fetch(BASE)).ok) break; } catch {} if (Date.now() - start > 20000) throw new Error('preview timeout'); await new Promise((r) => setTimeout(r, 150)); }
  browser = await chromium.launch({ executablePath: CHROME, headless: true, args: ['--no-sandbox', '--use-angle=metal', '--enable-webgl'] });
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  const runtimeErrors = [];
  let currentPath = '/';
  page.on('pageerror', (e) => runtimeErrors.push({ path: currentPath, message: e.message }));

  const load = async (p) => {
    currentPath = p;
    const target = p === '/sign-up' ? '/sign-up?package=minimum&billing=monthly&currency=ZAR' : p;
    const immersive = p === '/experience' || p === '/';
    const resp = await page.goto(BASE + target, { waitUntil: immersive ? 'load' : 'domcontentloaded', timeout: 45000 });
    const status = resp ? resp.status() : 0;
    if (immersive) {
      await page.waitForFunction(() => document.documentElement.dataset.experienceReady === 'true', { timeout: 30000 }).catch(() => {});
    } else {
      await page.waitForSelector('#main', { timeout: 15000 }).catch(() => {});
    }
    return status;
  };

  const seenReach = new Set();
  const queue = ['/', '/experience'];
  while (queue.length) {
    const current = queue.shift();
    if (seenReach.has(current)) continue;
    seenReach.add(current);
    await load(current);
    await page.waitForTimeout(current === '/experience' || current === '/' ? 500 : 100);
    const links = await page.locator('a[href]').evaluateAll((as) => as.map((a) => ({ href: a.getAttribute('href'), text: (a.innerText || a.getAttribute('aria-label') || '').trim() })));
    for (const { href, text } of links) {
      if (href == null || href === '' || href === '#' || href.startsWith('javascript:')) { report.placeholderLinks.push({ from: current, href, text }); continue; }
      if (href.startsWith('#')) continue;
      if (/^(mailto:|tel:)/i.test(href)) {
        const u = new URL(href, BASE + current);
        report.externalLinks.push({ from: current, href: u.href, host: u.host, protocol: u.protocol, label: text.slice(0, 90) });
        continue;
      }
      const found = norm(href, BASE + current);
      if (!found) {
        if (/^https?:/i.test(href)) {
          const u = new URL(href, BASE + current);
          report.externalLinks.push({ from: current, href: u.href, host: u.host, protocol: u.protocol, label: text.slice(0, 90) });
        }
        continue;
      }
      if (!expectedSet.has(found.path)) { report.unknownInternalLinks.push({ from: current, href, path: found.path, text }); continue; }
      if (seenReach.size < 80 && !seenReach.has(found.path)) queue.push(found.path);
    }
  }

  for (const p of expected) {
    const status = await load(p);
    const immersive = p === '/experience' || p === '/';
    if (immersive) await page.waitForTimeout(400);
    const info = await page.evaluate((isImmersive) => {
      const h1 = (document.querySelector('h1')?.innerText || '').trim();
      const robots = document.querySelector('meta[name=robots]')?.content || '';
      if (isImmersive) {
        const chapters = document.querySelectorAll('#chapters');
        const sections = document.querySelectorAll('.exp-chapter');
        const active = document.querySelector('.exp-chapter[data-active="true"]');
        return {
          title: document.title,
          h1,
          robots,
          hasChapters: chapters.length > 0,
          chapterSections: sections.length,
          hasActive: !!active,
          activeTextLength: (active?.innerText || '').trim().length,
        };
      }
      return {
        title: document.title,
        h1,
        robots,
        hasMain: !!document.querySelector('#main'),
        textLength: (document.querySelector('main')?.innerText || '').trim().length,
      };
    }, immersive);
    const noindex = /noindex/.test(info.robots);
    if (immersive) {
      const ok = status === 200 && info.hasChapters && info.chapterSections === 7 && Boolean(info.h1) && info.activeTextLength > 100 && noindex;
      report.pages[p] = {
        status,
        kind: 'immersive',
        title: info.title,
        h1: info.h1.slice(0, 140),
        noindex,
        hasChapters: info.hasChapters,
        chapterSections: info.chapterSections,
        hasActiveChapter: info.hasActive,
        activeChapterTextLength: info.activeTextLength,
        ok,
      };
      if (!ok) report.brokenInternalLinks.push({ path: p, status, h1: info.h1, hasChapters: info.hasChapters, chapterSections: info.chapterSections, activeTextLength: info.activeTextLength, noindex });
    } else {
      const ok = status === 200 && info.hasMain && Boolean(info.h1) && info.textLength > 100 && !/isn’t in this demo/.test(info.h1) && noindex;
      report.pages[p] = {
        status,
        kind: 'conventional',
        title: info.title,
        h1: info.h1.slice(0, 140),
        contentChars: info.textLength,
        noindex,
        ok,
      };
      if (!ok) report.brokenInternalLinks.push({ path: p, status, h1: info.h1, contentChars: info.textLength, noindex });
    }
  }

  const implemented = Object.values(report.pages).filter((x) => x.ok).length;
  report.reachability = { fromRoots: [...seenReach].sort(), count: seenReach.size, expectedCount: expected.length };
  report.coverage = {
    expected,
    implemented,
    verified: implemented,
    reachableFromRoots: expected.filter((p) => seenReach.has(p)).length,
    unverifiedRoutes: expected.filter((p) => !report.pages[p]?.ok),
    missingFromRootReachability: expected.filter((p) => !seenReach.has(p)),
    blocked: [],
    intentionallyExternal: [...new Set(report.externalLinks.map((x) => x.host))].sort(),
    runtimeErrors,
  };
  report.finishedAt = new Date().toISOString();
  await fs.writeFile('docs/phase-3-navigation-audit.json', JSON.stringify(report, null, 2));
  const failed = report.unknownInternalLinks.length > 0 || report.placeholderLinks.length > 0 || report.brokenInternalLinks.length > 0 || report.coverage.unverifiedRoutes.length > 0 || report.coverage.missingFromRootReachability.length > 0 || report.externalLinks.length > 0 || runtimeErrors.length > 0;
  console.log(JSON.stringify({
    coverage: {
      expected: report.coverage.expected.length,
      implemented,
      verified: report.coverage.verified,
      reachable: report.coverage.reachableFromRoots,
      unknownLinks: report.unknownInternalLinks.length,
      placeholders: report.placeholderLinks.length,
      broken: report.brokenInternalLinks.length,
      externalLinks: report.externalLinks.length,
      runtimeErrors: runtimeErrors.length,
    },
    homeReach: seenReach.has('/'),
    experienceReach: seenReach.has('/experience'),
    failed,
  }, null, 2));
  if (failed) process.exitCode = 1;
} finally {
  await browser?.close();
  server?.kill();
}
