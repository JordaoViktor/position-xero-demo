import { CDP, setViewport, navigateFresh, waitFor, evaluate, sleep, writeJson } from '../research/scripts/cdp-lib.mjs';

const BASE = process.env.LOCAL_URL || 'http://127.0.0.1:4173';
const list = await (await fetch('http://127.0.0.1:9222/json/list')).json();
const target = list.find((x) => x.type === 'page' && x.url.startsWith(BASE));
if (!target) throw new Error(`No target open at ${BASE}`);
const cdp = new CDP(target.webSocketDebuggerUrl);
await cdp.connect();
await cdp.send('Page.enable');
await cdp.send('Runtime.enable');
await cdp.send('Network.enable');

const runtimeErrors = [], failedRequests = [], hosts = {};
cdp.on('Runtime.exceptionThrown', (p) => runtimeErrors.push((p.exceptionDetails?.exception?.description || p.exceptionDetails?.text || '').slice(0, 300)));
cdp.on('Runtime.consoleAPICalled', (p) => { if (p.type === 'error') runtimeErrors.push('console: ' + p.args.map((a) => a.value ?? a.description ?? '').join(' ').slice(0, 300)); });
cdp.on('Network.responseReceived', (p) => { if (p.response.status >= 400) failedRequests.push({ status: p.response.status, url: p.response.url }); });
cdp.on('Network.loadingFailed', (p) => failedRequests.push({ failed: p.errorText, requestId: p.requestId }));
cdp.on('Network.requestWillBeSent', (p) => { try { const u = new URL(p.request.url); if (u.protocol.startsWith('http')) hosts[u.host] = (hosts[u.host] || 0) + 1; } catch {} });

const checks = [];
const check = (name, pass, detail) => checks.push({ name, pass: !!pass, detail });
async function load(vp) {
  await setViewport(cdp, vp);
  await navigateFresh(cdp, `${BASE}/experience`);
  await waitFor(cdp, `document.readyState === 'complete'`, 45000);
  await waitFor(cdp, `!!document.querySelector('#calc-worth')`, 45000);
  await waitFor(cdp, `document.body.getAttribute('data-gl-ready') === 'true'`, 30000).catch(() => null);
  await sleep(4400);
}
const report = { base: BASE, capturedAt: new Date().toISOString(), checks: [] };

await load({ width: 1440, height: 900, dpr: 1, mobile: false });
const desktop = await evaluate(cdp, `({ url: location.href, title: document.title, robots: document.querySelector('meta[name=robots]')?.content, doc: document.documentElement.scrollHeight, max: document.documentElement.scrollHeight - innerHeight, canvases: document.querySelectorAll('canvas').length, glReady: document.body.getAttribute('data-gl-ready'), glCanvas: (() => { const c = document.querySelector('#gl-canvas canvas'); return c ? [c.width, c.height] : null; })(), loader: getComputedStyle(document.getElementById('loading')).visibility })`);
check('desktop loads /experience', desktop.url === `${BASE}/experience`, desktop.url);
check('desktop doc height 32149', desktop.doc === 32149, desktop.doc);
check('desktop maxScroll 31249', desktop.max === 31249, desktop.max);
check('desktop 5 canvases', desktop.canvases === 5, desktop.canvases);
check('desktop GL canvas 1440x900', desktop.glCanvas?.[0] === 1440 && desktop.glCanvas?.[1] === 900, desktop.glCanvas);
check('desktop gl-ready true', desktop.glReady === 'true', desktop.glReady);
check('noindex present', desktop.robots === 'noindex, nofollow, noarchive', desktop.robots);

// Calculator at ~42%
await evaluate(cdp, `window.scrollTo(0, 13250)`); await sleep(900);
const calcVisible = await evaluate(cdp, `Number(parseFloat(getComputedStyle(document.querySelector('.calc')).opacity).toFixed(3))`);
check('calculator overlay visible at 42%', calcVisible > 0.95, calcVisible);
await evaluate(cdp, `(() => { const one = (id, v) => { const el = document.getElementById(id); const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set; setter.call(el, String(v)); el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); }; one('calc-worth', 4250); one('calc-leads', 47); one('calc-close', 23); })()`); await sleep(180);
const calc = await evaluate(cdp, `({ annual: document.getElementById('calc-annual').textContent, monthly: document.getElementById('calc-monthly').textContent, customers: document.getElementById('calc-customers').textContent })`);
check('calculator annual R551,310', calc.annual === 'R551,310', calc.annual);
check('calculator monthly R45,943', calc.monthly === 'R45,943', calc.monthly);
check('calculator customers 11', calc.customers === '11', calc.customers);

// Wheel smooth-scroll on a fresh page
await load({ width: 1440, height: 900, dpr: 1, mobile: false });
await evaluate(cdp, `window.scrollTo(0, 0)`); await sleep(300);
const t0 = Date.now();
await cdp.send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: 720, y: 450, deltaX: 0, deltaY: 600 });
await sleep(100); const midY = await evaluate(cdp, 'Math.round(scrollY)');
await sleep(1500 - (Date.now() - t0)); const endY = await evaluate(cdp, 'Math.round(scrollY)');
check('wheel smoothing: moves gradually (0 < y(100ms) < 1200)', midY > 0 && midY < 1200, { midY, endY });
check('wheel smoothing: settles at 1200', endY === 1200, endY);

// Mobile
await load({ width: 390, height: 844, dpr: 1, mobile: true });
const mobile = await evaluate(cdp, `({ doc: document.documentElement.scrollHeight, max: document.documentElement.scrollHeight - innerHeight, canvases: document.querySelectorAll('canvas').length, glReady: document.body.getAttribute('data-gl-ready'), glCanvas: (() => { const c = document.querySelector('#gl-canvas canvas'); return c ? [c.width, c.height] : null; })() })`);
check('mobile doc height 37160', mobile.doc === 37160, mobile.doc);
check('mobile maxScroll 36316', mobile.max === 36316, mobile.max);
check('mobile 5 canvases', mobile.canvases === 5, mobile.canvases);
check('mobile GL canvas 390x844', mobile.glCanvas?.[0] === 390 && mobile.glCanvas?.[1] === 844, mobile.glCanvas);

await evaluate(cdp, `document.querySelector('.hamburger').click()`); await sleep(500);
const open = await evaluate(cdp, `({ vis: getComputedStyle(document.querySelector('.side-menu')).visibility, expanded: document.querySelector('.hamburger').getAttribute('aria-expanded'), bodyOverflow: getComputedStyle(document.body).overflow })`);
check('mobile menu opens', open.vis === 'visible' && open.expanded === 'true', open);
check('mobile menu locks body scroll', open.bodyOverflow === 'hidden', open.bodyOverflow);
await cdp.send('Input.dispatchKeyEvent', { type: 'rawKeyDown', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27, nativeVirtualKeyCode: 27 });
await cdp.send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27, nativeVirtualKeyCode: 27 });
await sleep(400);
const closed = await evaluate(cdp, `({ vis: getComputedStyle(document.querySelector('.side-menu')).visibility, expanded: document.querySelector('.hamburger').getAttribute('aria-expanded') })`);
check('mobile menu closes on Escape', closed.vis === 'hidden' && closed.expanded === 'false', closed);

report.desktop = desktop; report.mobile = mobile; report.calculator = calc; report.checks = checks; report.hosts = hosts; report.runtimeErrors = runtimeErrors; report.failedRequests = failedRequests;
report.passed = checks.filter((c) => c.pass).length; report.failed = checks.filter((c) => !c.pass).length;
await writeJson('artifacts/visual/validation-report.json', report);
console.log(JSON.stringify({ passed: report.passed, failed: report.failed, failedChecks: checks.filter((c) => !c.pass), hosts, runtimeErrors, failedRequests }, null, 2));
cdp.close();
if (report.failed > 0 || runtimeErrors.length || failedRequests.length) process.exit(1);
