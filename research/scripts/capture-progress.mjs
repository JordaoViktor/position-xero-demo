import fs from 'node:fs/promises';
import path from 'node:path';
import { connectToTarget, getPositionXeroTarget, setViewport, navigateFresh, waitFor, evaluate, screenshot, sleep, writeJson } from './cdp-lib.mjs';

export const VIEWPORTS = {
  desktop: { width: 1440, height: 900, dpr: 1, mobile: false },
  'desktop-small': { width: 1280, height: 720, dpr: 1, mobile: false },
  tablet: { width: 768, height: 1024, dpr: 1, mobile: true },
  mobile: { width: 390, height: 844, dpr: 1, mobile: true },
  'mobile-small': { width: 360, height: 800, dpr: 1, mobile: true },
};

const args = process.argv.slice(2);
const viewportId = args[0] || 'desktop';
const step = Number(args[1] || 5);
const settleMs = Number(args[2] || 750);
if (!VIEWPORTS[viewportId]) throw new Error(`Unknown viewport ${viewportId}`);

const vp = VIEWPORTS[viewportId];
const outDir = `research/reference/${viewportId}`;
await fs.mkdir(outDir, { recursive: true });
const target = await getPositionXeroTarget();
if (!target) throw new Error('No Position Xero target open');
const cdp = await connectToTarget(target);
await setViewport(cdp, vp);
await navigateFresh(cdp);
await waitFor(cdp, `document.readyState === 'complete'`);
await waitFor(cdp, `document.fonts.status === 'loaded'`, 30000).catch(() => null);
await waitFor(cdp, `!!document.querySelector('canvas') || document.body.innerText.length > 500`, 45000);
await sleep(4200);

const base = await evaluate(cdp, `(() => {
  const de = document.documentElement, body = document.body;
  return {
    vw: innerWidth, vh: innerHeight, dpr: devicePixelRatio,
    docHeight: Math.max(de.scrollHeight, body.scrollHeight),
    maxScroll: Math.max(de.scrollHeight, body.scrollHeight) - innerHeight,
    scrollHeight: de.scrollHeight,
    bodyHeight: body.scrollHeight,
    canvases: [...document.querySelectorAll('canvas')].map((el,i) => { const r=el.getBoundingClientRect(); const cs=getComputedStyle(el); return {i, cls:String(el.className), attr:[el.width,el.height], rect:[Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height)], position:cs.position, zIndex:cs.zIndex, opacity:cs.opacity}; }),
    gpu: (()=>{try{const c=document.querySelector('canvas'); if(!c) return null; const gl=c.getContext('webgl2')||c.getContext('webgl'); if(!gl) return null; const d=gl.getExtension('WEBGL_debug_renderer_info'); return {version:gl.getParameter(gl.VERSION), vendor:d?gl.getParameter(d.UNMASKED_VENDOR_WEBGL):gl.getParameter(gl.VENDOR), renderer:d?gl.getParameter(d.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER)};}catch(e){return {error:String(e)}}})()
  };
})()`);

const progresses = [];
for (let p = 0; p <= 100; p += step) progresses.push(p);
if (!progresses.includes(100)) progresses.push(100);

const captureState = () => evaluate(cdp, `(() => {
  const visibleOpacity = (el) => {
    let o = 1, n = el;
    while (n && n.nodeType === 1) {
      const cs = getComputedStyle(n);
      if (cs.display === 'none' || cs.visibility === 'hidden') return 0;
      o *= parseFloat(cs.opacity || '1');
      if (o < 0.02) return 0;
      n = n.parentElement;
    }
    return o;
  };
  const inView = (r) => r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth && r.width > 0 && r.height > 0;
  const brief = (el) => {
    const r = el.getBoundingClientRect(), cs = getComputedStyle(el);
    return {
      tag: el.tagName, id: el.id || null, cls: (typeof el.className === 'string' ? el.className : '').slice(0,100),
      rect: [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)],
      pos: cs.position, z: cs.zIndex, opacity: Number(parseFloat(cs.opacity).toFixed(3)),
      visibility: cs.visibility, display: cs.display,
      transform: cs.transform === 'none' ? 'none' : cs.transform.slice(0,120),
      bg: cs.backgroundColor, border: cs.borderColor,
      text: (el.innerText || el.getAttribute('aria-label') || '').trim().replace(/\\s+/g,' ').slice(0,220)
    };
  };
  const fixed = [...document.querySelectorAll('*')].filter(el => {
    const cs = getComputedStyle(el); const r = el.getBoundingClientRect();
    return cs.position === 'fixed' && r.width > 8 && r.height > 8 && visibleOpacity(el) > 0.02;
  }).slice(0, 40).map(brief);

  const leafText = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6,p,span,a,button,label,output,small,strong,em,li,dt,dd,blockquote,legend,figcaption,input,textarea,select')].filter(el => {
    if (!inView(el.getBoundingClientRect())) return false;
    if (visibleOpacity(el) < 0.08) return false;
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return false;
    const text = (el.innerText || el.value || el.getAttribute('aria-label') || '').trim();
    if (!text && !['INPUT','TEXTAREA','SELECT'].includes(el.tagName)) return false;
    const kidsWithText = [...el.children].some(ch => ((ch.innerText || '').trim().length > 0));
    return !kidsWithText || ['BUTTON','A','INPUT','TEXTAREA','SELECT'].includes(el.tagName);
  }).slice(0, 90).map(el => {
    const r = el.getBoundingClientRect(), cs = getComputedStyle(el);
    return {
      tag: el.tagName, cls: (typeof el.className === 'string' ? el.className : '').slice(0,90),
      text: (el.innerText || el.value || el.getAttribute('aria-label') || '').trim().replace(/\\s+/g,' ').slice(0,240),
      rect: [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)],
      font: cs.fontFamily.split(',')[0].replace(/["']/g,''), size: cs.fontSize, weight: cs.fontWeight, line: cs.lineHeight, ls: cs.letterSpacing, tt: cs.textTransform, color: cs.color
    };
  });

  const controls = [...document.querySelectorAll('input,button,[role=button],select,textarea,a[href]')].filter(el => inView(el.getBoundingClientRect()) && visibleOpacity(el) > 0.08).slice(0, 60).map(el => {
    const r=el.getBoundingClientRect(), cs=getComputedStyle(el);
    return {tag:el.tagName, type:el.type||null, text:(el.innerText||el.getAttribute('aria-label')||el.name||'').trim().replace(/\\s+/g,' ').slice(0,100), name:el.name||null, value:el.value??null, href:el.getAttribute('href'), rect:[Math.round(r.left),Math.round(r.top),Math.round(r.width),Math.round(r.height)], bg:cs.backgroundColor, color:cs.color, border:cs.borderColor, radius:cs.borderRadius};
  });

  return {
    scrollY: Math.round(scrollY), maxScroll: document.documentElement.scrollHeight - innerHeight,
    fixed, visibleText: leafText, controls,
    bodyClasses: document.body.className.slice(0,200)
  };
})()`);

const manifest = {
  viewport: viewportId,
  viewportConfig: vp,
  url: 'https://www.positionxero.com/experience',
  capturedAt: new Date().toISOString(),
  userAgent: await evaluate(cdp, 'navigator.userAgent'),
  base,
  settleMs,
  samples: []
};

for (const p of progresses) {
  const top = Math.round((base.maxScroll * p) / 100);
  await evaluate(cdp, `window.scrollTo(0, ${top}); new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))`);
  await sleep(settleMs);
  const state = await captureState();
  const file = path.join(outDir, `progress-${String(p).padStart(3,'0')}.png`);
  await screenshot(cdp, file);
  manifest.samples.push({ progress: p, targetTop: top, actualY: state.scrollY, requestedAt: new Date().toISOString(), image: file, state });
  if (p % 10 === 0) console.error(`${viewportId} ${p}% y=${state.scrollY}`);
}

await writeJson(`research/measurements/progress-${viewportId}-${step}.json`, manifest);
console.log(JSON.stringify({ viewport: viewportId, step, base, samples: manifest.samples.map(s => ({p:s.progress,y:s.actualY, fixed:s.state.fixed.length, texts:s.state.visibleText.length, controls:s.state.controls.length})) }, null, 2));
cdp.close();
