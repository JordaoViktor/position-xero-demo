import { chromium } from 'playwright-core';
import { spawn } from 'node:child_process';
import fs from 'node:fs/promises';
import path from 'node:path';

const PORT = Number(process.env.VISUAL_PORT || 4191);
const BASE = `http://127.0.0.1:${PORT}`;
const CHROME = process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const OUT = 'artifacts/visual/phase-2';
const VPS = [
  ['desktop', 1440, 900], ['v1280', 1280, 800], ['tablet', 768, 1024], ['mobile', 390, 844], ['mobile-small', 360, 800],
];
const ROUTES = [
  ['home', '/home'], ['packages', '/packages'], ['sign-up', '/sign-up?package=minimum&billing=monthly&currency=USD'],
  ['work', '/work'], ['about', '/about'], ['contact', '/contact'], ['faq', '/faq'], ['blog', '/blog/'],
  ['cost-calculator', '/website-cost-calculator-south-africa'], ['get-started', '/get-started'],
];
let server, browser;
try {
  server = spawn(process.execPath, [path.resolve('node_modules/vite/bin/vite.js'), 'preview', '--host', '127.0.0.1', '--port', String(PORT), '--bypass-lock'], { stdio: 'ignore' });
  const start = Date.now();
  for (;;) { try { if ((await fetch(BASE)).ok) break; } catch {} if (Date.now() - start > 20000) throw new Error('server timeout'); await new Promise((r) => setTimeout(r, 150)); }
  browser = await chromium.launch({ executablePath: CHROME, headless: true, args: ['--no-sandbox', '--use-angle=metal', '--enable-webgl'] });
  const manifest = { capturedAt: new Date().toISOString(), base: BASE, browser: 'Chrome headless via playwright-core', currencyForComparison: 'USD (matches reference USD-locale captures)', viewports: VPS.map((v) => ({ id: v[0], width: v[1], height: v[2] })), captures: [] };
  for (const [vpId, width, height] of VPS) {
    const dir = path.join(OUT, vpId); await fs.mkdir(dir, { recursive: true });
    const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1 });
    await context.addInitScript(() => { try { if (location.origin.startsWith('http://127.0.0.1')) { localStorage.setItem('px-demo:currency', JSON.stringify('USD')); sessionStorage.setItem('px-intro-seen', '1'); } } catch {} });
    const page = await context.newPage();
    for (const [slug, route] of ROUTES) {
      await page.goto(BASE + route, { waitUntil: 'domcontentloaded', timeout: 45000 });
      await page.waitForSelector('#main'); await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(450);
      const file = path.join(dir, `${slug}.jpg`);
      await page.screenshot({ path: file, type: 'jpeg', quality: 90 });
      manifest.captures.push({ viewport: vpId, route, slug, file, width, height });
      console.error('captured', vpId, slug);
    }
    // Immersive top + bottom, same protocol as reference phase-2 captures.
    await page.goto(BASE + '/experience', { waitUntil: 'load', timeout: 60000 });
    await page.waitForFunction(() => document.body.getAttribute('data-gl-ready') === 'true', { timeout: 30000 }).catch(() => {});
    await page.waitForTimeout(4300);
    let file = path.join(dir, 'experience-top.jpg'); await page.screenshot({ path: file, type: 'jpeg', quality: 90 });
    manifest.captures.push({ viewport: vpId, route: '/experience', slug: 'experience-top', file, width, height, state: 'top' });
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight - innerHeight)); await page.waitForTimeout(900);
    file = path.join(dir, 'experience-bottom.jpg'); await page.screenshot({ path: file, type: 'jpeg', quality: 90 });
    manifest.captures.push({ viewport: vpId, route: '/experience', slug: 'experience-bottom', file, width, height, state: 'bottom' });
    console.error('captured', vpId, 'experience top/bottom');
    await context.close();
  }
  // Meaningful interactive states (local-only evidence; no reference baseline captured for these exact controls).
  const stateDir = path.join(OUT, 'states'); await fs.mkdir(stateDir, { recursive: true });
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  const p = await ctx.newPage();
  await p.goto(BASE + '/packages', { waitUntil: 'domcontentloaded' }); await p.waitForSelector('#plans');
  await p.locator('[data-packages-billing="yearly"]').click(); await p.waitForTimeout(200);
  await p.screenshot({ path: path.join(stateDir, 'packages-yearly.jpg'), type: 'jpeg', quality: 90 });
  manifest.captures.push({ viewport: 'desktop', route: '/packages?state=yearly', slug: 'state-packages-yearly', file: path.join(stateDir, 'packages-yearly.jpg'), stateOnly: true });
  await p.goto(BASE + '/sign-up?package=standard&billing=yearly&currency=ZAR', { waitUntil: 'domcontentloaded' }); await p.waitForSelector('#signup-form');
  await p.fill('#su-business', 'Demo Plumbing Co.'); await p.fill('#su-name', 'Alex Example'); await p.fill('#su-cell', '+27 00 000 0000'); await p.fill('#su-email', 'alex@example.test'); await p.check('input[name=agree]');
  await p.locator('#signup-submit').click(); await p.waitForSelector('#checkout-dialog[open]'); await p.waitForTimeout(200);
  await p.screenshot({ path: path.join(stateDir, 'sign-up-checkout-dialog.jpg'), type: 'jpeg', quality: 90 });
  manifest.captures.push({ viewport: 'desktop', route: '/sign-up?state=checkout-dialog', slug: 'state-sign-up-checkout-dialog', file: path.join(stateDir, 'sign-up-checkout-dialog.jpg'), stateOnly: true });
  await p.goto(BASE + '/website-cost-calculator-south-africa', { waitUntil: 'domcontentloaded' }); await p.waitForSelector('#cost-output-inner');
  await p.locator('input[name=who][value=package]').check(); await p.locator('input[name=shop]').check(); await p.waitForTimeout(150);
  await p.screenshot({ path: path.join(stateDir, 'cost-calculator-quote.jpg'), type: 'jpeg', quality: 90 });
  manifest.captures.push({ viewport: 'desktop', route: '/website-cost-calculator?state=quote', slug: 'state-cost-calculator-quote', file: path.join(stateDir, 'cost-calculator-quote.jpg'), stateOnly: true });
  await p.goto(BASE + '/home', { waitUntil: 'domcontentloaded' }); await p.waitForSelector('.home-hero');
  await p.locator('[data-theme-toggle]').first().click(); await p.waitForTimeout(250);
  await p.screenshot({ path: path.join(stateDir, 'home-dark.jpg'), type: 'jpeg', quality: 90 });
  manifest.captures.push({ viewport: 'desktop', route: '/?state=dark', slug: 'state-home-dark', file: path.join(stateDir, 'home-dark.jpg'), stateOnly: true });
  await ctx.close();
  await fs.writeFile(path.join(OUT, 'local-manifest.json'), JSON.stringify(manifest, null, 2));
  console.log(JSON.stringify({ captures: manifest.captures.length, viewports: manifest.viewports }));
} finally {
  await browser?.close();
  server?.kill();
}
