import { chromium } from 'playwright-core';
import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

const PORT = Number(process.env.GIF_PORT || 4199);
const BASE = `http://127.0.0.1:${PORT}`;
const CHROME = process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const OUT = process.env.GIF_OUT || 'docs/media/root-scroll.gif';
const WIDTH = 1280;
const HEIGHT = 720;
const TRIM_START = process.env.GIF_TRIM_START || '4.2';
const FPS = process.env.GIF_FPS || '8';
const SCALE = process.env.GIF_WIDTH || '760';
const COLORS = process.env.GIF_COLORS || '128';
const LOSSY = process.env.GIF_LOSSY || '50';
const TMP = await fs.mkdtemp(path.join(os.tmpdir(), 'px-gif-'));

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
  await page.waitForTimeout(5200);

  const metrics = await page.evaluate(() => ({
    scrollHeight: document.documentElement.scrollHeight,
    innerHeight: window.innerHeight,
    maxScroll: document.documentElement.scrollHeight - window.innerHeight,
  }));
  console.error('metrics', JSON.stringify(metrics));

  const SCROLL_MS = Number(process.env.GIF_SCROLL_MS || 13000);
  const maxScroll = metrics.maxScroll;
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
  await page.waitForTimeout(1400);
  const video = page.video();
  await context.close();
  const webm = path.join(TMP, 'raw.webm');
  await video.saveAs(webm);
  await browser.close();
  browser = null;

  await fs.mkdir(path.dirname(OUT), { recursive: true });
  const baseGif = path.join(TMP, 'base.gif');
  const filter = `fps=${FPS},scale=${SCALE}:-1:flags=lanczos,split[s0][s1];[s0]palettegen=max_colors=${COLORS}:stats_mode=diff[p];[s1][p]paletteuse=dither=bayer:bayer_scale=4:diff_mode=rectangle`;
  const res = spawnSync('ffmpeg', ['-y', '-ss', TRIM_START, '-i', webm, '-vf', filter, '-loop', '0', baseGif], { stdio: ['ignore', 'ignore', 'pipe'], encoding: 'utf8' });
  if (res.status !== 0) { console.error(res.stderr); throw new Error('ffmpeg failed'); }

  const hasGifsicle = spawnSync('gifsicle', ['--version'], { stdio: 'ignore' }).status === 0;
  if (hasGifsicle) {
    const opt = spawnSync('gifsicle', ['--optimize=3', `--lossy=${LOSSY}`, baseGif, '-o', OUT], { stdio: ['ignore', 'ignore', 'pipe'], encoding: 'utf8' });
    if (opt.status !== 0) { console.error(opt.stderr); throw new Error('gifsicle failed'); }
  } else {
    await fs.copyFile(baseGif, OUT);
    console.error('gifsicle not found; wrote unoptimized gif (install gifsicle for a much smaller file)');
  }
  const stat = await fs.stat(OUT);
  console.error('wrote', OUT, (stat.size / 1024 / 1024).toFixed(2) + ' MB');
  console.log(JSON.stringify({ out: OUT, bytes: stat.size, rawVideo: webm }));
} finally {
  await browser?.close();
  server?.kill();
}
