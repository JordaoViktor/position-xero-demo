import { chromium } from 'playwright-core';
import { spawn } from 'node:child_process';
import fs from 'node:fs/promises';
import path from 'node:path';

const PORT = Number(process.env.VISUAL_PORT || 4191);
const BASE = `http://127.0.0.1:${PORT}`;
const CHROME = process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const OUT = 'artifacts/visual/phase-3';
const VPS = [
  ['desktop', 1440, 900], ['v1280', 1280, 800], ['tablet', 768, 1024], ['mobile', 390, 844], ['mobile-small', 360, 800],
];
const PCTS = [0, 5, 10, 15, 20, 25, 30, 34, 35, 40, 44, 45, 50, 55, 58, 60, 65, 70, 73, 75, 80, 85, 90, 91, 95, 100];
const ROUTES = [
  ['home', '/home'], ['packages', '/packages'], ['sign-up', '/sign-up?package=minimum&billing=monthly&currency=USD'],
  ['work', '/work'], ['about', '/about'], ['contact', '/contact'], ['faq', '/faq'], ['blog', '/blog/'],
  ['cost-calculator', '/website-cost-calculator-south-africa'], ['get-started', '/get-started'],
];

const pad3 = (n) => String(n).padStart(3, '0');
const audit = { runtimeErrors: [], consoleErrors: [], failedLocalRequests: [], externalRequests: [], readinessErrors: [] };

let server, browser;
try {
  server = spawn(process.execPath, [path.resolve('node_modules/vite/bin/vite.js'), 'preview', '--host', '127.0.0.1', '--port', String(PORT), '--bypass-lock'], { stdio: 'ignore' });
  const start = Date.now();
  for (;;) { try { if ((await fetch(BASE)).ok) break; } catch {} if (Date.now() - start > 20000) throw new Error('server timeout'); await new Promise((r) => setTimeout(r, 150)); }
  browser = await chromium.launch({ executablePath: CHROME, headless: true, args: ['--no-sandbox', '--use-angle=metal', '--enable-webgl'] });

  const manifest = {
    capturedAt: new Date().toISOString(),
    base: BASE,
    browser: 'Chrome headless via playwright-core',
    currencyForComparison: 'USD (px-demo:currency init script)',
    viewports: VPS.map((v) => ({ id: v[0], width: v[1], height: v[2] })),
    progressPoints: PCTS.map((p) => p / 100),
    captures: [],
    counts: {},
  };

  const attachAudit = (page, label) => {
    page.on('pageerror', (e) => audit.runtimeErrors.push({ page: label, message: e.message }));
    page.on('console', (msg) => {
      if (msg.type() === 'error') audit.consoleErrors.push({ page: label, message: msg.text() });
    });
    page.on('requestfailed', (req) => {
      const url = req.url();
      try {
        const u = new URL(url);
        if (u.origin === new URL(BASE).origin) audit.failedLocalRequests.push({ page: label, url: url.replace(BASE, ''), error: req.failure()?.errorText || 'failed' });
      } catch {}
    });
    page.on('response', (resp) => {
      const url = resp.url();
      const u = (() => { try { return new URL(url); } catch { return null; } })();
      if (!u) return;
      if (u.origin === new URL(BASE).origin) {
        if (resp.status() >= 400) audit.failedLocalRequests.push({ page: label, url: url.replace(BASE, ''), status: resp.status() });
      } else if ((u.protocol === 'http:' || u.protocol === 'https:') && u.origin !== new URL(BASE).origin) {
        audit.externalRequests.push({ page: label, url });
      }
    });
  };

  const newContext = async (width, height) => {
    const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1 });
    await context.addInitScript(() => {
      try { if (location.origin.startsWith('http://127.0.0.1')) localStorage.setItem('px-demo:currency', JSON.stringify('USD')); } catch {}
    });
    return context;
  };

  for (const [vpId, width, height] of VPS) {
    const dir = path.join(OUT, vpId);
    await fs.mkdir(dir, { recursive: true });
    const context = await newContext(width, height);
    const page = await context.newPage();
    attachAudit(page, vpId);

    for (const pct of PCTS) {
      const pct3 = pad3(pct);
      const route = `/?progress=${pct / 100}&still=1`;
      const label = `${vpId} progress-${pct3}`;
      await page.goto(BASE + route, { waitUntil: 'load', timeout: 60000 });
      try {
        await page.waitForFunction(() => document.documentElement.dataset.experienceReady === 'true', { timeout: 30000 });
      } catch (error) {
        audit.readinessErrors.push({ page: label, route, message: error.message.split('\n')[0] });
      }
      await page.waitForTimeout(300);
      const file = path.join(dir, `progress-${pct3}.png`);
      await page.screenshot({ path: file, type: 'png' });
      manifest.captures.push({ viewport: vpId, route, slug: `progress-${pct3}`, file, width, height, progress: pct / 100, kind: 'immersive' });
      console.error('captured', vpId, `progress-${pct3}`);
    }

    {
      const route = '/experience?progress=0.24&still=1';
      const label = `${vpId} alias-proof`;
      await page.goto(BASE + route, { waitUntil: 'load', timeout: 60000 });
      try {
        await page.waitForFunction(() => document.documentElement.dataset.experienceReady === 'true', { timeout: 30000 });
      } catch (error) {
        audit.readinessErrors.push({ page: label, route, message: error.message.split('\n')[0] });
      }
      await page.waitForTimeout(300);
      const file = path.join(dir, 'alias-proof.png');
      await page.screenshot({ path: file, type: 'png' });
      manifest.captures.push({ viewport: vpId, route, slug: 'alias-proof', file, width, height, progress: 0.24, kind: 'immersive-alias' });
      console.error('captured', vpId, 'alias-proof');
    }

    {
      const route = '/?still=1';
      const label = `${vpId} light-more`;
      await page.goto(BASE + route, { waitUntil: 'load', timeout: 60000 });
      try {
        await page.waitForFunction(() => document.documentElement.dataset.experienceReady === 'true', { timeout: 30000 });
      } catch (error) {
        audit.readinessErrors.push({ page: label, route, message: error.message.split('\n')[0] });
      }
      await page.waitForTimeout(200);
      await page.evaluate(() => {
        const el = document.getElementById('more');
        if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY);
      });
      await page.waitForTimeout(450);
      const file = path.join(dir, 'light-more.png');
      await page.screenshot({ path: file, type: 'png' });
      manifest.captures.push({ viewport: vpId, route: '/?still=1#more', slug: 'light-more', file, width, height, kind: 'immersive-light' });
      console.error('captured', vpId, 'light-more');
    }

    for (const [slug, route] of ROUTES) {
      await page.goto(BASE + route, { waitUntil: 'domcontentloaded', timeout: 45000 });
      await page.waitForSelector('#main');
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(400);
      const file = path.join(dir, `${slug}.jpg`);
      await page.screenshot({ path: file, type: 'jpeg', quality: 90 });
      manifest.captures.push({ viewport: vpId, route, slug, file, width, height, kind: 'conventional' });
      console.error('captured', vpId, slug);
    }

    await context.close();
  }

  const stateDir = path.join(OUT, 'states');
  await fs.mkdir(stateDir, { recursive: true });
  const ctx = await newContext(1440, 900);
  const p = await ctx.newPage();
  attachAudit(p, 'states');

  await p.goto(BASE + '/packages', { waitUntil: 'domcontentloaded' }); await p.waitForSelector('#plans');
  await p.locator('[data-packages-billing="yearly"]').click(); await p.waitForTimeout(200);
  let stateFile = path.join(stateDir, 'packages-yearly.jpg');
  await p.screenshot({ path: stateFile, type: 'jpeg', quality: 90 });
  manifest.captures.push({ viewport: 'desktop', route: '/packages?state=yearly', slug: 'state-packages-yearly', file: stateFile, width: 1440, height: 900, stateOnly: true, kind: 'state' });

  await p.goto(BASE + '/sign-up?package=standard&billing=yearly&currency=ZAR', { waitUntil: 'domcontentloaded' }); await p.waitForSelector('#signup-form');
  await p.fill('#su-business', 'Demo Plumbing Co.'); await p.fill('#su-name', 'Alex Example'); await p.fill('#su-cell', '+27 00 000 0000'); await p.fill('#su-email', 'alex@example.test'); await p.check('input[name=agree]');
  await p.locator('#signup-submit').click(); await p.waitForSelector('#checkout-dialog[open]'); await p.waitForTimeout(200);
  stateFile = path.join(stateDir, 'sign-up-checkout-dialog.jpg');
  await p.screenshot({ path: stateFile, type: 'jpeg', quality: 90 });
  manifest.captures.push({ viewport: 'desktop', route: '/sign-up?state=checkout-dialog', slug: 'state-sign-up-checkout-dialog', file: stateFile, width: 1440, height: 900, stateOnly: true, kind: 'state' });

  await p.goto(BASE + '/website-cost-calculator-south-africa', { waitUntil: 'domcontentloaded' }); await p.waitForSelector('#cost-output-inner');
  await p.locator('input[name=who][value=package]').check(); await p.locator('input[name=shop]').check(); await p.waitForTimeout(150);
  stateFile = path.join(stateDir, 'cost-calculator-quote.jpg');
  await p.screenshot({ path: stateFile, type: 'jpeg', quality: 90 });
  manifest.captures.push({ viewport: 'desktop', route: '/website-cost-calculator?state=quote', slug: 'state-cost-calculator-quote', file: stateFile, width: 1440, height: 900, stateOnly: true, kind: 'state' });

  await p.goto(BASE + '/home', { waitUntil: 'domcontentloaded' }); await p.waitForSelector('.home-hero');
  await p.locator('[data-theme-toggle]').first().click(); await p.waitForTimeout(250);
  stateFile = path.join(stateDir, 'home-dark.jpg');
  await p.screenshot({ path: stateFile, type: 'jpeg', quality: 90 });
  manifest.captures.push({ viewport: 'desktop', route: '/home?state=dark', slug: 'state-home-dark', file: stateFile, width: 1440, height: 900, stateOnly: true, kind: 'state' });

  {
    const route = '/?progress=0.51&still=1';
    await p.goto(BASE + route, { waitUntil: 'load', timeout: 60000 });
    try {
      await p.waitForFunction(() => document.documentElement.dataset.experienceReady === 'true', { timeout: 30000 });
    } catch (error) {
      audit.readinessErrors.push({ page: 'states experience-calculator', route, message: error.message.split('\n')[0] });
    }
    await p.waitForTimeout(300);
    await p.fill('#exp-calc-visitors', '2000');
    await p.fill('#exp-calc-rate', '4');
    await p.fill('#exp-calc-value', '5000');
    await p.waitForTimeout(200);
    stateFile = path.join(stateDir, 'experience-calculator.png');
    await p.screenshot({ path: stateFile, type: 'png' });
    manifest.captures.push({ viewport: 'desktop', route, slug: 'state-experience-calculator', file: stateFile, width: 1440, height: 900, stateOnly: true, kind: 'state' });
  }
  await ctx.close();

  manifest.counts = {
    total: manifest.captures.length,
    immersiveProgress: manifest.captures.filter((c) => c.kind === 'immersive').length,
    immersiveAlias: manifest.captures.filter((c) => c.kind === 'immersive-alias').length,
    immersiveLight: manifest.captures.filter((c) => c.kind === 'immersive-light').length,
    conventional: manifest.captures.filter((c) => c.kind === 'conventional').length,
    states: manifest.captures.filter((c) => c.kind === 'state').length,
  };
  manifest.audit = audit;
  manifest.finishedAt = new Date().toISOString();
  await fs.writeFile(path.join(OUT, 'local-manifest.json'), JSON.stringify(manifest, null, 2));

  const failed = audit.runtimeErrors.length || audit.consoleErrors.length || audit.failedLocalRequests.length || audit.externalRequests.length || audit.readinessErrors.length;
  console.log(JSON.stringify({
    counts: manifest.counts,
    audit: {
      runtimeErrors: audit.runtimeErrors.length,
      consoleErrors: audit.consoleErrors.length,
      failedLocalRequests: audit.failedLocalRequests.length,
      externalRequests: audit.externalRequests.length,
      readinessErrors: audit.readinessErrors.length,
    },
    failed: Boolean(failed),
  }, null, 2));
  if (failed) {
    console.error(JSON.stringify(audit, null, 2));
    process.exitCode = 1;
  }
} finally {
  await browser?.close();
  server?.kill();
}
