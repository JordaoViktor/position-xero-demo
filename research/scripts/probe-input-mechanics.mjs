import { connectToTarget, getPositionXeroTarget, setViewport, navigateFresh, waitFor, evaluate, sleep, writeJson } from './cdp-lib.mjs';
const target = await getPositionXeroTarget();
if (!target) throw new Error('Position Xero target not open');
const cdp = await connectToTarget(target);
const vp = { width: 1440, height: 900, dpr: 1, mobile: false };
async function reset() {
  await setViewport(cdp, vp);
  await navigateFresh(cdp);
  await waitFor(cdp, `document.readyState === 'complete'`);
  await waitFor(cdp, `document.fonts.status === 'loaded'`, 30000).catch(() => null);
  await waitFor(cdp, `!!document.querySelector('#calc-worth')`, 45000);
  await sleep(4500);
}
async function wheel(deltaY) { await cdp.send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: 720, y: 450, deltaX: 0, deltaY }); }
async function key(k, code, vk) {
  await cdp.send('Input.dispatchKeyEvent', { type: 'rawKeyDown', key: k, code, windowsVirtualKeyCode: vk, nativeVirtualKeyCode: vk });
  await cdp.send('Input.dispatchKeyEvent', { type: 'keyUp', key: k, code, windowsVirtualKeyCode: vk, nativeVirtualKeyCode: vk });
  await sleep(100);
}
const y = () => evaluate(cdp, 'Math.round(scrollY)');
const out = { capturedAt: new Date().toISOString() };

await reset();
const y0 = await y();
const t0 = Date.now();
await wheel(600);
const down = [];
for (const dt of [0, 33, 50, 100, 150, 200, 300, 400, 600, 800, 1000, 1300, 1600, 2000, 2500]) {
  const wait = dt - (Date.now() - t0); if (wait > 0) await sleep(wait);
  down.push({ t: Date.now() - t0, y: await y() });
}
await sleep(1200);
const t1 = Date.now();
await wheel(-800);
const rev = [];
for (const dt of [0, 50, 100, 200, 300, 500, 800, 1200, 1600, 2000]) {
  const wait = dt - (Date.now() - t1); if (wait > 0) await sleep(wait);
  rev.push({ t: Date.now() - t1, y: await y() });
}
await sleep(1400);
const t2 = Date.now();
for (let i = 0; i < 8; i++) { await wheel(800); await sleep(35); }
const rapid = [];
for (const dt of [100, 250, 500, 1000, 1500, 2000, 2500, 3000]) {
  const wait = dt - (Date.now() - t2); if (wait > 0) await sleep(wait);
  rapid.push({ t: Date.now() - t2, y: await y() });
}
out.smoothScroll = {
  startY: y0,
  wheelDown: { deltaY: 600, firstKickoffAtMs: down[0].t, finalY: down.at(-1).y, samples: down, htmlClass: await evaluate(cdp, 'document.documentElement.className') },
  wheelReverse: { deltaY: -800, firstKickoffAtMs: rev[0].t, finalY: rev.at(-1).y, samples: rev },
  rapidWheel: { events: 8, deltaYEach: 800, intervalMs: 35, samples: rapid }
};

await reset();
await evaluate(cdp, `window.scrollTo(0, 13250)`); await sleep(900);
const read = () => evaluate(cdp, `(() => { const t = id => document.getElementById(id)?.textContent; return { worth: document.getElementById('calc-worth').value, leads: document.getElementById('calc-leads').value, close: document.getElementById('calc-close').value, worthOut: t('calc-worth-out'), leadsOut: t('calc-leads-out'), closeOut: t('calc-close-out'), annual: t('calc-annual'), monthly: t('calc-monthly'), customers: t('calc-customers'), resultSub: document.querySelector('.calc__result-sub')?.innerText, calcOpacity: Number(parseFloat(getComputedStyle(document.querySelector('.calc')).opacity).toFixed(3)), scrollY: Math.round(scrollY) }; })()`);
const set = (w, l, c) => evaluate(cdp, `(() => { const one = (id, v) => { const el = document.getElementById(id); const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set; setter.call(el, String(v)); el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); }; one('calc-worth', ${w}); one('calc-leads', ${l}); one('calc-close', ${c}); return true; })()`);
const meta = await evaluate(cdp, `({ ranges: [...document.querySelectorAll('input[type=range]')].map(el => ({ id: el.id, min: el.min, max: el.max, step: el.step, value: el.value, label: el.labels?.[0]?.innerText.trim() })), note: document.querySelector('.calc__note')?.innerText.trim(), ctaText: document.querySelector('.calc__cta')?.innerText.trim(), visibleAt: { calcOpacity: getComputedStyle(document.querySelector('.calc')).opacity, scrollY: Math.round(scrollY) } })`);
const cases = {};
for (const [name, combo] of Object.entries({ default: [2500, 30, 15], min: [250, 5, 1], max: [20000, 100, 50], intermediate: [4250, 47, 23], customerRounding10Plus: [2500, 47, 23], customerRoundingUnder10: [2500, 33, 23], customerRoundingBoundary: [2500, 44, 23] })) {
  await set(...combo); await sleep(160); cases[name] = await read();
}
await set(2500, 30, 15); await sleep(150);
await evaluate(cdp, `document.getElementById('calc-leads').focus({ preventScroll: true })`); await sleep(100);
const keyboard = { focused: await read() };
await key('ArrowRight', 'ArrowRight', 39); keyboard.arrowRight = await read();
await key('End', 'End', 35); keyboard.end = await read();
await key('Home', 'Home', 36); keyboard.home = await read();
await key('ArrowLeft', 'ArrowLeft', 37); keyboard.arrowLeftAtMin = await read();
out.calculator = { meta, cases, keyboard };

await writeJson('research/measurements/input-mechanics.json', out);
console.log(JSON.stringify({ smooth: out.smoothScroll, calc: { visibleAt: meta.visibleAt, cases, keyboard }, ranges: meta.ranges }, null, 2));
cdp.close();
