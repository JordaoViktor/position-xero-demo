import { connectToTarget, getPositionXeroTarget, setViewport, navigateFresh, waitFor, evaluate, sleep, writeJson } from './cdp-lib.mjs';

const VIEWPORTS = {
  desktop: { width: 1440, height: 900, dpr: 1, mobile: false },
  mobile: { width: 390, height: 844, dpr: 1, mobile: true },
};
const selectors = [
  'body', '.header', '.header a', '.hamburger', '.skip-link',
  '.rail', '.rail__label', '.kv-intro', '.scroll-hint', '.news-hud',
  '.hero__claim', '.hero__sub', '.hero__services', '.hero__define', '.hero__cta',
  '.stakes__line', '.stakes__kicker',
  '.works-item__result', '.works-item__title', '.works-item__title a', '.works-item__desc', '.works-item__cats li', '.works-more a',
  '.mv__heading', '.mv__heading svg', '.mv__text', '.mv__line', '.mv__en', '.mv__col', '.mv__col h3',
  '.calc', '.calc__inner', '.calc__kicker', '.calc__title', '.calc__text', '.calc-field__label',
  '.calc-field__value', '.calc-field__range', '.calc__total-num', '.calc__result-label', '.calc__result-sub',
  '.calc__note', '.calc__note-link', '.calc__cta-link',
  '.service-item__title', '.service-item__desc', '.service-item__en', '.service-item__icon',
  '.cognexa__lead', '.cognexa__logo', '.cognexa__text', '.cognexa__en',
  '.ledger', '.ledger__label', '.ledger__title', '.ledger__lede', '.ledger-stat', '.ledger-stat dt', '.ledger-stat dd', '.ledger__grid',
  '.outro__offer h2', '.outro__offer p', '.outro__phone', '.outro__reply',
  '.footer', '.footer__col a', '.footer__copyright'
];

const target = await getPositionXeroTarget();
if (!target) throw new Error('Position Xero target not open');
const cdp = await connectToTarget(target);
for (const [id, vp] of Object.entries(VIEWPORTS)) {
  await setViewport(cdp, vp);
  await navigateFresh(cdp);
  await waitFor(cdp, `document.readyState === 'complete'`);
  await waitFor(cdp, `document.fonts.status === 'loaded'`, 30000).catch(() => null);
  await waitFor(cdp, `!!document.querySelector('#calc-worth')`, 45000);
  await sleep(4200);
  const result = await evaluate(cdp, `(() => {
    const selectors = ${JSON.stringify(selectors)};
    const out = {};
    for (const sel of selectors) {
      const el = document.querySelector(sel);
      if (!el) { out[sel] = null; continue; }
      const cs = getComputedStyle(el), r = el.getBoundingClientRect();
      out[sel] = {
        tag: el.tagName, text: (el.innerText || '').trim().replace(/\\s+/g, ' ').slice(0, 100),
        rect: [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)],
        fontFamily: cs.fontFamily, fontSize: cs.fontSize, fontWeight: cs.fontWeight, lineHeight: cs.lineHeight,
        letterSpacing: cs.letterSpacing, textTransform: cs.textTransform, textAlign: cs.textAlign,
        color: cs.color, backgroundColor: cs.backgroundColor, borderColor: cs.borderColor, borderRadius: cs.borderRadius,
        padding: cs.padding, margin: cs.margin, gap: cs.gap, display: cs.display, position: cs.position,
        zIndex: cs.zIndex, opacity: cs.opacity, boxShadow: cs.boxShadow, textShadow: cs.textShadow
      };
    }
    return out;
  })()`);
  await writeJson(`research/measurements/styles-${id}.json`, { viewport: vp, capturedAt: new Date().toISOString(), result });
  console.log(id, Object.keys(result).length, 'selectors;', Object.values(result).filter(Boolean).length, 'found');
}
cdp.close();
