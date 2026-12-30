import { connectToTarget, getPositionXeroTarget, evaluate, writeJson } from './cdp-lib.mjs';

const target = await getPositionXeroTarget();
if (!target) throw new Error('No Position Xero target open');
const cdp = await connectToTarget(target);

const scrollProbe = await evaluate(cdp, `(async () => {
  window.scrollTo(0, 0);
  await new Promise(r => setTimeout(r, 300));
  const samples = [];
  const t0 = performance.now();
  window.scrollTo(0, 1200);
  const startY = scrollY;
  for (const delay of [0, 16, 50, 100, 200, 400, 800, 1200]) {
    const wait = delay - (samples.at(-1)?.delay || 0);
    if (wait > 0) await new Promise(r => setTimeout(r, wait));
    samples.push({delay, elapsed: Math.round(performance.now() - t0), scrollY: Math.round(scrollY)});
  }
  window.scrollTo(0, 0);
  return {startY, samples, final: scrollY};
})()`);

const structure = await evaluate(cdp, `(() => {
  const describe = (el) => {
    const r = el.getBoundingClientRect();
    return {
      tag: el.tagName, id: el.id || null, cls: typeof el.className === 'string' ? el.className.slice(0,140) : null,
      topAbs: Math.round(r.top + scrollY), height: Math.round(r.height), width: Math.round(r.width),
      textHead: (el.innerText || '').trim().replace(/\\s+/g,' ').slice(0,140),
      bg: getComputedStyle(el).backgroundColor, color: getComputedStyle(el).color,
      position: getComputedStyle(el).position, display: getComputedStyle(el).display,
      children: el.children.length,
    };
  };
  const main = document.querySelector('main') || document.body;
  const topLevel = [...main.children].map(describe);
  const sections = [...document.querySelectorAll('section, [data-section], .chapter, .scene, main > div, main > article')].slice(0,80).map(describe);
  const landmarkEls = [...document.querySelectorAll('header, nav, main, footer, aside')].map(describe);
  const navLinks = [...document.querySelectorAll('a')].filter(a => a.closest('header, nav, .rail, .side-menu, aside.news-hud') || /DEMAND|PROOF|POSITION ZERO|CALCULATOR|METHOD|SERVICES/i.test(a.innerText||'')).slice(0,80).map(a => { const r=a.getBoundingClientRect(); return {text:(a.innerText||a.getAttribute('aria-label')||'').trim().replace(/\\s+/g,' ').slice(0,80), href:a.getAttribute('href'), cls:String(a.className).slice(0,100), topAbs: Math.round(r.top+scrollY), left:Math.round(r.left), w:Math.round(r.width), h:Math.round(r.height)}; });
  return {topLevel, sections, landmarkEls, navLinks, mainChildren: main.children.length, title: document.title};
})()`);

await writeJson('research/measurements/scroll-probe.json', {scrollProbe, structure});
console.log(JSON.stringify({scrollProbe, topLevel: structure.topLevel, landmarks: structure.landmarkEls, navLinks: structure.navLinks.slice(0,50)}, null, 2));
cdp.close();
