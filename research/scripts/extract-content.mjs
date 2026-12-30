import { connectToTarget, getPositionXeroTarget, setViewport, navigateFresh, waitFor, evaluate, sleep, writeJson } from './cdp-lib.mjs';
const target = await getPositionXeroTarget();
if (!target) throw new Error('Position Xero target not open');
const cdp = await connectToTarget(target);
await setViewport(cdp, { width: 1440, height: 900, dpr: 1, mobile: false });
await navigateFresh(cdp);
await waitFor(cdp, `document.readyState === 'complete'`);
await waitFor(cdp, `!!document.querySelector('#calc-worth')`, 45000);
await sleep(4200);
const data = await evaluate(cdp, `(() => {
  const norm = (s) => (s || '').trim().replace(/\\s+/g, ' ');
  const leafItems = (root) => {
    const out = [];
    const seen = new Set();
    const els = root.querySelectorAll('h1,h2,h3,h4,h5,h6,p,li,dt,dd,figcaption,blockquote,label,output,button,a[href]');
    for (const el of els) {
      if (el.closest('.visually-hidden')) continue;
      if (el.closest('script,style,noscript')) continue;
      let text = norm(el.innerText || el.getAttribute('aria-label') || '');
      if (!text) continue;
      if (['A','BUTTON'].includes(el.tagName) && el.querySelector('h1,h2,h3,h4,h5,h6,p')) {
        const htxt = norm(el.innerText);
        if (htxt.length > 80 && !el.closest('.footer')) continue;
      }
      const key = el.tagName + '|' + text + '|' + (el.getAttribute('href') || '');
      if (seen.has(key)) continue;
      seen.add(key);
      const item = { tag: el.tagName, role: el.getAttribute('role') || null, cls: typeof el.className === 'string' ? el.className.slice(0, 80) : '', text: text.slice(0, 1500) };
      if (el.getAttribute('href')) item.href = el.getAttribute('href');
      if (el.getAttribute('aria-label')) item.ariaLabel = el.getAttribute('aria-label');
      if (el.tagName === 'OUTPUT' || el.tagName === 'INPUT') { item.id = el.id; item.value = el.value; }
      out.push(item);
    }
    return out;
  };
  const layers = {};
  for (const sel of ['.header','.news-hud','.kv-intro','.scroll-hint','.rail','.hero-layer','.stakes-layer','.works-layer','.mv--mission','.calc','.mv--vision','.service-layer','.cognexa','.ledger','.outro','.footer','.side-menu']) {
    const el = document.querySelector(sel);
    layers[sel] = el ? { text: norm(el.innerText).slice(0, 12000), items: leafItems(el) } : null;
  }
  const runs = [...document.querySelectorAll('main > section')].map((el, i) => ({ index: i, cls: el.className, text: norm(el.innerText).slice(0, 3000), items: leafItems(el) }));
  return { title: document.title, lang: document.documentElement.lang, metaDescription: document.querySelector('meta[name="description"]')?.getAttribute('content') || null, layers, runways: runs };
})()`);
await writeJson('research/measurements/content-inventory.json', { capturedAt: new Date().toISOString(), viewport: [1440,900], ...data });
console.log('layers', Object.fromEntries(Object.entries(data.layers).map(([k,v]) => [k, v ? v.items.length : null])), 'runways', data.runways.length, 'description', data.metaDescription);
cdp.close();
