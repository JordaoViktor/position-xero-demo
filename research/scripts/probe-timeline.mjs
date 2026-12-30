import fs from 'node:fs/promises';
import { connectToTarget, getPositionXeroTarget, setViewport, navigateFresh, waitFor, evaluate, sleep, writeJson } from './cdp-lib.mjs';

const VIEWPORTS = {
  desktop: { width: 1440, height: 900, dpr: 1, mobile: false },
  mobile: { width: 390, height: 844, dpr: 1, mobile: true },
};
const step = Number(process.argv[2] || 0.5);

const target = await getPositionXeroTarget();
if (!target) throw new Error('Position Xero target not open');
const cdp = await connectToTarget(target);
await fs.mkdir('research/measurements/timeline', { recursive: true });

const readState = () => evaluate(cdp, `(() => {
  const one = (el) => {
    if (!el) return null;
    const cs = getComputedStyle(el), r = el.getBoundingClientRect();
    return {
      cls: typeof el.className === 'string' ? el.className.slice(0, 120) : '',
      op: Number(parseFloat(cs.opacity).toFixed(3)),
      vis: cs.visibility, disp: cs.display, z: cs.zIndex,
      tr: cs.transform === 'none' ? 'none' : cs.transform.slice(0, 180),
      rect: [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)],
      text: (el.innerText || '').trim().replace(/\\s+/g, ' ').slice(0, 70)
    };
  };
  const all = (sel) => [...document.querySelectorAll(sel)].map(one);
  const get = (sel) => one(document.querySelector(sel));
  return {
    y: Math.round(scrollY),
    docClass: document.documentElement.className,
    layers: {
      kv: get('.kv-intro'), hint: get('.scroll-hint'), hud: get('.news-hud'), rail: get('.rail'),
      hero: get('.hero-layer'), heroInner: get('.hero__inner'),
      stakes: get('.stakes-layer'), stakeLines: all('.stakes__line'),
      works: get('.works-layer'), worksItems: all('.works-item'), worksMore: get('.works-more'),
      mission: get('.mv--mission'), missionEn: get('.mv--mission .mv__en'),
      calc: get('.calc'),
      vision: get('.mv--vision'), visionCols: all('.mv--vision .mv__col'),
      service: get('.service-layer'), serviceItems: all('.service-item'),
      cognexa: get('.cognexa')
    }
  };
})()`);

for (const [id, cfg] of Object.entries(VIEWPORTS)) {
  await setViewport(cdp, cfg);
  await navigateFresh(cdp);
  await waitFor(cdp, `document.readyState === 'complete'`);
  await waitFor(cdp, `document.fonts.status === 'loaded'`, 30000).catch(() => null);
  await waitFor(cdp, `!!document.querySelector('#calc-worth')`, 45000);
  await sleep(4200);
  const meta = await evaluate(cdp, `({ maxScroll: document.documentElement.scrollHeight - innerHeight, docHeight: document.documentElement.scrollHeight, vw: innerWidth, vh: innerHeight })`);
  const samples = [];
  for (let n = 0; n <= Math.round(100 / step); n++) {
    const p = Number((n * step).toFixed(2));
    const targetY = Math.round(meta.maxScroll * p / 100);
    await evaluate(cdp, `window.scrollTo(0, ${targetY}); new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))`);
    await sleep(120);
    const s = await readState();
    samples.push({ p, targetY, ...s });
    if (n % 20 === 0) console.error(id, p, s.y);
  }
  await writeJson(`research/measurements/timeline/${id}.json`, { viewportId: id, viewportConfig: cfg, step, capturedAt: new Date().toISOString(), meta, samples });
  console.log(id, 'samples', samples.length, 'meta', meta);
}
cdp.close();
