// Records a local motion clip of the immersive experience scrolling through every
// chapter, for human review (not shipped in docs/media). Output goes to
// artifacts/visual/phase-3/motion/ (gitignored). Requires ffmpeg with libx264 for mp4.

import { chromium } from 'playwright-core';
import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

const PORT = Number(process.env.MOTION_PORT || 4199);
const BASE = `http://127.0.0.1:${PORT}`;
const CHROME = process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const OUT_DIR = process.env.MOTION_OUT || 'artifacts/visual/phase-3/motion';
const WIDTH = 1280;
const HEIGHT = 720;
const TMP = await fs.mkdtemp(path.join(os.tmpdir(), 'px-motion-'));

let server, browser;
try {
  server = spawn(process.execPath, [path.resolve('node_modules/vite/bin/vite.js'), 'preview', '--host', '127.0.0.1', '--port', String(PORT), '--bypass-lock'], { stdio: 'ignore' });
  const start = Date.now();
  for (;;) { try { if ((await fetch(BASE)).ok) break; } catch {} if (Date.now() - start > 20000) throw new Error('server timeout'); await new Promise((r) => setTimeout(r, 150)); }

  browser = await chromium.launch({ executablePath: CHROME, headless: true, args: ['--no-sandbox', '--use-angle=metal', '--enable-webgl', '--hide-scrollbars'] });
  const context = await browser.newContext({ viewport: { width: WIDTH, height: HEIGHT }, deviceScaleFactor: 1, recordVideo: { dir: TMP, size: { width: WIDTH, height: HEIGHT } } });
  const page = await context.newPage();

  await page.goto(BASE + '/', { waitUntil: 'load', timeout: 60000 });
  await page.waitForFunction(() => document.documentElement.dataset.experienceReady === 'true', { timeout: 30000 }).catch(() => {});
  await page.waitForTimeout(3200);

  const maxScroll = await page.evaluate(() => document.documentElement.scrollHeight - window.innerHeight);
  const SCROLL_MS = Number(process.env.MOTION_SCROLL_MS || 13000);
  const t0 = Date.now();
  await page.mouse.move(WIDTH / 2, HEIGHT / 2);
  let sent = 0;
  while (true) {
    const t = Math.min(1, (Date.now() - t0) / SCROLL_MS);
    const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    const target = Math.round(maxScroll * eased);
    const delta = Math.min(240, target - sent);
    if (delta > 0) { await page.mouse.wheel(0, delta); sent += delta; }
    if (t >= 1 && sent >= maxScroll) break;
    await page.waitForTimeout(40);
  }
  await page.waitForTimeout(1600);

  const video = page.video();
  await context.close();
  const webmTmp = path.join(TMP, 'raw.webm');
  await video.saveAs(webmTmp);
  await browser.close();
  browser = null;

  await fs.mkdir(OUT_DIR, { recursive: true });
  const webm = path.join(OUT_DIR, 'experience-scroll.webm');
  const mp4 = path.join(OUT_DIR, 'experience-scroll.mp4');
  await fs.copyFile(webmTmp, webm);
  const conv = spawnSync('ffmpeg', ['-y', '-i', webm, '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-crf', '20', mp4], { stdio: ['ignore', 'ignore', 'pipe'], encoding: 'utf8' });
  if (conv.status !== 0) console.error('ffmpeg mp4 conversion failed (webm still available):', conv.stderr?.slice(0, 400));
  const stats = [];
  for (const file of [webm, mp4]) {
    try { const s = await fs.stat(file); stats.push({ file, bytes: s.size }); } catch {}
  }
  console.log(JSON.stringify({ outDir: OUT_DIR, files: stats }));
} finally {
  await browser?.close();
  server?.kill();
}
