import fs from 'node:fs/promises';
import { connectToTarget, getPositionXeroTarget, setViewport, navigateFresh, waitFor, evaluate, sleep, writeJson, TARGET_URL } from './cdp-lib.mjs';

const VIEWPORTS = {
  desktop: { width: 1440, height: 900, dpr: 1, mobile: false },
  mobile: { width: 390, height: 844, dpr: 1, mobile: true },
};
const target = await getPositionXeroTarget();
if (!target) throw new Error('Position Xero target not open');
const cdp = await connectToTarget(target);
const errors = [];
cdp.on('Runtime.exceptionThrown', (p) => errors.push({ kind: 'exception', text: (p.exceptionDetails?.exception?.description || p.exceptionDetails?.text || '').slice(0, 300) }));
cdp.on('Runtime.consoleAPICalled', (p) => { if (p.type === 'error') errors.push({ kind: 'console.error', text: p.args?.map(a => a.value ?? a.description ?? '').join(' ').slice(0, 300) }); });

async function reset(vp) {
  await setViewport(cdp, vp);
  await navigateFresh(cdp);
  await waitFor(cdp, `document.readyState === 'complete'`);
  await waitFor(cdp, `document.fonts.status === 'loaded'`, 30000).catch(() => null);
  await waitFor(cdp, `!!document.querySelector('#calc-worth')`, 45000);
  await sleep(4200);
}
async function wheel(deltaY, x = 720, y = 450) {
  await cdp.send('Input.dispatchMouseEvent', { type: 'mouseWheel', x, y, deltaX: 0, deltaY });
}
async function key(k, code, vk) {
  await cdp.send('Input.dispatchKeyEvent', { type: 'rawKeyDown', key: k, code, windowsVirtualKeyCode: vk, nativeVirtualKeyCode: vk });
  await cdp.send('Input.dispatchKeyEvent', { type: 'keyUp', key: k, code, windowsVirtualKeyCode: vk, nativeVirtualKeyCode: vk });
  await sleep(100);
}
const y = () => evaluate(cdp, 'Math.round(scrollY)');
const layerSnapshot = () => evaluate(cdp, `(() => {
  const g = (s) => { const e = document.querySelector(s); if (!e) return null; const cs = getComputedStyle(e); return Number(parseFloat(cs.opacity).toFixed(3)); };
  return { y: Math.round(scrollY), docHeight: document.documentElement.scrollHeight, maxScroll: document.documentElement.scrollHeight - innerHeight, vw: innerWidth, vh: innerHeight,
    layers: { mission: g('.mv--mission'), vision: g('.mv--vision'), service: g('.service-layer'), calc: g('.calc'), cognexa: g('.cognexa') }, htmlClass: document.documentElement.className };
})()`);

const result = { capturedAt: new Date().toISOString(), environment: { userAgent: await evaluate(cdp, 'navigator.userAgent') } };

// 1. Smooth scrolling, wheel vs programmatic, reverse + rapid input
await reset(VIEWPORTS.desktop);
await evaluate(cdp, `window.scrollTo(0, 0)`);
await sleep(300);
await evaluate(cdp, `window.scrollTo(0, 5000)`);
result.smoothScroll = { programmatic: { requested: 5000, immediateY: await y() } };
await evaluate(cdp, `window.scrollTo(0, 0)`);
await sleep(700);
{
  const t0 = Date.now();
  await wheel(600);
  const samples = [];
  for (const dt of [0, 33, 50, 100, 150, 200, 300, 400, 600, 800, 1000, 1300, 1600]) {
    const wait = dt - (Date.now() - t0); if (wait > 0) await sleep(wait);
    samples.push({ t: Date.now() - t0, y: await y() });
  }
  result.smoothScroll.wheelDown = { deltaY: 600, samples, htmlClassAfter: await evaluate(cdp, 'document.documentElement.className') };
  const t1 = Date.now();
  await wheel(-800);
  const rev = [];
  for (const dt of [0, 50, 100, 200, 300, 500, 800, 1200, 1600]) {
    const wait = dt - (Date.now() - t1); if (wait > 0) await sleep(wait);
    rev.push({ t: Date.now() - t1, y: await y() });
  }
  result.smoothScroll.wheelReverse = { deltaY: -800, samples: rev };
}
await evaluate(cdp, `window.scrollTo(0, 0)`); await sleep(600);
{
  const t0 = Date.now();
  for (let i = 0; i < 8; i++) { await wheel(800); await sleep(35); }
  const samples = [];
  for (const dt of [100, 250, 500, 1000, 1500, 2000, 2500, 3000]) {
    const wait = dt - (Date.now() - t0); if (wait > 0) await sleep(wait);
    samples.push({ t: Date.now() - t0, y: await y() });
  }
  result.smoothScroll.rapidWheel = { events: 8, deltaYEach: 800, intervalMs: 35, samples };
}

// 2. Reverse-scroll state parity at 50%
{
  const jump = async (p) => { const max = await evaluate(cdp, 'document.documentElement.scrollHeight - innerHeight'); await evaluate(cdp, `window.scrollTo(0, ${Math.round(max * p / 100)})`); await sleep(900); return layerSnapshot(); };
  await evaluate(cdp, `window.scrollTo(0, 0)`); await sleep(400);
  const forward50 = await jump(50); const forward80 = await jump(80); const reverse50 = await jump(50);
  result.reverseScroll = { forward50, forward80, reverse50, parityAt50: forward50.layers.vision === reverse50.layers.vision && forward50.layers.service === reverse50.layers.service && forward50.layers.cognexa === reverse50.layers.cognexa };
}

// 3. Live resize
{
  await evaluate(cdp, `window.scrollTo(0, 13250)`); await sleep(900);
  const before = await layerSnapshot();
  await setViewport(cdp, { width: 1280, height: 720, dpr: 1, mobile: false }); await sleep(1000);
  const after = await layerSnapshot();
  await setViewport(cdp, VIEWPORTS.desktop); await sleep(1000);
  const back = await layerSnapshot();
  result.resize = { before, after, back };
}

// 4. Keyboard tab order and focus styles (fresh desktop)
await reset(VIEWPORTS.desktop);
{
  const active = () => evaluate(cdp, `(() => { const e = document.activeElement, cs = getComputedStyle(e), r = e.getBoundingClientRect(); return { tag: e.tagName, text: (e.innerText || e.getAttribute('aria-label') || '').trim().replace(/\\s+/g, ' ').slice(0, 70), href: e.getAttribute('href'), rect: [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)], outline: [cs.outlineStyle, cs.outlineWidth, cs.outlineColor, cs.outlineOffset], shadow: cs.boxShadow, color: cs.color, bg: cs.backgroundColor }; })()`);
  const tabs = [];
  for (let i = 0; i < 7; i++) { await key('Tab', 'Tab', 9); tabs.push(await active()); }
  result.keyboard = { tabs };
}
// 5. Hover states
{
  const headerAnchors = await evaluate(cdp, `[...document.querySelectorAll('header a')].map(a => { const r = a.getBoundingClientRect(); return { text: a.innerText.trim().replace(/\\s+/g, ' '), x: r.x + r.width / 2, y: r.y + r.height / 2 }; })`);
  const sample = () => evaluate(cdp, `[...document.querySelectorAll('header a')].map(a => { const cs = getComputedStyle(a); return { text: a.innerText.trim().replace(/\\s+/g, ' '), hover: a.matches(':hover'), color: cs.color, bg: cs.backgroundColor, border: cs.borderColor, transform: cs.transform }; })`);
  const hover = {};
  for (const target of headerAnchors.filter(x => x.text === 'PACKAGES' || x.text.startsWith('WhatsApp')).slice(0, 2)) {
    await cdp.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: target.x, y: target.y }); await sleep(450);
    hover[target.text] = (await sample()).filter(x => x.hover);
  }
  await cdp.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 700, y: 450 }); await sleep(350);
  result.hover = { hover, resting: (await sample()).filter(x => x.text === 'PACKAGES' || x.text.startsWith('WhatsApp')) };
}

// 6. Calculator interaction
await reset(VIEWPORTS.desktop);
{
  await evaluate(cdp, `window.scrollTo(0, 13250)`); await sleep(900);
  const read = () => evaluate(cdp, `(() => { const t = id => document.getElementById(id)?.textContent; return { worth: document.getElementById('calc-worth').value, leads: document.getElementById('calc-leads').value, close: document.getElementById('calc-close').value, worthOut: t('calc-worth-out'), leadsOut: t('calc-leads-out'), closeOut: t('calc-close-out'), annual: t('calc-annual'), monthly: t('calc-monthly'), customers: t('calc-customers'), resultSub: document.querySelector('.calc__result-sub')?.innerText, calcOpacity: Number(getComputedStyle(document.querySelector('.calc')).opacity), scrollY: Math.round(scrollY) }; })()`);
  const set = (w, l, c) => evaluate(cdp, `(() => { const setOne = (id, v) => { const el = document.getElementById(id); const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set; setter.call(el, String(v)); el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); }; setOne('calc-worth', ${w}); setOne('calc-leads', ${l}); setOne('calc-close', ${c}); return true; })()`);
  const meta = await evaluate(cdp, `({ ranges: [...document.querySelectorAll('input[type=range]')].map(el => ({ id: el.id, min: el.min, max: el.max, step: el.step, value: el.value, label: el.labels?.[0]?.innerText.trim() })), note: document.querySelector('.calc__note')?.innerText.trim(), ctaText: document.querySelector('.calc__cta')?.innerText.trim() })`);
  const cases = {};
  const combos = { default: [2500, 30, 15], min: [250, 5, 1], max: [20000, 100, 50], intermediate: [4250, 47, 23], roundingHalf: [250, 5, 1], roundingCustomers10plus: [2500, 47, 23], roundingCustomersUnder10: [2500, 33, 23], roundingCustomersNearBoundary: [2500, 44, 23] };
  for (const [name, combo] of Object.entries(combos)) { await set(...combo); await sleep(160); cases[name] = await read(); }
  // keyboard on actual focused range once visible
  await set(2500, 30, 15); await sleep(150);
  await evaluate(cdp, `document.getElementById('calc-leads').focus({ preventScroll: true })`); await sleep(100);
  const kb = { focused: await read() };
  await key('ArrowRight', 'ArrowRight', 39); kb.arrowRight = await read();
  await key('End', 'End', 35); kb.end = await read();
  await key('Home', 'Home', 36); kb.home = await read();
  await key('ArrowLeft', 'ArrowLeft', 37); kb.arrowLeftAtMin = await read();
  result.calculator = { meta, cases, keyboard: kb };
}

// 7. Touch swipe on mobile
await reset(VIEWPORTS.mobile);
await evaluate(cdp, `window.scrollTo(0, 0)`); await sleep(300);
{
  const samples = [];
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 195, y: 650, id: 1 }] });
  for (const ty of [600, 550, 500, 450, 400, 350, 300, 250]) {
    await sleep(28); await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: 195, y: ty, id: 1 }] });
    samples.push({ touchY: ty, y: await y() });
  }
  await sleep(28); await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  const after = [];
  for (const dt of [50, 200, 500, 900]) { await sleep(dt === 50 ? 50 : dt - after.at(-1)?.wait || 0); after.push({ wait: dt, y: await y() }); }
  result.touch = { swipeDistancePx: 400, samples, afterRelease: after };
}

// 8. Mobile menu open/scroll lock/Escape/close
await reset(VIEWPORTS.mobile);
{
  const state = () => evaluate(cdp, `(() => { const m = document.querySelector('.side-menu'), b = document.querySelector('.hamburger'), cs = getComputedStyle(m); return { y: Math.round(scrollY), cls: m.className, visibility: cs.visibility, opacity: cs.opacity, ariaExpanded: b.getAttribute('aria-expanded'), ariaLabel: b.getAttribute('aria-label'), bodyOverflow: getComputedStyle(document.body).overflow, active: document.activeElement?.tagName, links: [...m.querySelectorAll('a')].filter(a => a.getClientRects().length).map(a => ({ text: a.innerText.trim().replace(/\\s+/g, ' '), href: a.getAttribute('href') })) }; })()`);
  const before = await state();
  await evaluate(cdp, `document.querySelector('.hamburger').click()`); await sleep(600);
  const open = await state();
  await cdp.send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: 195, y: 500, deltaX: 0, deltaY: 500 }); await sleep(900);
  const afterWheel = await state();
  await key('Escape', 'Escape', 27); await sleep(450);
  const afterEscape = await state();
  await evaluate(cdp, `document.querySelector('.hamburger').click()`); await sleep(500);
  await evaluate(cdp, `document.querySelector('.hamburger').click()`); await sleep(500);
  const afterButtonClose = await state();
  result.mobileMenu = { before, open, afterWheel, afterEscape, afterButtonClose };
}

// 9. Loader/reload timing
await setViewport(cdp, VIEWPORTS.desktop);
{
  const t0 = Date.now();
  await cdp.send('Page.navigate', { url: TARGET_URL });
  const events = []; let last = null; let hiddenAt = null;
  for (let i = 0; i < 80; i++) {
    await sleep(100);
    let s;
    try {
      s = await evaluate(cdp, `(() => { const l = document.getElementById('loading'); if (!l) return { ready: document.readyState, loader: false }; const cs = getComputedStyle(l); return { ready: document.readyState, loader: true, vis: cs.visibility, op: Number(parseFloat(cs.opacity).toFixed(2)), aria: l.getAttribute('aria-hidden'), html: document.documentElement.className, canvases: document.querySelectorAll('canvas').length, fonts: document.fonts.status }; })()`);
    } catch (e) { s = { error: String(e.message).slice(0, 80) }; }
    const keyStr = JSON.stringify([s.ready, s.vis, s.op, s.fonts]);
    if (keyStr !== last) { events.push({ t: Date.now() - t0, ...s }); last = keyStr; }
    if (s.ready === 'complete' && s.vis === 'hidden') { hiddenAt ??= Date.now() - t0; if (Date.now() - t0 > hiddenAt + 900) break; }
  }
  result.loader = { events, hiddenAtMs: hiddenAt };
}

result.errors = errors;
await writeJson('research/measurements/interactions.json', result);
console.log(JSON.stringify({ smooth: result.smoothScroll, parity: result.reverseScroll.parityAt50, resize: { before: result.resize.before.y, after: result.resize.after, back: result.resize.back.y }, tabs: result.keyboard.tabs.map(t => t.text), calc: result.calculator.cases, loader: result.loader, menu: { open: result.mobileMenu.open.ariaExpanded, afterWheelY: result.mobileMenu.afterWheel.y, esc: result.mobileMenu.afterEscape.visibility, bodyOverflowOpen: result.mobileMenu.open.bodyOverflow }, errors }, null, 2));
cdp.close();
