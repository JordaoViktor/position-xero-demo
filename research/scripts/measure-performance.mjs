import fs from 'node:fs/promises';
import { connectToTarget, getPositionXeroTarget, setViewport, navigateFresh, waitFor, evaluate, sleep, writeJson } from './cdp-lib.mjs';

const VIEWPORTS = {
  desktop: { width: 1440, height: 900, dpr: 1, mobile: false },
  mobile: { width: 390, height: 844, dpr: 1, mobile: true },
};
const durationMs = 6000;
const target = await getPositionXeroTarget();
if (!target) throw new Error('Position Xero target not open');
const cdp = await connectToTarget(target);
await fs.mkdir('research/measurements/performance', { recursive: true });

for (const [id, vp] of Object.entries(VIEWPORTS)) {
  await setViewport(cdp, vp);
  await navigateFresh(cdp);
  await waitFor(cdp, `document.readyState === 'complete'`);
  await waitFor(cdp, `document.fonts.status === 'loaded'`, 30000).catch(() => null);
  await waitFor(cdp, `!!document.querySelector('#calc-worth')`, 45000);
  await sleep(4200);
  const baseline = await evaluate(cdp, `(() => {
    const nav = performance.getEntriesByType('navigation')[0];
    const paints = performance.getEntriesByType('paint').map(p => ({ name: p.name, startTime: Math.round(p.startTime * 10) / 10 }));
    const resources = performance.getEntriesByType('resource');
    const glCanvas = [...document.querySelectorAll('canvas')][1];
    let webgl = null;
    try { const gl = glCanvas?.getContext('webgl2') || glCanvas?.getContext('webgl'); if (gl) { const ext = gl.getExtension('WEBGL_debug_renderer_info'); webgl = { version: gl.getParameter(gl.VERSION), vendor: ext ? gl.getParameter(ext.UNMASKED_VENDOR_WEBGL) : null, renderer: ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : null, antialias: gl.getContextAttributes()?.antialias }; } } catch (e) { webgl = { error: String(e) }; }
    const mem = performance.memory ? { usedJSHeapMB: Math.round(performance.memory.usedJSHeapSize / 104857.6) / 10, totalJSHeapMB: Math.round(performance.memory.totalJSHeapSize / 104857.6) / 10 } : null;
    return {
      navigation: nav ? { type: nav.type, startTime: nav.startTime, redirect: nav.redirectEnd - nav.redirectStart, dns: nav.domainLookupEnd - nav.domainLookupStart, connect: nav.connectEnd - nav.connectStart, ttfb: nav.responseStart - nav.requestStart, response: nav.responseEnd - nav.responseStart, domContentLoaded: nav.domContentLoadedEventEnd - nav.startTime, load: nav.loadEventEnd - nav.startTime, transferSize: nav.transferSize, encodedBodySize: nav.encodedBodySize, decodedBodySize: nav.decodedBodySize } : null,
      paints, resourceCount: resources.length,
      resourceTypes: resources.reduce((a, r) => { const k = r.initiatorType || 'other'; a[k] = (a[k] || 0) + 1; return a; }, {}),
      domNodes: document.getElementsByTagName('*').length, webgl, memory: mem,
      canvasCount: document.querySelectorAll('canvas').length, maxScroll: document.documentElement.scrollHeight - innerHeight,
      dpr: devicePixelRatio, viewport: [innerWidth, innerHeight], ua: navigator.userAgent
    };
  })()`);

  const frames = await evaluate(cdp, `(async () => {
    const duration = ${durationMs};
    const maxScroll = document.documentElement.scrollHeight - innerHeight;
    const longTasks = [];
    let po = null;
    try {
      po = new PerformanceObserver(list => { for (const e of list.getEntries()) longTasks.push({ start: Math.round(e.startTime), duration: Math.round(e.duration * 10) / 10 }); });
      po.observe({ entryTypes: ['longtask'] });
    } catch {}
    window.scrollTo(0, 0);
    await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
    const ts = [];
    const scrollYs = [];
    const start = performance.now();
    await new Promise(resolve => {
      const tick = (t) => {
        ts.push(t);
        const elapsed = t - start;
        const p = Math.min(elapsed / duration, 1);
        window.scrollTo(0, Math.round(maxScroll * p));
        if (ts.length % 30 === 0) scrollYs.push(Math.round(scrollY));
        if (elapsed < duration) requestAnimationFrame(tick); else resolve();
      };
      requestAnimationFrame(tick);
    });
    await new Promise(r => setTimeout(r, 500));
    try { po?.disconnect(); } catch {}
    return { ts, scrollYs, longTasks, endY: Math.round(scrollY) };
  })()`);

  const diffs = frames.ts.slice(1).map((t, i) => t - frames.ts[i]).sort((a, b) => a - b);
  const pct = (q) => diffs[Math.min(diffs.length - 1, Math.floor(diffs.length * q))] || null;
  const sum = diffs.reduce((a, b) => a + b, 0);
  const summary = {
    frameCount: frames.ts.length,
    durationMs: Math.round(frames.ts.at(-1) - frames.ts[0]),
    avgFrameMs: Math.round((sum / diffs.length) * 100) / 100,
    avgFps: Math.round((1000 * diffs.length / sum) * 10) / 10,
    medianFrameMs: Math.round(pct(0.5) * 100) / 100,
    p95FrameMs: Math.round(pct(0.95) * 100) / 100,
    p99FrameMs: Math.round(pct(0.99) * 100) / 100,
    maxFrameMs: Math.round(diffs.at(-1) * 100) / 100,
    framesOver33ms: diffs.filter(d => d > 33.4).length,
    longTaskCount: frames.longTasks.length,
    longTaskTotalMs: Math.round(frames.longTasks.reduce((a, b) => a + b.duration, 0) * 10) / 10,
    longTaskMaxMs: frames.longTasks.length ? Math.max(...frames.longTasks.map(x => x.duration)) : 0,
    endY: frames.endY
  };
  await writeJson(`research/measurements/performance/${id}.json`, { viewportId: id, viewportConfig: vp, capturedAt: new Date().toISOString(), durationMs, baseline, scrollSummary: summary, longTasks: frames.longTasks, frameIntervals: diffs.map(d => Math.round(d * 100) / 100) });
  console.log(id, JSON.stringify({ summary, nav: baseline.navigation && { ttfb: Math.round(baseline.navigation.ttfb), dcl: Math.round(baseline.navigation.domContentLoaded), load: Math.round(baseline.navigation.load), resources: baseline.resourceCount, domNodes: baseline.domNodes, mem: baseline.memory } }));
}
cdp.close();
