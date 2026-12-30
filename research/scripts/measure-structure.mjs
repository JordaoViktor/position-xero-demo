import fs from 'node:fs/promises';
import { connectToTarget, getPositionXeroTarget, setViewport, navigateFresh, waitFor, evaluate, sleep, writeJson } from './cdp-lib.mjs';

const VIEWPORTS = {
  desktop: { width: 1440, height: 900, dpr: 1, mobile: false },
  'desktop-small': { width: 1280, height: 720, dpr: 1, mobile: false },
  tablet: { width: 768, height: 1024, dpr: 1, mobile: true },
  mobile: { width: 390, height: 844, dpr: 1, mobile: true },
  'mobile-small': { width: 360, height: 800, dpr: 1, mobile: true },
};

await fs.mkdir('research/measurements/structure', { recursive: true });
const target = await getPositionXeroTarget();
if (!target) throw new Error('No Position Xero target open');
const cdp = await connectToTarget(target);

function snapshotScript() {
  return `(() => {
    const round = (v) => Math.round(v * 100) / 100;
    const rect = (el) => { const r = el.getBoundingClientRect(); return [round(r.left), round(r.top + scrollY), round(r.width), round(r.height)]; };
    const text = (el) => (el.innerText || el.getAttribute('aria-label') || '').trim().replace(/\\s+/g, ' ');
    const cls = (el) => typeof el.className === 'string' ? el.className.trim() : '';
    const brief = (el) => {
      const cs = getComputedStyle(el);
      return {
        tag: el.tagName, id: el.id || null, cls: cls(el).slice(0, 140),
        rect: rect(el), text: text(el).slice(0, 180),
        display: cs.display, position: cs.position, opacity: cs.opacity, visibility: cs.visibility,
        bg: cs.backgroundColor, color: cs.color, border: cs.borderColor
      };
    };
    const style = (el) => {
      const cs = getComputedStyle(el);
      return {
        font: cs.fontFamily, size: cs.fontSize, weight: cs.fontWeight, line: cs.lineHeight,
        tracking: cs.letterSpacing, transform: cs.textTransform, color: cs.color,
        bg: cs.backgroundColor, border: cs.borderColor, radius: cs.borderRadius,
        padding: cs.padding, margin: cs.margin, display: cs.display, position: cs.position,
        zIndex: cs.zIndex, opacity: cs.opacity, overflow: cs.overflow
      };
    };
    const main = document.querySelector('main');
    const sections = [...document.querySelectorAll('main > section')].map((el, i) => ({
      index: i, ...brief(el), children: [...el.children].map(brief)
    }));
    const ledger = [...document.querySelectorAll('.ledger, .ledger__section')].map(brief);
    const footer = document.querySelector('footer');
    const header = document.querySelector('header');
    const fixed = [...document.querySelectorAll('header, aside, canvas, .kv-intro, .scroll-hint, .side-menu, .loader, [class*="overlay"]')]
      .filter(el => { const cs = getComputedStyle(el); const r = el.getBoundingClientRect(); return cs.position === 'fixed' || el.tagName === 'CANVAS'; })
      .map(brief);
    const controlsAll = [...document.querySelectorAll('input, button, select, textarea, a[href], [role="button"], [role="slider"], [role="tab"]')].map((el, i) => ({
      i, tag: el.tagName, type: el.type || el.getAttribute('role') || null, id: el.id || null,
      name: el.getAttribute('name'), cls: cls(el).slice(0, 100),
      text: text(el).slice(0, 140), aria: el.getAttribute('aria-label'), href: el.getAttribute('href'),
      value: el.value ?? null, min: el.min ?? null, max: el.max ?? null, step: el.step ?? null,
      checked: el.checked ?? null, disabled: el.disabled ?? null,
      section: el.closest('section') ? (cls(el.closest('section')).split(' ')[0] + (cls(el.closest('section')).split(' ')[1] ? '.' + cls(el.closest('section')).split(' ')[1] : '')) : null,
      rect: rect(el), visible: !!el.offsetParent || el.getClientRects().length > 0
    }));
    const h1 = document.querySelector('h1');
    const h2s = [...document.querySelectorAll('h2')].map(brief);
    const h3s = [...document.querySelectorAll('h3')].map(brief);
    const ranges = [...document.querySelectorAll('input[type="range"]')].map(el => {
      const label = el.labels?.[0] ? text(el.labels[0]) : null;
      return { id: el.id, name: el.getAttribute('name'), min: el.min, max: el.max, step: el.step, value: el.value, label, aria: el.getAttribute('aria-label'), style: style(el) };
    });
    const inputs = [...document.querySelectorAll('input:not([type="range"]), select, textarea')].map(el => ({
      tag: el.tagName, type: el.type, id: el.id, name: el.getAttribute('name'), value: el.value,
      min: el.min ?? null, max: el.max ?? null, step: el.step ?? null,
      label: el.labels?.[0] ? text(el.labels[0]) : null, aria: el.getAttribute('aria-label')
    }));
    const buttons = [...document.querySelectorAll('button, a[href]')].filter(el => {
      const t = text(el).toUpperCase();
      return el.closest('section, header, .side-menu, footer') || /MENU|PACKAGE|WHATSAPP|CLOSE|NEXT|PREV/.test(t);
    }).map(el => ({ tag: el.tagName, text: text(el).slice(0, 90), href: el.getAttribute('href'), cls: cls(el).slice(0, 80), rect: rect(el), visible: !!el.offsetParent || el.getClientRects().length > 0 }));
    const sectionsByIndex = sections.map(s => { const el = document.querySelectorAll('main > section')[s.index]; return el ? {heading: [...el.querySelectorAll('h1,h2,h3')].slice(0, 8).map(x => ({tag:x.tagName, text:text(x).slice(0,180), cls:cls(x).slice(0,100), rect:rect(x)}))} : null; });
    const media = [...document.querySelectorAll('img, picture, video, svg')].slice(0, 60).map(el => ({tag: el.tagName, cls: cls(el).slice(0,100), alt: el.getAttribute('alt'), src: el.getAttribute('src'), rect: rect(el), visible: !!el.offsetParent}));
    const de = document.documentElement, body = document.body;
    return {
      title: document.title, lang: document.documentElement.lang,
      viewport: { w: innerWidth, h: innerHeight, dpr: devicePixelRatio, screen: [screen.width, screen.height] },
      scroll: { docHeight: Math.max(de.scrollHeight, body.scrollHeight), bodyHeight: body.scrollHeight, mainHeight: main?.getBoundingClientRect().height, maxScroll: Math.max(de.scrollHeight, body.scrollHeight) - innerHeight, scrollY },
      backgrounds: { html: getComputedStyle(de).backgroundColor, body: getComputedStyle(body).backgroundColor },
      header: header ? { ...brief(header), style: style(header) } : null,
      footer: footer ? brief(footer) : null,
      sections, sectionsByIndex, ledger, fixed, controlsAll, ranges, inputs, buttons, media,
      headings: { h1: h1 ? { text: text(h1), rect: rect(h1), style: style(h1) } : null, h2: h2s, h3: h3s },
      canvas: [...document.querySelectorAll('canvas')].map(el => ({cls: cls(el), rect: rect(el), attr:[el.width, el.height], pos:getComputedStyle(el).position, z:getComputedStyle(el).zIndex})),
      bodyClasses: body.className
    };
  })()`;
}

for (const [id, vp] of Object.entries(VIEWPORTS)) {
  await setViewport(cdp, vp);
  await navigateFresh(cdp);
  await waitFor(cdp, `document.readyState === 'complete'`);
  await waitFor(cdp, `document.fonts.status === 'loaded'`, 30000).catch(() => null);
  await waitFor(cdp, `!!document.querySelector('canvas') || document.body.innerText.length > 500`, 45000);
  await sleep(4200);
  const data = await evaluate(cdp, snapshotScript());
  data.viewportId = id;
  data.viewportConfig = vp;
  data.capturedAt = new Date().toISOString();
  data.userAgent = await evaluate(cdp, 'navigator.userAgent');
  await writeJson(`research/measurements/structure/${id}.json`, data);
  console.log(id, JSON.stringify({ h: data.scroll, sections: data.sections.map(s => [s.cls.split(' ').pop(), Math.round(s.rect[1]), Math.round(s.rect[3])]), footer: data.footer?.rect, controls: data.controlsAll.length, ranges: data.ranges.length }));
}
cdp.close();
