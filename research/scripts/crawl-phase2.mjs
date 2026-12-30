import fs from 'node:fs/promises';
import path from 'node:path';
import { connectToTarget, getPositionXeroTarget, setViewport, navigateFresh, waitFor, evaluate, sleep, writeJson } from './cdp-lib.mjs';

const ORIGIN = 'https://www.positionxero.com';
const OUT_DIR = 'research/reference/phase-2/desktop';
const DATA_DIR = 'research/measurements';
const MAX_PAGES = Number(process.env.MAX_PAGES || 70);
const ASSET_EXT = /\.(?:css|js|mjs|json|xml|txt|png|jpe?g|webp|avif|gif|svg|ico|woff2?|ttf|otf|pdf|zip|mp4|webm|map)$/i;

await fs.mkdir(OUT_DIR, { recursive: true });
await fs.mkdir(DATA_DIR, { recursive: true });
const target = await getPositionXeroTarget();
if (!target) throw new Error('Position Xero reference target not open');
const cdp = await connectToTarget(target);
await setViewport(cdp, { width: 1440, height: 900, dpr: 1, mobile: false });
const errors = [];
cdp.on('Runtime.exceptionThrown', (p) => errors.push((p.exceptionDetails?.exception?.description || p.exceptionDetails?.text || '').slice(0, 240)));

function canonicalPath(pathname) {
  if (!pathname || pathname === '/') return '/';
  let p = pathname.replace(/\/+$/, '');
  if (p === '/blog') return '/blog/';
  return p || '/';
}
function crawlKey(pathname, search = '') {
  const cp = canonicalPath(pathname);
  // Only sign-up query variants are meaningful for breadth-first crawling.
  return cp === '/sign-up' ? `${cp}${search || ''}` : cp;
}
function slugFor(route) {
  if (route === '/') return 'home';
  if (route === '/experience') return 'experience';
  return route.replace(/^\/+|\/+$/g, '').replace(/[^a-z0-9]+/gi, '-').replace(/^-+|-+$/g, '').toLowerCase() || 'root';
}

const queue = [];
const seen = new Set();
const enqueue = (url, depth, source, label) => {
  if (depth > 4) return;
  let u;
  try { u = new URL(url, ORIGIN); } catch { return; }
  if (u.origin !== ORIGIN) return;
  if (ASSET_EXT.test(u.pathname)) return;
  if (u.pathname.startsWith('/cdn-cgi/')) return;
  const key = crawlKey(u.pathname, u.search);
  if (seen.has(key)) return;
  seen.add(key);
  queue.push({ key, url: `${ORIGIN}${u.pathname}${u.search}`, depth, discoveredFrom: source, label: label || '' });
};
enqueue('/', 0, 'seed', 'seed');
enqueue('/experience', 0, 'seed', 'seed');

const pages = [];
const edges = [];
let navErrors = 0;
while (queue.length && pages.length < MAX_PAGES) {
  const item = queue.shift();
  const beforeErr = errors.length;
  let navOk = false;
  try {
    await navigateFresh(cdp, item.url);
    await waitFor(cdp, `document.readyState === 'complete'`, 45000);
    await sleep(700);
    const data = await evaluate(cdp, `(() => {
      const abs = (h) => { try { return new URL(h, location.href).href; } catch { return h; } };
      const norm = (s) => (s || '').trim().replace(/\\s+/g, ' ');
      const anchors = [...document.querySelectorAll('a[href]')].map((a, i) => {
        const r = a.getBoundingClientRect(), cs = getComputedStyle(a);
        return { index: i, href: abs(a.getAttribute('href')), rawHref: a.getAttribute('href'), label: norm(a.innerText || a.getAttribute('aria-label') || a.getAttribute('title') || ''), aria: a.getAttribute('aria-label'), target: a.getAttribute('target'), rel: a.getAttribute('rel'), visible: !!(r.width && r.height && cs.visibility !== 'hidden' && cs.display !== 'none'), rect: [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)] };
      });
      const headings = [...document.querySelectorAll('h1,h2,h3')].map(h => ({ tag: h.tagName, text: norm(h.innerText).slice(0, 220), cls: typeof h.className === 'string' ? h.className.slice(0, 80) : '' })).filter(h => h.text);
      const controls = [...document.querySelectorAll('input, select, textarea, button, [role=button], [role=tab]')].map((el, i) => {
        const r = el.getBoundingClientRect(), cs = getComputedStyle(el);
        const labelEl = el.id ? document.querySelector('label[for="' + CSS.escape(el.id) + '"]') : null;
        return { i, tag: el.tagName, type: el.getAttribute('type'), name: el.getAttribute('name'), id: el.id || null, placeholder: el.getAttribute('placeholder'), required: el.hasAttribute('required') || el.getAttribute('aria-required') === 'true', aria: el.getAttribute('aria-label'), label: norm(labelEl?.innerText || el.closest('label')?.innerText || '').slice(0, 160), text: norm(el.innerText || '').slice(0, 100), options: el.tagName === 'SELECT' ? [...el.options].map(o => ({ value: o.value, label: norm(o.textContent) })) : null, rect: [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)], visible: !!(r.width && r.height && cs.visibility !== 'hidden' && cs.display !== 'none') };
      });
      const nav = performance.getEntriesByType('navigation')[0];
      return {
        finalUrl: location.href, title: document.title, description: document.querySelector('meta[name=description]')?.getAttribute('content') || null,
        robots: document.querySelector('meta[name=robots]')?.getAttribute('content') || null,
        status: nav?.responseStatus || null, htmlLang: document.documentElement.lang,
        bodyClass: document.body.className.slice(0, 180), bodyAttrs: [...document.body.attributes].map(a => [a.name, a.value.slice(0, 80)]),
        scrollHeight: document.documentElement.scrollHeight, viewport: [innerWidth, innerHeight], anchors, headings, controls,
        hasForm: !!document.querySelector('form'), formCount: document.querySelectorAll('form').length,
        mainTextHead: norm(document.querySelector('main')?.innerText || document.body.innerText).slice(0, 700),
        canonical: document.querySelector('link[rel=canonical]')?.href || null,
        darkToggle: [...document.querySelectorAll('button, [role=button], a')].filter(el => /theme|dark|light|mode/i.test((el.getAttribute('aria-label') || '') + ' ' + (el.getAttribute('data-theme-toggle') || '') + ' ' + (typeof el.className === 'string' ? el.className : ''))).map(el => ({ text: norm(el.innerText || el.getAttribute('aria-label') || '').slice(0, 60), cls: typeof el.className === 'string' ? el.className.slice(0, 80) : '' })).slice(0, 6)
      };
    })()`);
    navOk = true;
    const shotName = `${slugFor(item.key)}.jpg`;
    const shotPath = path.join(OUT_DIR, shotName);
    const shot = await cdp.send('Page.captureScreenshot', { format: 'jpeg', quality: 72, fromSurface: true });
    await fs.writeFile(shotPath, Buffer.from(shot.data, 'base64'));

    const internal = [], external = [];
    for (const a of data.anchors) {
      let u; try { u = new URL(a.href); } catch { continue; }
      if (u.origin === ORIGIN) internal.push({ href: a.href, pathname: u.pathname, search: u.search, hash: u.hash, label: a.label, target: a.target, visible: a.visible });
      else if (/^https?:$/.test(u.protocol)) external.push({ href: a.href, host: u.host, label: a.label, target: a.target, visible: a.visible });
    }
    const page = { key: item.key, url: item.url, finalUrl: data.finalUrl, title: data.title, description: data.description, robots: data.robots, status: data.status, htmlLang: data.htmlLang, bodyClass: data.bodyClass, scrollHeight: data.scrollHeight, headings: data.headings, controls: data.controls, formCount: data.formCount, hasForm: data.hasForm, darkToggle: data.darkToggle, mainTextHead: data.mainTextHead, screenshot: shotPath, discoveredFrom: item.discoveredFrom, discoveredLabel: item.label, anchorCount: data.anchors.length, internalLinks: internal, externalLinks: external, errors: errors.slice(beforeErr) };
    pages.push(page);

    for (const l of internal) {
      const key = crawlKey(l.pathname, l.search);
      const canon = `${ORIGIN}${canonicalPath(l.pathname)}${l.search || ''}${l.hash || ''}`;
      edges.push({ from: item.key, toKey: key, toPath: canonicalPath(l.pathname), href: canon, label: l.label, visible: l.visible });
      if (!seen.has(key)) {
        // Only enqueue sign-up query variants; ignore unrelated tracking queries.
        const u = new URL(l.href);
        if (canonicalPath(u.pathname) === '/sign-up' || !u.search) {
          const nextKey = crawlKey(u.pathname, u.search);
          if (!seen.has(nextKey)) {
            seen.add(nextKey);
            queue.push({ key: nextKey, url: `${ORIGIN}${u.pathname}${u.search}`, depth: item.depth + 1, discoveredFrom: item.key, label: l.label });
          }
        }
      }
    }
    console.error(`[${pages.length}] ${item.key} (${data.anchors.length} links, ${data.controls.length} controls)`);
  } catch (e) {
    navErrors++;
    pages.push({ key: item.key, url: item.url, error: String(e.message || e).slice(0, 400), discoveredFrom: item.discoveredFrom, discoveredLabel: item.label, errors: errors.slice(beforeErr) });
    console.error(`[ERR] ${item.key}: ${String(e.message || e).slice(0, 160)}`);
  }
  await sleep(350);
}

await writeJson(path.join(DATA_DIR, 'phase2-crawl.json'), { crawledAt: new Date().toISOString(), origin: ORIGIN, start: ['/', '/experience'], maxPages: MAX_PAGES, pagesVisited: pages.length, navErrors, runtimeErrors: errors, pages, edges });
console.log(JSON.stringify({ pagesVisited: pages.length, navErrors, runtimeErrors: errors.length, queueRemaining: queue.length, routes: pages.map(p => [p.key, p.title || p.error || 'ERR', p.headings?.length || 0, p.controls?.length || 0]) }, null, 2));
cdp.close();
