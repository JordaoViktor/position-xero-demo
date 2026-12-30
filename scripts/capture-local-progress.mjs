import fs from 'node:fs/promises';
import path from 'node:path';
import { CDP, setViewport, navigateFresh, waitFor, evaluate, screenshot, sleep, writeJson } from '../research/scripts/cdp-lib.mjs';

const BASE = process.env.LOCAL_URL || 'http://127.0.0.1:5173';
const VIEWPORTS = {
  desktop: { width: 1440, height: 900, dpr: 1, mobile: false },
  mobile: { width: 390, height: 844, dpr: 1, mobile: true },
};
const list = await (await fetch('http://127.0.0.1:9222/json/list')).json();
const target = list.find((x) => x.type === 'page' && x.url.startsWith(BASE));
if (!target) throw new Error('Local target not open');
const cdp = new CDP(target.webSocketDebuggerUrl);
await cdp.connect();
await cdp.send('Page.enable');
await cdp.send('Runtime.enable');
await cdp.send('Network.enable');
const errors = [], failures = [];
cdp.on('Runtime.exceptionThrown', (p) => errors.push((p.exceptionDetails?.exception?.description || p.exceptionDetails?.text || '').slice(0, 300)));
cdp.on('Runtime.consoleAPICalled', (p) => { if (p.type === 'error') errors.push('console: ' + p.args.map((a) => a.value ?? a.description ?? '').join(' ').slice(0, 300)); });
cdp.on('Network.responseReceived', (p) => { if (p.response.status >= 400) failures.push({ status: p.response.status, url: p.response.url }); });
cdp.on('Network.loadingFailed', (p) => failures.push({ failed: p.errorText, requestId: p.requestId }));

const report = { base: BASE, capturedAt: new Date().toISOString(), stableIdleReference: 'research/reference', viewports: {} };
for (const [vpId, vp] of Object.entries(VIEWPORTS)) {
  const outDir = path.join('artifacts/visual', `local-${vpId}`);
  await fs.mkdir(outDir, { recursive: true });
  await setViewport(cdp, vp);
  await navigateFresh(cdp, `${BASE}/experience`);
  await waitFor(cdp, `document.readyState === 'complete'`, 45000);
  await waitFor(cdp, `!!document.querySelector('#calc-worth')`, 45000);
  await waitFor(cdp, `document.body.getAttribute('data-gl-ready') === 'true'`, 30000).catch(() => null);
  await sleep(4500);
  const base = await evaluate(cdp, `({ docHeight: document.documentElement.scrollHeight, maxScroll: document.documentElement.scrollHeight - innerHeight, canvases: document.querySelectorAll('canvas').length, glReady: document.body.getAttribute('data-gl-ready'), htmlClass: document.documentElement.className, robots: document.querySelector('meta[name=robots]')?.content })`);
  const samples = [];
  for (let p = 0; p <= 100; p += 2) {
    await evaluate(cdp, `window.scrollTo(0, Math.round((${base.maxScroll}) * ${p / 100})); new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))`);
    await sleep(650);
    const s = await evaluate(cdp, `({ y: Math.round(scrollY), fixed: [...document.querySelectorAll('*')].filter(el => { const cs = getComputedStyle(el); const r = el.getBoundingClientRect(); return cs.position === 'fixed' && r.width > 8 && r.height > 8 && parseFloat(cs.opacity || '1') > 0.02 && cs.visibility !== 'hidden'; }).map(el => (typeof el.className === 'string' ? el.className : el.tagName).slice(0, 40)).slice(0, 6) })`);
    const file = path.join(outDir, `progress-${String(p).padStart(3, '0')}.jpg`);
    const res = await cdp.send('Page.captureScreenshot', { format: 'jpeg', quality: 86, fromSurface: true });
    await fs.writeFile(file, Buffer.from(res.data, 'base64'));
    samples.push({ progress: p, ...s, image: file });
    if (p % 20 === 0) console.error(vpId, p, s.y);
  }
  report.viewports[vpId] = { base, samples };
}
report.errors = errors;
report.failures = failures;
await writeJson('artifacts/visual/local-capture-report.json', report);
console.log(JSON.stringify({ bases: Object.fromEntries(Object.entries(report.viewports).map(([k, v]) => [k, v.base])), errors: errors.length, failures: failures.slice(0, 20), counts: Object.fromEntries(Object.entries(report.viewports).map(([k, v]) => [k, v.samples.length])) }, null, 2));
cdp.close();
