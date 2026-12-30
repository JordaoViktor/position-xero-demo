import { connectToTarget, getPositionXeroTarget, setViewport, navigateFresh, waitFor, evaluate, screenshot, sleep, writeJson } from './cdp-lib.mjs';

const target = await getPositionXeroTarget();
if (!target) throw new Error('No Position Xero target open');
const cdp = await connectToTarget(target);
await setViewport(cdp, { width: 1440, height: 900, dpr: 1, mobile: false });
await navigateFresh(cdp);

await waitFor(cdp, `document.readyState === 'complete'`);
await waitFor(cdp, `document.fonts.status === 'loaded'`, 30000).catch(() => null);
await waitFor(cdp, `!!document.querySelector('canvas') || document.body.innerText.length > 500`, 45000);
await sleep(4000);

const snapshot = await evaluate(cdp, `(() => {
  const vw = innerWidth, vh = innerHeight;
  const de = document.documentElement, body = document.body;
  const canvases = [...document.querySelectorAll('canvas')].map((el, i) => {
    const r = el.getBoundingClientRect(); const cs = getComputedStyle(el);
    return {i, widthAttr: el.width, heightAttr: el.height, rect: {x:r.x,y:r.y,width:r.width,height:r.height}, position: cs.position, zIndex: cs.zIndex, opacity: cs.opacity, display: cs.display, className: el.className, parent: el.parentElement?.tagName, parentClass: el.parentElement?.className};
  });
  const fixed = [...document.querySelectorAll('*')].filter(el => getComputedStyle(el).position === 'fixed').slice(0, 40).map(el => {
    const r = el.getBoundingClientRect(); const cs = getComputedStyle(el);
    return {tag: el.tagName, id: el.id, cls: String(el.className).slice(0,120), rect:{x:Math.round(r.x),y:Math.round(r.y),w:Math.round(r.width),h:Math.round(r.height)}, zIndex: cs.zIndex, bg: cs.backgroundColor, overflow: cs.overflow};
  });
  const headings = [...document.querySelectorAll('h1,h2,h3,h4')].slice(0, 50).map(el => { const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return {tag:el.tagName, text:(el.innerText||'').trim().replace(/\\s+/g,' ').slice(0,200), rect:{x:Math.round(r.x),y:Math.round(r.y),w:Math.round(r.width),h:Math.round(r.height)}, font: cs.fontFamily, fontSize: cs.fontSize, fontWeight: cs.fontWeight, lineHeight: cs.lineHeight, letterSpacing: cs.letterSpacing, color: cs.color}; });
  const nav = [...document.querySelectorAll('header, nav, [role=navigation]')].slice(0,12).map(el => ({tag:el.tagName, cls:String(el.className).slice(0,100), text:(el.innerText||'').trim().replace(/\\s+/g,' ').slice(0,300)}));
  const bodyText = (body.innerText || '').trim().replace(/\\n{3,}/g,'\\n\\n').slice(0, 6000);
  return {
    url: location.href, title: document.title, readyState: document.readyState,
    viewport: {innerWidth: vw, innerHeight: vh, dpr: devicePixelRatio, screen: {w:screen.width,h:screen.height}, visualViewport: visualViewport ? {w:visualViewport.width,h:visualViewport.height,scale:visualViewport.scale} : null},
    scroll: {scrollX, scrollY, docScrollHeight: de.scrollHeight, bodyScrollHeight: body.scrollHeight, clientHeight: de.clientHeight, scrollHeight: de.scrollHeight},
    documentOverflow: {html: getComputedStyle(de).overflow, body: getComputedStyle(body).overflow, htmlHeight: getComputedStyle(de).height, bodyHeight: getComputedStyle(body).height, scrollBehavior: getComputedStyle(de).scrollBehavior},
    bodyBg: getComputedStyle(body).backgroundColor, htmlBg: getComputedStyle(de).backgroundColor,
    canvases, fixed, headings, nav, bodyText,
    scripts: [...document.scripts].map(s => ({src:s.src, type:s.type, inline:!s.src})),
    stylesheets: [...document.styleSheets].map(s => s.href),
    fonts: [...document.fonts].map(f => ({family:f.family, weight:f.weight, style:f.style, status:f.status})).reduce((acc,f)=>{const k=f.family+'|'+f.weight; if(!acc[k]) acc[k]={...f,count:0}; acc[k].count++; return acc;},{}),
    nodes: document.querySelectorAll('*').length,
    htmlLang: de.lang,
    metaRobots: document.querySelector('meta[name=robots]')?.content || null,
    webgl: (()=>{try{const c=document.querySelector('canvas'); if(!c) return null; const gl=c.getContext('webgl2')||c.getContext('webgl'); if(!gl) return null; const dbg=gl.getExtension('WEBGL_debug_renderer_info'); return {version:gl.getParameter(gl.VERSION), vendor: dbg?gl.getParameter(dbg.UNMASKED_VENDOR_WEBGL):gl.getParameter(gl.VENDOR), renderer: dbg?gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER), maxTextureSize: gl.getParameter(gl.MAX_TEXTURE_SIZE), antialias: gl.getContextAttributes()?.antialias};}catch(e){return {error:String(e)}}})()
  };
})()`);

await writeJson('research/measurements/desktop-initial.json', snapshot);
await screenshot(cdp, 'research/reference/desktop-initial.png');
await sleep(1500);
await screenshot(cdp, 'research/reference/desktop-initial-2.png');
console.log(JSON.stringify(snapshot, null, 2));
cdp.close();
