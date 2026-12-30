import { chromium } from 'playwright-core';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import fs from 'node:fs/promises';
import fsSync from 'node:fs';
import path from 'node:path';

const PORT = Number(process.env.E2E_PORT || 4188);
const BASE = `http://127.0.0.1:${PORT}`;
const CHROME = process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const results = [];
const startedAt = new Date().toISOString();
let server;
let browser;

async function waitForServer(url, timeoutMs = 20000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try { const r = await fetch(url); if (r.ok) return; } catch {}
    await new Promise((r) => setTimeout(r, 150));
  }
  throw new Error('Preview server did not start: ' + url);
}

async function startServer() {
  const viteBin = path.resolve('node_modules/vite/bin/vite.js');
  server = spawn(process.execPath, [viteBin, 'preview', '--host', '127.0.0.1', '--port', String(PORT), '--bypass-lock'], { stdio: 'ignore', env: { ...process.env } });
  await waitForServer(`${BASE}/`);
}

function attachAudit(page, label) {
  const audit = { errors: [], console: [], failed: [], external: [], nonGet: [] };
  page.on('pageerror', (e) => { audit.errors.push(`${label}: ${e.message}`); });
  page.on('console', (m) => { if (m.type() === 'error') audit.console.push(`${label}: ${m.text()}`); });
  page.on('request', (r) => {
    try {
      const u = new URL(r.url());
      if ((u.protocol === 'http:' || u.protocol === 'https:') && u.host !== `127.0.0.1:${PORT}`) audit.external.push(`${r.method()} ${r.url()}`);
      if (!['GET', 'HEAD', 'OPTIONS'].includes(r.method())) audit.nonGet.push(`${r.method()} ${r.url()}`);
    } catch {}
  });
  page.on('requestfailed', (r) => {
    const err = r.failure()?.errorText || '';
    if (r.url().startsWith(BASE) && !err.includes('ERR_ABORTED')) audit.failed.push(`${r.url()} ${err}`);
  });
  return audit;
}

async function withPage(name, fn, opts = {}) {
  const context = await browser.newContext({
    viewport: opts.viewport || { width: 1440, height: 900 },
    reducedMotion: opts.reducedMotion ? 'reduce' : 'no-preference',
    permissions: opts.permissions || [],
  });
  const page = await context.newPage();
  const audit = attachAudit(page, name);
  try {
    await fn(page, context, audit);
    await page.waitForTimeout(120);
  } finally {
    await context.close();
  }
  const problems = [...audit.errors, ...audit.console, ...audit.failed, ...audit.external, ...audit.nonGet];
  if (problems.length) throw new Error(`${name}: browser/network audit failed:\n${problems.slice(0, 8).join('\n')}`);
}

async function open(page, pathname, wait = 'domcontentloaded') {
  const resp = await page.goto(BASE + pathname, { waitUntil: wait, timeout: 45000 });
  assert.equal(resp.status(), 200, `HTTP status for ${pathname}`);
  await page.waitForSelector('#main', { timeout: 15000 });
  return resp;
}
async function h1(page) { return (await page.locator('h1').first().innerText()).trim(); }
async function waitUrl(page, pathPart) { await page.waitForURL((u) => `${u.pathname}${u.search}` === pathPart || u.pathname === pathPart, { timeout: 10000 }); }
async function fillSignup(page, { business = 'Demo Plumbing Co.', name = 'Alex Example', cell = '+27 00 000 0000', email = 'alex@example.test', agree = true } = {}) {
  await page.fill('#su-business', business); await page.fill('#su-name', name); await page.fill('#su-cell', cell); await page.fill('#su-email', email);
  if (agree) await page.check('input[name=agree]');
}
async function openCheckout(page) { await page.locator('#signup-submit').click(); await page.waitForSelector('#checkout-dialog[open]', { timeout: 5000 }); }
async function runCheckoutOutcome(page, outcome) {
  await page.locator(`input[name=paymentOutcome][value=${outcome}]`).check();
  await page.locator('#run-demo-payment').click();
  await page.waitForFunction((o) => o === 'success' ? !!document.querySelector('#demo-receipt') : !!document.querySelector('#payment-result .inline-status--error, #payment-result .inline-status--warn'), outcome, { timeout: 5000 });
}
async function step(id, name, fn) {
  const t = Date.now();
  try {
    await fn();
    results.push({ id, name, status: 'passed', durationMs: Date.now() - t });
    console.log(`PASS ${id} — ${name} (${Date.now() - t}ms)`);
  } catch (err) {
    results.push({ id, name, status: 'failed', durationMs: Date.now() - t, error: String(err.stack || err.message || err).slice(0, 3000) });
    console.log(`FAIL ${id} — ${name}: ${String(err.message || err).slice(0, 300)}`);
  }
}

async function boot() {
  await startServer();
  browser = await chromium.launch({ executablePath: CHROME, headless: true, args: ['--no-sandbox', '--use-angle=metal', '--enable-webgl'] });
}

// ---------------------------------------------------------------------------
await boot();

await step('E01', 'Original immersive at /, /experience alias, conventional /home and scroll restoration', async () => {
  await withPage('E01', async (page) => {
    // 1. The root is the original immersive page again.
    await open(page, '/', 'load');
    await page.waitForFunction(() => document.body.getAttribute('data-gl-ready') === 'true', { timeout: 30000 }).catch(() => {});
    assert.match(await page.title(), /What We Can Build/);
    assert.equal(await page.evaluate(() => document.querySelectorAll('canvas').length), 5);
    assert.equal(await page.evaluate(() => document.body.classList.contains('no-3d')), false);
    // 2. Its original PACKAGES link opens the new Phase 2 page.
    await page.locator('header a[href="/packages"]').first().click();
    await page.waitForURL((u) => u.pathname === '/packages', { timeout: 20000 });
    await page.waitForSelector('main h1'); assert.match(await h1(page), /Website packages/);
    // 3. The brand in the new SPA goes to the relocated conventional home, not to the immersive root.
    await page.locator('.site-header .brand').click();
    await waitUrl(page, '/home'); await page.waitForSelector('.home-hero');
    assert.match(await h1(page), /We build your website/);
    await page.waitForTimeout(200);
    // 4. Home scroll restoration survives a round trip through /experience.
    await page.evaluate(() => window.scrollTo(0, 700)); await page.waitForTimeout(150);
    const saved = await page.evaluate(() => Math.round(window.scrollY));
    assert.ok(saved >= 600, 'home scrolled before leaving');
    await page.locator('.site-header a[href="/experience"]').first().click();
    await page.waitForURL((u) => u.pathname === '/experience', { timeout: 20000 });
    await page.waitForFunction(() => document.body.getAttribute('data-gl-ready') === 'true', { timeout: 30000 });
    assert.equal(await page.evaluate(() => document.querySelectorAll('canvas').length), 5);
    await page.goBack({ waitUntil: 'load' });
    await page.waitForSelector('main h1'); await page.waitForTimeout(500);
    assert.equal(new URL(page.url()).pathname, '/home');
    const restored = await page.evaluate(() => Math.round(window.scrollY));
    assert.ok(Math.abs(restored - saved) <= 100, `scroll restoration: expected ~${saved}, got ${restored}`);
    // 5. From /experience, the original logo returns to the root (the original first page).
    await page.locator('.site-header a[href="/experience"]').first().click();
    await page.waitForURL((u) => u.pathname === '/experience', { timeout: 20000 });
    await page.locator('header a[href="/"]').first().click();
    await page.waitForURL((u) => u.pathname === '/', { timeout: 20000 });
    await page.waitForFunction(() => document.title.includes('What We Can Build'), { timeout: 20000 });
    await page.waitForFunction(() => document.body.getAttribute('data-gl-ready') === 'true', { timeout: 30000 }).catch(() => {});
    assert.match(await page.title(), /What We Can Build/);
    assert.equal(await page.evaluate(() => document.querySelectorAll('canvas').length), 5);
  });
});

await step('E02', 'Immersive top to bottom: chapters, content and closing CTA/footer', async () => {
  await withPage('E02', async (page) => {
    await open(page, '/experience', 'load');
    await page.waitForFunction(() => document.body.getAttribute('data-gl-ready') === 'true', { timeout: 30000 }).catch(() => {});
    assert.match(await page.title(), /What We Can Build/);
    assert.equal(await page.evaluate(() => document.querySelectorAll('canvas').length), 5);
    const meta = await page.evaluate(() => ({ doc: document.documentElement.scrollHeight, max: document.documentElement.scrollHeight - innerHeight }));
    assert.ok(meta.doc > 30000 && meta.doc < 33500, `experience doc height ${meta.doc}`);
    const at = async (p) => { await page.evaluate((y) => window.scrollTo(0, y), Math.round(meta.max * p)); await page.waitForTimeout(650); };
    await at(0);
    assert.ok(await page.locator('.kv-intro').isVisible(), 'hero intro visible at top');
    await at(0.1);
    const works = await page.evaluate(() => ({ op: parseFloat(getComputedStyle(document.querySelector('.works-layer')).opacity), active: [...document.querySelectorAll('.works-item')].filter(e => parseFloat(getComputedStyle(e).opacity) > 0.5).length }));
    assert.ok(works.op > 0.85 && works.active >= 1, `works at 10%: ${JSON.stringify(works)}`);
    await at(0.42);
    assert.ok(await page.evaluate(() => parseFloat(getComputedStyle(document.querySelector('.calc')).opacity) > 0.9), 'calculator visible at 42%');
    assert.ok(await page.locator('#calc-annual').isVisible(), 'annual output visible');
    await at(0.6);
    const svc = await page.evaluate(() => ({ op: parseFloat(getComputedStyle(document.querySelector('.service-layer')).opacity), text: document.querySelector('.service-layer')?.innerText || '' }));
    assert.ok(svc.op > 0.85 && /Websites built for leads|Search & AI visibility|WEB DEVELOPMENT/i.test(svc.text), 'service content at 60%');
    await at(1);
    const tail = await page.locator('body').innerText();
    assert.match(tail, /Your free website, built in code/);
    assert.match(tail, /Privacy/);
    assert.match(tail, /Recruitment demo · no real transactions/);
    assert.equal(await page.evaluate(() => document.querySelectorAll('canvas').length), 5, 'no leaked/lost canvases after full scroll');
  });
});

await step('E03', 'Desktop and mobile menus: links, focus, Escape and no overflow', async () => {
  await withPage('E03-desktop', async (page) => {
    await open(page, '/home');
    await page.keyboard.press('Tab');
    const firstFocus = await page.evaluate(() => ({ text: (document.activeElement?.innerText || '').trim(), href: document.activeElement?.getAttribute('href') }));
    assert.equal(firstFocus.href, '#main', 'first Tab reaches skip link');
    const themeBtn = page.locator('.header-actions [data-theme-toggle]');
    await themeBtn.click();
    assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark');
    assert.equal(await themeBtn.getAttribute('aria-pressed'), 'true');
    await themeBtn.click();
    assert.equal(await page.locator('html').getAttribute('data-theme'), 'light');
    assert.equal(await themeBtn.getAttribute('aria-pressed'), 'false');
    const more = page.locator('.nav-more'); await more.locator('summary').click();
    assert.ok(await more.locator('.more-panel').isVisible(), 'more panel opens');
    assert.ok((await more.locator('a').count()) >= 6, 'more links present');
    await page.keyboard.press('Escape');
    assert.equal(await more.getAttribute('open'), null, 'Escape closes more panel');
    await page.locator('.desktop-nav a[href="/work"]').click();
    await waitUrl(page, '/work'); assert.equal(await h1(page), 'Our work');
    await page.goBack(); await page.waitForSelector('main h1'); await page.waitForTimeout(250);
    assert.match(await h1(page), /We build your website/);
  });
  await withPage('E03-mobile', async (page) => {
    await open(page, '/home');
    const toggle = page.locator('.menu-toggle'); await toggle.click();
    assert.equal(await toggle.getAttribute('aria-expanded'), 'true');
    assert.ok(await page.locator('#mobile-menu').isVisible());
    assert.equal(await page.evaluate(() => document.activeElement?.tagName + '|' + document.activeElement?.getAttribute('href')), 'A|/how-we-work');
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'no horizontal overflow with menu open');
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('#mobile-menu').isVisible(), false);
    assert.equal(await toggle.getAttribute('aria-expanded'), 'false');
    assert.ok(await page.evaluate(() => document.activeElement?.classList.contains('menu-toggle')), 'focus returns to toggle');
    await toggle.click(); await page.locator('#mobile-menu a[href="/packages"]').click();
    await waitUrl(page, '/packages'); assert.match(await h1(page), /Website packages/);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'no overflow on packages');
  }, { viewport: { width: 390, height: 844 } });
});

await step('E04', 'Proof/work link → portfolio anchor, safe preview and external guard', async () => {
  await withPage('E04', async (page, context) => {
    await open(page, '/home');
    await page.locator('.home-work a[href="/work#tiny-homes-sa"]').first().click();
    await page.waitForURL((u) => u.pathname === '/work' && u.hash === '#tiny-homes-sa'); await page.waitForTimeout(350);
    const top = await page.evaluate(() => Math.round(document.getElementById('tiny-homes-sa').getBoundingClientRect().top));
    assert.ok(top >= 0 && top < 320, `anchored project top ${top}`);
    assert.match(await page.locator('#tiny-homes-sa h2').innerText(), /Tiny Homes SA/);
    await page.locator('#tiny-homes-sa a[href^="https://tinyhomesa.com"]').click();
    await page.waitForSelector('#px-demo-modal:not([hidden])');
    assert.equal(await page.locator('#px-demo-modal-title').innerText(), 'Leaving the demo');
    assert.match(await page.locator('#px-demo-modal-dest').innerText(), /tinyhomesa\.com/);
    assert.equal(context.pages().length, 1, 'no automatic external tab');
    await page.locator('#px-demo-modal .px-demo-btn', { hasText: 'Cancel' }).click();
    assert.ok(await page.locator('#px-demo-modal').isHidden());
    await open(page, '/experience', 'load');
    await page.waitForFunction(() => document.body.getAttribute('data-gl-ready') === 'true', { timeout: 30000 }).catch(() => {});
    assert.ok(await page.locator('a[href="/work#tiny-homes-sa"]').count() >= 1, 'immersive proof anchor exists');
  });
});

await step('E05', 'Plans × monthly/yearly, currency, query restore and URL history', async () => {
  await withPage('E05', async (page) => {
    await open(page, '/packages');
    assert.equal(await page.locator('.plan-card').count(), 4);
    const prices = async () => (await page.locator('.plans-grid .plan-price strong').allInnerTexts()).join('|');
    assert.equal(await prices(), 'R499|R999|R1,499|R4,999');
    await page.locator('[data-packages-billing="yearly"]').click(); await page.waitForTimeout(250);
    assert.equal(await prices(), 'R5,489|R10,989|R16,489|R54,989');
    assert.ok((await page.locator('.plan-card .btn').first().getAttribute('href')).includes('billing=yearly'));
    await page.locator('[data-packages-currency="USD"]').click(); await page.waitForTimeout(250);
    assert.equal(await prices(), '$548.90|$1,098.90|$1,648.90|$5,498.90');
    await page.locator('[data-packages-billing="monthly"]').click(); await page.waitForTimeout(250);
    assert.equal(await prices(), '$49.90|$99.90|$149.90|$499.90');
    await open(page, '/sign-up?package=growth&billing=yearly&currency=USD');
    assert.match(await page.locator('#signup-summary').innerText(), /Growth/);
    assert.match(await page.locator('#signup-summary').innerText(), /\$1,648\.90/);
    await page.locator('input[name=package][value="full-house"]').check(); await page.waitForTimeout(150);
    assert.match(page.url(), /package=full-house/); assert.match(page.url(), /billing=yearly/);
    await page.locator('input[name=billing][value="monthly"]').check(); await page.waitForTimeout(150);
    assert.match(page.url(), /billing=monthly/);
    assert.match(await page.locator('#signup-summary').innerText(), /\$499\.90/);
    await page.goBack(); await page.waitForSelector('#signup-summary'); await page.waitForTimeout(300);
    assert.match(page.url(), /package=full-house/); assert.match(page.url(), /billing=yearly/);
    assert.equal(await page.locator('input[name=package]:checked').inputValue(), 'full-house');
    assert.equal(await page.locator('input[name=billing]:checked').inputValue(), 'yearly');
    assert.match(await page.locator('#signup-summary').innerText(), /\$5,498\.90/);
    await page.goBack(); await page.waitForTimeout(300);
    assert.equal(await page.locator('input[name=package]:checked').inputValue(), 'growth');
    await open(page, '/sign-up?package=bogus&billing=weekly');
    assert.match(page.url(), /package=minimum/); assert.match(page.url(), /billing=monthly/);
    assert.ok(await page.locator('#signup-fallback-note').isVisible());
  });
});

await step('E06', 'Checkout validation: required fields, email/phone, agreement; no submission', async () => {
  await withPage('E06', async (page) => {
    await open(page, '/sign-up?package=minimum&billing=monthly');
    await page.locator('#signup-submit').click(); await page.waitForTimeout(200);
    const err = await page.locator('#signup-error-summary').innerText();
    for (const s of ['business name', 'full name', 'cell or WhatsApp', 'email', 'agree']) assert.ok(err.toLowerCase().includes(s.toLowerCase()), `error mentions ${s}`);
    assert.equal(await page.locator('#checkout-dialog').getAttribute('open'), null, 'checkout did not open');
    await fillSignup(page, { cell: '123', email: 'not-an-email', agree: false });
    await page.locator('#signup-submit').click(); await page.waitForTimeout(200);
    const err2 = await page.locator('#signup-error-summary').innerText();
    assert.ok(/7 to 15 digits/.test(err2) && /valid email/.test(err2) && /agree/.test(err2));
    assert.equal(await page.locator('#checkout-dialog').getAttribute('open'), null);
  });
});

await step('E07', 'Mock checkout: failure, cancel, success, synthetic receipt and retry', async () => {
  await withPage('E07', async (page) => {
    await open(page, '/sign-up?package=standard&billing=yearly&currency=ZAR');
    await fillSignup(page); await openCheckout(page);
    assert.match(await page.locator('#checkout-body').innerText(), /Demo payment — no charge/i);
    assert.equal(await page.locator('#checkout-dialog input[type=password], #checkout-dialog input[name*=card]').count(), 0, 'no card fields');
    await runCheckoutOutcome(page, 'failure');
    const failText = await page.locator('#payment-result').innerText(); assert.match(failText, /Payment failed/); assert.match(failText, /No money moved/);
    assert.equal(await page.locator('#demo-receipt').count(), 0);
    await runCheckoutOutcome(page, 'cancel');
    assert.match(await page.locator('#payment-result').innerText(), /Cancelled/);
    await runCheckoutOutcome(page, 'success');
    assert.ok(await page.locator('#demo-receipt').isVisible());
    const receipt = await page.locator('#demo-receipt').innerText();
    assert.match(receipt, /DEMO PAYMENT COMPLETE — NO CHARGE/);
    assert.match(await page.locator('#receipt-reference').innerText(), /^DEMO-PAY-\d{4}-\d{4}$/);
    assert.match(receipt, /R10,989/);
    assert.ok((await page.locator('#continue-onboarding').getAttribute('href')).includes('/get-started?package=standard&billing=yearly'));
  });
});

await step('E08', 'Onboarding: selected plan, optional fields, skip, local file preview, failure retry and success', async () => {
  await withPage('E08', async (page) => {
    await open(page, '/get-started?package=growth&billing=yearly&currency=ZAR');
    assert.equal(await page.locator('input[name=package]:checked').inputValue(), 'growth');
    assert.equal(await page.locator('input[name=billing]:checked').inputValue(), 'yearly');
    assert.ok(await page.locator('#ob-about').isVisible(), 'required about field is not optional');
    await page.fill('#ob-business', 'Demo Plumbing Co.'); await page.fill('#ob-contact', 'Alex Example'); await page.fill('#ob-cell', '+27 00 000 0000'); await page.fill('#ob-email', 'alex@example.test'); await page.fill('#ob-about', 'We repair and install plumbing systems for homes and small businesses.');
    await page.check('input[name=agree]');
    // local-only image preview
    const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAusB9Wl2nYkAAAAASUVORK5CYII=', 'base64');
    await page.locator('#ob-photo1').setInputFiles({ name: 'demo-photo.png', mimeType: 'image/png', buffer: png });
    await page.waitForSelector('#photo1-preview img');
    assert.match(await page.locator('#photo1-preview').innerText(), /local preview only/);
    await page.locator('#skip-optional').click(); await page.waitForTimeout(250);
    assert.ok(await page.locator('[data-optional]').isHidden());
    assert.ok(await page.locator('#ob-about').isVisible());
    await page.locator('input[name=onboardingOutcome][value=failure]').check();
    await page.locator('#onboarding-submit').click(); await page.waitForTimeout(350);
    assert.match(await page.locator('#onboarding-errors').innerText(), /Demo save failed/);
    await page.locator('input[name=onboardingOutcome][value=success]').check();
    await page.locator('#onboarding-submit').click(); await page.waitForSelector('#onboarding-success', { timeout: 5000 });
    const success = await page.locator('#onboarding-success').innerText();
    assert.match(success, /No details were sent to Position Xero/);
    assert.match(await page.locator('#onboarding-reference').innerText(), /^DEMO-ONB-/);
    assert.match(success, /Growth/);
  });
});

await step('E09', 'Immersive revenue calculator: defaults, bounds, intermediate and no NaN', async () => {
  await withPage('E09', async (page) => {
    await open(page, '/experience', 'load');
    await page.waitForFunction(() => document.body.getAttribute('data-gl-ready') === 'true', { timeout: 30000 }).catch(() => {});
    const max = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
    await page.evaluate((y) => window.scrollTo(0, y), Math.round(max * 0.42)); await page.waitForTimeout(800);
    assert.ok(await page.evaluate(() => parseFloat(getComputedStyle(document.querySelector('.calc')).opacity) > 0.9), 'calc visible at 42%');
    const read = () => page.evaluate(() => ({ annual: document.getElementById('calc-annual').textContent, monthly: document.getElementById('calc-monthly').textContent, customers: document.getElementById('calc-customers').textContent }));
    const set = (w, l, c) => page.evaluate(([w, l, c]) => { const one = (id, v) => { const el = document.getElementById(id); const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set; setter.call(el, String(v)); el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); }; one('calc-worth', w); one('calc-leads', l); one('calc-close', c); }, [w, l, c]);
    assert.deepEqual(await read(), { annual: 'R135,000', monthly: 'R11,250', customers: '4.5' });
    await set(250, 5, 1); await page.waitForTimeout(120); assert.deepEqual(await read(), { annual: 'R150', monthly: 'R13', customers: '0.1' });
    await set(20000, 100, 50); await page.waitForTimeout(120); assert.deepEqual(await read(), { annual: 'R12,000,000', monthly: 'R1,000,000', customers: '50' });
    await set(4250, 47, 23); await page.waitForTimeout(120); assert.deepEqual(await read(), { annual: 'R551,310', monthly: 'R45,943', customers: '11' });
    const vals = await read(); assert.ok(!Object.values(vals).some((v) => /NaN|Infinity/.test(v)));
  });
});

await step('E10', 'Website cost calculator: groups, eligible vs quote, share URL, copy controls', async () => {
  await withPage('E10', async (page, context) => {
    await open(page, '/website-cost-calculator-south-africa');
    let out = await page.locator('#cost-output-inner').innerText();
    assert.match(out, /R7,490 to R11,812/); assert.match(out, /R4,490 to R8,812/);
    await page.locator('input[name=who][value=package]').check(); await page.waitForTimeout(120);
    out = await page.locator('#cost-output-inner').innerText();
    assert.match(out, /R11,099 to R12,185/); assert.match(out, /Standard covers your selection/);
    await page.locator('input[name=mail][value="3"]').check(); await page.locator('#cost-upkeep').fill('2'); await page.locator('#cost-upkeep').blur(); await page.waitForTimeout(120);
    assert.match(await page.locator('#cost-output-inner').innerText(), /Growth covers your selection/);
    await page.locator('input[name=shop]').check(); await page.waitForTimeout(120);
    out = await page.locator('#cost-output-inner').innerText(); assert.match(out, /Custom quote needed/); assert.match(out, /online shop/);
    assert.match(page.url(), /shop=1/); assert.match(page.url(), /who=package/);
    await page.locator('input[name=pages][value="10"]').check(); await page.locator('#cost-build').fill('20'); await page.locator('#cost-build').blur(); await page.locator('#cost-rate').fill('600'); await page.locator('#cost-rate').blur(); await page.waitForTimeout(150);
    const share = page.url();
    assert.ok(!/email|name=|phone/.test(share), 'no personal data in share URL');
    await page.locator('#copy-cost-link').click(); await page.waitForTimeout(150);
    assert.match(await page.locator('#cost-copy-status').innerText(), /copied/i);
    const p2 = await context.newPage();
    const audit = attachAudit(p2, 'E10-share');
    await p2.goto(share, { waitUntil: 'domcontentloaded' }); await p2.waitForSelector('#cost-output-inner');
    assert.equal(await p2.locator('input[name=pages]:checked').inputValue(), '10');
    assert.equal(await p2.locator('#cost-build').inputValue(), '20');
    assert.equal(await p2.locator('#cost-rate').inputValue(), '600');
    assert.match(await p2.locator('#cost-output-inner').innerText(), /Custom quote needed/);
    await p2.close();
    assert.deepEqual([...audit.errors, ...audit.console, ...audit.failed, ...audit.external, ...audit.nonGet], []);
  }, { permissions: ['clipboard-read', 'clipboard-write'] });
});

let contactReference = null;
await step('E11', 'Contact and career applications: validation, failure retry, success, no upload', async () => {
  await withPage('E11-contact', async (page) => {
    await open(page, '/contact');
    await page.locator('#clear-contact').click();
    await page.locator('#contact-submit').click(); await page.waitForTimeout(200);
    const err = await page.locator('#contact-error-list').innerText();
    assert.ok(/first name/i.test(err) && /email/i.test(err) && /business name/i.test(err) && /service/i.test(err));
    await page.locator('#fill-contact-demo').click();
    await page.locator('input[name=contactOutcome][value=failure]').check();
    await page.locator('#contact-submit').click(); await page.waitForTimeout(300);
    assert.match(await page.locator('#contact-errors').innerText(), /Demo submission failed/);
    await page.locator('input[name=contactOutcome][value=success]').check();
    await page.locator('#contact-submit').click(); await page.waitForSelector('#contact-success-card', { timeout: 5000 });
    const text = await page.locator('#contact-success-card').innerText();
    assert.match(text, /No message was sent/); assert.match(text, /DEMO-MSG-/);
    contactReference = await page.locator('#contact-reference').innerText();
    assert.match(contactReference, /^DEMO-MSG-/);
  });
  await withPage('E11-career', async (page) => {
    await open(page, '/careers');
    assert.equal(await page.locator('.role-card').count(), 3);
    await page.locator('.role-card a[href="/careers/full-stack-developer"]').first().click();
    await waitUrl(page, '/careers/full-stack-developer');
    assert.match(await h1(page), /Full Stack Developer/);
    await page.locator('#career-submit').click(); await page.waitForTimeout(200);
    assert.match(await page.locator('#career-error-list').innerText(), /demo application/i);
    await page.check('input[name=consent]');
    await page.locator('#cr-resume').setInputFiles({ name: 'demo-cv.pdf', mimeType: 'application/pdf', buffer: Buffer.from('%PDF-1.4\n%demo cv placeholder\n') });
    assert.match(await page.locator('#resume-preview').innerText(), /not uploaded/);
    await page.locator('input[name=careerOutcome][value=failure]').check();
    await page.locator('#career-submit').click(); await page.waitForTimeout(300);
    assert.match(await page.locator('#career-errors').innerText(), /Demo submission failed/);
    await page.locator('input[name=careerOutcome][value=success]').check();
    await page.locator('#career-submit').click(); await page.waitForSelector('#career-success-card', { timeout: 5000 });
    assert.match(await page.locator('#career-success-card').innerText(), /No application was sent and no file was uploaded/);
    assert.match(await page.locator('#career-reference').innerText(), /^DEMO-APP-/);
  });
});

await step('E12', 'Blog, services and FAQ: distinct content, URLs, accordions and related links', async () => {
  await withPage('E12', async (page) => {
    await open(page, '/blog/');
    assert.ok(await page.locator('.article-card').count() >= 24, 'blog cards cover guides + articles');
    const links = await page.locator('.article-card a').evaluateAll((as) => as.map((a) => a.getAttribute('href')));
    assert.equal(new Set(links).size, links.length, 'no duplicate cards');
    await page.locator('.article-card a[href="/blog/what-is-ai-seo"]').click();
    await page.waitForURL((u) => u.pathname === '/blog/what-is-ai-seo'); assert.match(await h1(page), /What Is AI SEO/);
    const aiText = await page.locator('.article-body').innerText(); assert.ok(aiText.length > 400);
    await open(page, '/blog/pay-monthly-website-south-africa');
    const otherTitle = await h1(page); assert.match(otherTitle, /Pay Monthly Websites/);
    const otherText = await page.locator('.article-body').innerText(); assert.notEqual(otherText, aiText); assert.ok(otherText.length > 400);
    for (const p of ['/services', '/seo', '/web-design-pretoria', '/seo-johannesburg']) {
      await open(page, p); assert.notEqual(await h1(page), 'That page isn’t in this demo.');
    }
    await open(page, '/seo'); assert.equal(await page.locator('.plan-card').count(), 3);
    await open(page, '/faq');
    assert.equal(await page.locator('.faq-group').count(), 4);
    const first = page.locator('.faq-group .acc-item').first();
    assert.equal(await first.getAttribute('open'), null);
    await first.locator('summary').focus(); await page.keyboard.press('Enter'); await page.waitForTimeout(120);
    assert.notEqual(await first.getAttribute('open'), null, 'FAQ opens with keyboard');
  });
});

await step('E13', 'Legal summaries preserve sign-up draft on return', async () => {
  await withPage('E13', async (page) => {
    await open(page, '/sign-up?package=standard&billing=monthly&currency=ZAR');
    await fillSignup(page, { business: 'Draft Keepers (Pty) Ltd', name: 'Draft Tester', cell: '+27 00 111 2222', email: 'draft@example.test', agree: true });
    await page.locator('a[data-legal-link="terms"]').click();
    await page.waitForURL((u) => u.pathname === '/terms'); assert.equal(await h1(page), 'Terms of Service');
    assert.match(await page.locator('.legal-body').innerText(), /not a contract|not a binding|local demonstration/i);
    const back = page.locator('.back-to-signup').first();
    assert.ok((await back.getAttribute('href')).startsWith('/sign-up?package=standard&billing=monthly'));
    await back.click();
    await page.waitForURL((u) => u.pathname === '/sign-up'); await page.waitForSelector('#su-business');
    assert.equal(await page.inputValue('#su-business'), 'Draft Keepers (Pty) Ltd');
    assert.equal(await page.inputValue('#su-name'), 'Draft Tester');
    assert.equal(await page.inputValue('#su-email'), 'draft@example.test');
    assert.equal(await page.locator('input[name=agree]').isChecked(), true);
    for (const p of ['/terms', '/privacy', '/subscription-agreement']) {
      await open(page, p); assert.ok(await page.locator('.legal-body').count(), p);
    }
  });
});

await step('E14', 'External CTA guard: WhatsApp preview, tel/mailto and project domain never auto-open', async () => {
  await withPage('E14', async (page, context) => {
    await open(page, '/home');
    await page.locator('.site-header a[data-external]').first().click();
    await page.waitForSelector('#px-demo-modal:not([hidden])');
    assert.equal(await page.locator('#px-demo-modal-title').innerText(), 'WhatsApp message preview');
    assert.match(await page.locator('#px-demo-modal-preview').innerText(), /SYNTHETIC MESSAGE · NOT SENT/);
    assert.equal(context.pages().length, 1, 'WhatsApp did not open a tab');
    await page.locator('#px-demo-modal button').click();
    assert.ok(await page.locator('#px-demo-modal').isHidden());
    await open(page, '/contact');
    await page.locator('.channel-list a[href^="tel:"]').click();
    assert.equal(await page.locator('#px-demo-modal-title').innerText(), 'No call will be placed');
    await page.locator('#px-demo-modal button').click();
    await page.locator('.channel-list a[href^="mailto:"]').click();
    assert.equal(await page.locator('#px-demo-modal-title').innerText(), 'Email is disabled in this demo');
    await page.locator('#px-demo-modal button').click();
    await open(page, '/work');
    await page.locator('#vital-socks a[href^="https://vitalsocks.co.za"]').click();
    await page.waitForSelector('#px-demo-modal:not([hidden])');
    assert.equal(await page.locator('#px-demo-modal-title').innerText(), 'Leaving the demo');
    assert.match(await page.locator('#px-demo-modal-dest').innerText(), /vitalsocks\.co\.za/);
    assert.equal(context.pages().length, 1);
    await page.locator('#px-demo-modal .px-demo-btn', { hasText: 'Cancel' }).click();
    await open(page, '/experience', 'load');
    await page.waitForFunction(() => document.body.getAttribute('data-gl-ready') === 'true', { timeout: 30000 }).catch(() => {});
    const before = context.pages().length;
    await page.locator('a.btn-contact').first().click();
    await page.waitForSelector('#px-demo-modal:not([hidden])');
    assert.equal(await page.locator('#px-demo-modal-title').innerText(), 'WhatsApp message preview');
    assert.equal(context.pages().length, before, 'immersive WhatsApp is guarded');
    await page.locator('#px-demo-modal button').click();
  });
});

const INVENTORY = JSON.parse(await fs.readFile('docs/reverse-engineering/phase-2-route-inventory.json', 'utf8'));
const CORE_PATHS = INVENTORY.routes.map((r) => r.path);
const ALL_PATHS = [...new Set([...CORE_PATHS, '/services', '/home'])].sort();

await step('E15', 'Every in-scope route renders on direct URL and reload; browser history works', async () => {
  await withPage('E15', async (page) => {
    const failures = [];
    for (const p of ALL_PATHS) {
      if (p === '/sign-up') {
        await open(page, '/sign-up?package=minimum&billing=monthly&currency=ZAR');
      } else if (p === '/experience' || p === '/') {
        await open(page, p, 'load');
      } else {
        await open(page, p);
      }
      const info = await page.evaluate(() => ({ h1: document.querySelector('h1')?.innerText?.trim() || '', title: document.title, robots: document.querySelector('meta[name=robots]')?.content || '', main: !!document.querySelector('#main') }));
      if (!info.main || !info.h1 || info.h1.startsWith('That page isn’t')) failures.push(`${p}: ${info.h1 || 'no h1'}`);
      if (!/noindex/.test(info.robots)) failures.push(`${p}: missing noindex`);
    }
    assert.deepEqual(failures, [], `route failures: ${failures.join('; ')}`);
    await open(page, '/work'); await page.reload({ waitUntil: 'domcontentloaded' }); await page.waitForSelector('main h1'); assert.equal(await h1(page), 'Our work');
    await open(page, '/home'); await page.locator('.desktop-nav a[href="/work"]').click(); await waitUrl(page, '/work');
    await page.locator('.desktop-nav a[href="/about"]').click(); await waitUrl(page, '/about');
    await page.goBack(); await page.waitForSelector('main h1'); assert.equal(await h1(page), 'Our work');
    await page.goForward(); await page.waitForSelector('main h1'); assert.match(await h1(page), /About Position Xero/);
  });
});

await step('E16', 'Route manifest audit: no broken internal links, placeholders or empty pages; useful 404', async () => {
  await withPage('E16', async (page) => {
    const allowed = new Set([...ALL_PATHS, '/blog/', '/services', '/home']);
    const scanPaths = ['/', '/experience', '/home', '/packages', '/work', '/about', '/contact', '/how-we-work', '/faq', '/blog/', '/cognexa', '/services', '/seo', '/careers'];
    const badLinks = new Set();
    for (const p of scanPaths) {
      await open(page, p, p === '/experience' || p === '/' ? 'load' : 'domcontentloaded');
      if (p === '/experience' || p === '/') await page.waitForTimeout(600);
      const hrefs = await page.locator('a[href]').evaluateAll((as) => as.map((a) => ({ href: a.getAttribute('href'), text: (a.innerText || a.getAttribute('aria-label') || '').trim() })));
      for (const { href, text } of hrefs) {
        if (href == null || href === '' || href === '#' || href.startsWith('javascript:')) { badLinks.add(`${p}: placeholder/invalid href "${href}" (${text})`); continue; }
        if (/^(https?:|mailto:|tel:)/i.test(href)) continue;
        if (href.startsWith('#')) continue;
        const u = new URL(href, BASE + p);
        let pathname = u.pathname.replace(/\/+$/, '') === '/blog' ? '/blog/' : u.pathname.replace(/\/+$/, '') || '/';
        if (!allowed.has(pathname)) badLinks.add(`${p}: unknown internal link ${href}`);
      }
    }
    assert.deepEqual([...badLinks], [], [...badLinks].join('\n'));
    await open(page, '/a-route-that-does-not-exist');
    assert.match(await h1(page), /isn’t in this demo/);
    assert.ok(await page.locator('main a[href="/home"]').count() >= 1, '404 offers a route home');
    assert.match(await page.locator('main').innerText(), /no request was sent/i);
  });
});

await step('E17', 'Mobile layouts, keyboard skip link, reduced motion and non-WebGL fallback', async () => {
  await withPage('E17-mobile', async (page) => {
    for (const p of ['/home', '/packages', '/sign-up?package=minimum&billing=monthly', '/get-started', '/blog/', '/work', '/website-cost-calculator-south-africa', '/contact', '/careers']) {
      await open(page, p);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      assert.ok(overflow <= 1, `${p}: horizontal overflow ${overflow}px at 390`);
    }
    await open(page, '/home'); await page.keyboard.press('Tab');
    assert.equal(await page.evaluate(() => document.activeElement?.getAttribute('href')), '#main');
    assert.ok(await page.locator('.skip-link').isVisible());
  }, { viewport: { width: 390, height: 844 } });
  await withPage('E17-small', async (page) => {
    await open(page, '/home'); assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
    await open(page, '/packages'); assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
  }, { viewport: { width: 360, height: 800 } });
  await withPage('E17-reduced', async (page) => {
    await open(page, '/home');
    assert.match(await h1(page), /We build your website/);
    assert.ok(await page.locator('#px-demo-badge').isVisible());
    await open(page, '/', 'load');
    await page.waitForTimeout(2500);
    const state = await page.evaluate(() => ({ no3d: document.body.classList.contains('no-3d'), gl: document.body.getAttribute('data-gl-ready'), doc: document.documentElement.scrollHeight, canvases: document.querySelectorAll('canvas').length, text: document.body.innerText.length }));
    assert.ok(state.no3d || state.gl === 'true', 'fallback announced');
    assert.equal(state.no3d, true, 'reduced-motion uses non-WebGL fallback');
    assert.ok(state.doc < 20000 && state.doc > 5000, `reduced-motion doc height ${state.doc}`);
    assert.ok(state.text > 1000, 'reduced-motion keeps readable content');
    assert.ok(state.canvases <= 3, `no main WebGL canvas in reduced motion (${state.canvases})`);
  }, { reducedMotion: true });
});

await step('E18', 'Safety and noindex: meta + headers + persistent demo badge; no external or mutating requests', async () => {
  await withPage('E18', async (page, context) => {
    for (const p of ['/', '/experience', '/home', '/packages', '/sign-up?package=standard&billing=monthly', '/contact', '/privacy']) {
      await open(page, p, p === '/experience' || p === '/' ? 'load' : 'domcontentloaded');
      assert.equal(await page.locator('meta[name=robots]').getAttribute('content'), 'noindex, nofollow, noarchive', p);
      await page.waitForSelector('#px-demo-badge', { timeout: 5000 });
      assert.match(await page.locator('#px-demo-badge').innerText(), /Recruitment demo · no real transactions/);
      assert.ok(await page.locator('#px-demo-badge').isVisible());
    }
    const html = await (await fetch(BASE + '/')).text();
    assert.match(html, /noindex, nofollow, noarchive/);
    const exp = await (await fetch(BASE + '/experience')).text();
    assert.match(exp, /noindex, nofollow, noarchive/);
    assert.match(exp, /px-demo-badge|demo-guards\.js/);
  });
});

await step('E19', 'Regression/performance: original immersive remains WebGL, 5 canvases, measured FPS, no canvas leak', async () => {
  await withPage('E19', async (page) => {
    await open(page, '/experience', 'load');
    await page.waitForFunction(() => document.body.getAttribute('data-gl-ready') === 'true', { timeout: 30000 }).catch(() => {});
    await page.waitForTimeout(1200);
    const base = await page.evaluate(() => ({ canvases: document.querySelectorAll('canvas').length, no3d: document.body.classList.contains('no-3d'), glCanvas: (() => { const c = document.querySelector('#gl-canvas canvas'); return c ? [c.width, c.height] : null; })() }));
    assert.equal(base.no3d, false, 'immersive is not in fallback mode on supported desktop');
    assert.equal(base.canvases, 5);
    assert.deepEqual(base.glCanvas, [1440, 900]);
    const perf = await page.evaluate(async () => {
      const max = document.documentElement.scrollHeight - innerHeight; const ts = []; const start = performance.now();
      await new Promise((resolve) => { const tick = (t) => { ts.push(t); const e = t - start; window.scrollTo(0, Math.round(max * Math.min(e / 3000, 1))); if (e < 3000) requestAnimationFrame(tick); else resolve(); }; requestAnimationFrame(tick); });
      const d = ts.slice(1).map((t, i) => t - ts[i]); const sum = d.reduce((a, b) => a + b, 0);
      return { frames: ts.length, avgFps: Math.round((1000 * d.length / sum) * 10) / 10, maxFrameMs: Math.round(Math.max(...d) * 10) / 10, avgFrameMs: Math.round((sum / d.length) * 100) / 100, endY: Math.round(scrollY), max };
    });
    assert.ok(perf.endY >= perf.max - 4, 'scroll reached end during performance probe');
    assert.ok(perf.avgFps >= 30, `expected at least 30fps in this environment, got ${perf.avgFps}`);
    // Leave immersive and ensure no WebGL canvas leaks into the standard SPA.
    await open(page, '/home'); await page.locator('.desktop-nav a[href="/work"]').click(); await waitUrl(page, '/work');
    assert.equal(await page.locator('canvas').count(), 0, 'no canvases on standard app');
    await page.locator('.brand').first().click(); await waitUrl(page, '/home');
    assert.equal(await page.locator('canvas').count(), 0);
    await page.locator('.site-header a[href="/experience"]').first().click();
    await page.waitForURL((u) => u.pathname === '/experience', { timeout: 20000 });
    await page.waitForFunction(() => document.body.getAttribute('data-gl-ready') === 'true', { timeout: 30000 }).catch(() => {});
    assert.equal(await page.locator('canvas').count(), 5, 're-entering immersive yields exactly 5 canvases');
    await page.evaluate(() => { window.__e19Perf = null; });
    results.push({ id: 'E19-metrics', name: 'Immersive 3s scroll performance', status: 'info', metrics: perf, environment: 'Chrome headless Playwright, Apple M4 Pro, 1440x900 DPR1' });
  });
});

// ---------------------------------------------------------------------------
await browser.close();
server?.kill();
const passed = results.filter((r) => r.status === 'passed').length;
const failed = results.filter((r) => r.status === 'failed').length;
const report = { schemaVersion: 1, startedAt, finishedAt: new Date().toISOString(), base: BASE, browser: 'Google Chrome via playwright-core, headless', passed, failed, results };
await fs.mkdir('docs', { recursive: true });
await fs.writeFile('docs/phase-2-test-results.json', JSON.stringify(report, null, 2));
console.log(`\nE2E summary: ${passed} passed, ${failed} failed`);
if (failed) { console.log(results.filter((r) => r.status === 'failed').map((r) => `${r.id}: ${r.error?.split('\n')[0]}`).join('\n')); process.exit(1); }
