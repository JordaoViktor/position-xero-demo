import { chromium } from 'playwright-core';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import fs from 'node:fs/promises';
import path from 'node:path';

const PORT = Number(process.env.E2E_PORT || 4188);
const BASE = `http://127.0.0.1:${PORT}`;
const CHROME = process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const results = [];
const startedAt = new Date().toISOString();
let server;
let browser;

const CHAPTER_ORDER = ['intro', 'proof', 'discovery', 'calculator', 'method', 'services', 'outro'];
const EXPERIENCE_HEADINGS = [
  [0, 'intro', 'Websites that get found.'],
  [0.24, 'proof', 'Selected work, clearly fictional.'],
  [0.39, 'discovery', 'Be the answer, not just a result.'],
  [0.51, 'calculator', 'Estimate the shape of an opportunity.'],
  [0.65, 'method', 'Discover. Build. Review. Launch.'],
  [0.82, 'services', 'Three ways to get found.'],
  [0.96, 'outro', 'Start with a conversation — in demo mode.'],
];
const FICTIONAL_PROJECTS = ['Atlas Detailing', 'Harbor Modular', 'Orbit Commerce', 'Northline Works', 'Signal Automation'];
const HOME_FEATURED_PROJECTS = ['Atlas Detailing', 'Harbor Modular', 'Orbit Commerce', 'Signal Automation'];
const RETIRED_NAMES = ['Tiny Homes', 'Vital Socks', 'Cognexa', 'The Vault', 'Otaku', 'Austek', 'Cajee', 'Peak Leads', 'D&D'];
const EXPECTED_ALIASES = {
  'the-vault-sa': 'atlas-detailing',
  'vital-socks': 'orbit-commerce',
  'otaku-tcg': 'orbit-commerce',
  'cognexa': 'signal-automation',
  'tiny-homes-sa': 'harbor-homes',
  'dynamic-auctioneers': 'harbor-homes',
  'austek-engineering': 'northline-works',
  'cajee-botes': 'northline-works',
  'peak-leads': 'signal-automation',
  'otaku-kulture': 'orbit-commerce',
  'dnd-luxury': 'northline-works',
};

function norm(value) {
  return String(value ?? '').replace(/[\s\u00a0\u202f]+/g, ' ').trim();
}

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
    ...(opts.deviceScaleFactor ? { deviceScaleFactor: opts.deviceScaleFactor } : {}),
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
  await page.waitForSelector('#main, #chapters', { timeout: 15000 });
  return resp;
}
async function waitExperience(page) {
  await page.waitForFunction(() => document.documentElement.dataset.experienceReady === 'true', { timeout: 30000 });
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
async function readExperienceCalc(page) {
  const raw = await page.evaluate(() => ({
    enquiries: document.getElementById('exp-calc-enquiries')?.textContent ?? '',
    monthly: document.getElementById('exp-calc-monthly')?.textContent ?? '',
    annual: document.getElementById('exp-calc-annual')?.textContent ?? '',
  }));
  return { enquiries: norm(raw.enquiries), monthly: norm(raw.monthly), annual: norm(raw.annual) };
}
async function externalAnchors(page) {
  return page.locator('a[href]').evaluateAll((anchors) => anchors.map((a) => {
    const raw = a.getAttribute('href') || '';
    let external = false;
    try {
      const u = new URL(a.href, location.href);
      if (u.protocol === 'mailto:' || u.protocol === 'tel:') external = true;
      else if ((u.protocol === 'http:' || u.protocol === 'https:') && u.origin !== location.origin) external = true;
    } catch {}
    return { raw, external, text: (a.innerText || a.getAttribute('aria-label') || '').trim() };
  }).filter((a) => a.external));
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
    await open(page, '/', 'load');
    await waitExperience(page);
    assert.match(await page.title(), /Immersive demo/);
    assert.equal(await page.evaluate(() => document.querySelectorAll('canvas').length), 1);
    assert.equal(await page.evaluate(() => document.querySelectorAll('#gl-canvas[data-px-webgl]').length), 1);
    assert.equal(await page.evaluate(() => document.documentElement.dataset.experienceReady), 'true');
    assert.equal(await page.evaluate(() => document.body.getAttribute('data-experience-ready')), 'true');
    assert.deepEqual(await page.evaluate(() => window.__PX_DEMO__.getState().chapters), CHAPTER_ORDER);
    assert.equal(await page.locator('.exp-chapter[data-chapter]').count(), 7);
    await page.locator('.exp-site-nav a[href="/packages"]').first().click();
    await page.waitForURL((u) => u.pathname === '/packages', { timeout: 20000 });
    await page.waitForSelector('main h1'); assert.match(await h1(page), /Website packages/);
    await page.locator('.site-header .brand').click();
    await waitUrl(page, '/home'); await page.waitForSelector('.home-hero');
    assert.match(await h1(page), /We build your website/);
    await page.waitForTimeout(200);
    await page.evaluate(() => window.scrollTo(0, 700)); await page.waitForTimeout(150);
    const saved = await page.evaluate(() => Math.round(window.scrollY));
    assert.ok(saved >= 600, 'home scrolled before leaving');
    await page.locator('.site-header a[href="/experience"]').first().click();
    await page.waitForURL((u) => u.pathname === '/experience', { timeout: 20000 });
    await waitExperience(page);
    assert.equal(await page.evaluate(() => document.querySelectorAll('canvas').length), 1);
    await page.goBack({ waitUntil: 'load' });
    await page.waitForSelector('main h1'); await page.waitForTimeout(500);
    assert.equal(new URL(page.url()).pathname, '/home');
    const restored = await page.evaluate(() => Math.round(window.scrollY));
    assert.ok(Math.abs(restored - saved) <= 100, `scroll restoration: expected ~${saved}, got ${restored}`);
    await page.locator('.site-header a[href="/experience"]').first().click();
    await page.waitForURL((u) => u.pathname === '/experience', { timeout: 20000 });
    await page.locator('.exp-brand').click();
    await page.waitForURL((u) => u.pathname === '/', { timeout: 20000 });
    await page.waitForFunction(() => document.title.includes('Immersive demo'), { timeout: 20000 });
    await waitExperience(page);
    assert.match(await page.title(), /Immersive demo/);
    assert.equal(await page.evaluate(() => document.querySelectorAll('canvas').length), 1);
    assert.equal(await page.evaluate(() => document.documentElement.dataset.experienceReady), 'true');
  });
});

await step('E02', 'Immersive chapter narrative: deterministic still mode, headings, nav, backwards and end scroll', async () => {
  await withPage('E02', async (page) => {
    await open(page, '/experience?still=1', 'load');
    await waitExperience(page);
    assert.match(await page.title(), /Immersive demo/);
    assert.equal(await page.evaluate(() => document.querySelectorAll('canvas').length), 1);
    assert.equal(await page.evaluate(() => window.__PX_DEMO__.getState().mode), 'still');
    assert.equal(await page.evaluate(() => window.__PX_DEMO__.getState().still), true);
    for (const [progress, id, heading] of EXPERIENCE_HEADINGS) {
      await page.evaluate((p) => window.__PX_DEMO__.setProgress(p), progress);
      await page.waitForTimeout(500);
      const snap = await page.evaluate(() => {
        const state = window.__PX_DEMO__.getState();
        const sections = [...document.querySelectorAll('.exp-chapter[data-chapter]')].map((el) => {
          const style = getComputedStyle(el);
          return {
            chapter: el.dataset.chapter,
            active: el.dataset.active,
            visible: style.visibility === 'visible' && parseFloat(style.opacity) > 0.05,
            text: el.innerText || '',
          };
        });
        return {
          state,
          htmlChapter: document.documentElement.dataset.chapter,
          sections,
          current: [...document.querySelectorAll('[data-chapter-link][aria-current="true"]')].map((a) => a.dataset.chapterLink),
          activeSectionCount: document.querySelectorAll('.exp-chapter[data-active="true"]').length,
          canvases: document.querySelectorAll('canvas').length,
        };
      });
      assert.equal(snap.state.chapter, id, `chapter at ${progress}`);
      assert.ok(Math.abs(snap.state.progress - progress) < 0.0005, `progress at ${progress}: ${snap.state.progress}`);
      assert.equal(snap.htmlChapter, id, `html data-chapter at ${progress}`);
      assert.equal(snap.activeSectionCount, 1, `one active section at ${progress}`);
      assert.deepEqual(snap.current, [id], `aria-current nav at ${progress}`);
      const active = snap.sections.find((s) => s.chapter === id);
      assert.ok(active && active.active === 'true' && active.visible, `${id} section active and visible at ${progress}`);
      assert.ok(active.text.includes(heading), `${id} heading at ${progress}: got "${active.text.slice(0, 80)}"`);
      for (const section of snap.sections) {
        if (section.chapter === id) continue;
        assert.equal(section.active, 'false', `${section.chapter} inactive at ${progress}`);
        assert.equal(section.visible, false, `${section.chapter} hidden at ${progress}`);
      }
      assert.equal(snap.canvases, 1, `single canvas at ${progress}`);
      if (id === 'calculator') {
        assert.ok(await page.locator('#exp-calculator').isVisible(), 'calculator visible at calculator chapter');
        assert.equal(await page.locator('#exp-calculator output').count(), 3);
      }
    }
    await page.evaluate(() => window.__PX_DEMO__.setProgress(0.24));
    await page.waitForTimeout(500);
    assert.equal(await page.evaluate(() => window.__PX_DEMO__.getState().chapter), 'proof');
    assert.equal(await page.evaluate(() => document.querySelector('.exp-chapter[data-active="true"]')?.dataset.chapter), 'proof');
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await page.waitForTimeout(700);
    const end = await page.evaluate(() => ({ state: window.__PX_DEMO__.getState(), active: document.querySelector('.exp-chapter[data-active="true"]')?.dataset.chapter, canvases: document.querySelectorAll('canvas').length }));
    assert.equal(end.state.chapter, 'outro');
    assert.equal(end.active, 'outro');
    assert.equal(end.canvases, 1);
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
    await waitUrl(page, '/work'); await page.waitForSelector('main h1'); assert.match(await h1(page), /Our work/i);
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
    await waitUrl(page, '/packages'); await page.waitForSelector('main h1'); assert.match(await h1(page), /Website packages/);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'no overflow on packages');
  }, { viewport: { width: 390, height: 844 } });
});

await step('E04', 'Proof/work link → portfolio anchor, legacy alias anchor and external guard', async () => {
  await withPage('E04', async (page) => {
    await open(page, '/home');
    await page.locator('.home-work a[href="/work#atlas-detailing"]').first().click();
    await page.waitForURL((u) => u.pathname === '/work' && u.hash === '#atlas-detailing'); await page.waitForTimeout(350);
    const top = await page.evaluate(() => Math.round(document.getElementById('atlas-detailing').getBoundingClientRect().top));
    assert.ok(top >= 0 && top < 320, `anchored project top ${top}`);
    assert.match(await page.locator('#atlas-detailing h2').innerText(), /Atlas Detailing/);
    await open(page, '/home');
    await open(page, '/work#tiny-homes-sa'); await page.waitForTimeout(350);
    const legacyTop = await page.evaluate(() => Math.round(document.getElementById('harbor-homes').getBoundingClientRect().top));
    assert.ok(legacyTop >= 0 && legacyTop < 320, `legacy alias anchored card top ${legacyTop}`);
    assert.match(await page.locator('#harbor-homes h2').innerText(), /Harbor Modular/);
    assert.deepEqual(await externalAnchors(page), [], 'no external anchors on /work');
    await open(page, '/experience', 'load');
    await waitExperience(page);
    assert.ok(await page.locator('.exp-chapter[data-chapter="proof"] a[href="/work#atlas-detailing"]').count() >= 1, 'immersive proof anchor exists');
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

await step('E09', 'Immersive enquiry calculator: defaults, bounds, slider sync, query params and no NaN', async () => {
  await withPage('E09', async (page) => {
    const setNumber = (id, value) => page.evaluate(([inputId, v]) => {
      const el = document.getElementById(inputId);
      const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
      setter.call(el, String(v));
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
    }, [id, value]);
    const setRange = (id, value) => page.evaluate(([inputId, v]) => {
      const el = document.getElementById(inputId);
      const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
      setter.call(el, String(v));
      el.dispatchEvent(new Event('input', { bubbles: true }));
    }, [id, value]);
    await open(page, '/experience?progress=0.51&still=1', 'load');
    await waitExperience(page);
    assert.equal(await page.evaluate(() => document.documentElement.dataset.chapter), 'calculator');
    assert.ok(await page.locator('#exp-calc-visitors').isVisible());
    assert.ok(await page.locator('#exp-calc-rate').isVisible());
    assert.ok(await page.locator('#exp-calc-value').isVisible());
    assert.ok(await page.locator('#exp-calc-visitors-range').isVisible());
    assert.equal(await page.inputValue('#exp-calc-visitors'), '1200');
    assert.equal(await page.inputValue('#exp-calc-rate'), '2.5');
    assert.equal(await page.inputValue('#exp-calc-value'), '4500');
    assert.deepEqual(await readExperienceCalc(page), { enquiries: '30', monthly: 'R 135 000', annual: 'R 1 620 000' });
    await setNumber('exp-calc-visitors', 2000);
    await setNumber('exp-calc-rate', 4);
    await setNumber('exp-calc-value', 5000);
    assert.deepEqual(await readExperienceCalc(page), { enquiries: '80', monthly: 'R 400 000', annual: 'R 4 800 000' });
    assert.equal(await page.inputValue('#exp-calc-visitors-range'), '2000');
    await setRange('exp-calc-visitors-range', 3000);
    assert.equal(await page.inputValue('#exp-calc-visitors'), '3000');
    assert.deepEqual(await readExperienceCalc(page), { enquiries: '120', monthly: 'R 600 000', annual: 'R 7 200 000' });
    await setRange('exp-calc-rate-range', 5);
    assert.equal(await page.inputValue('#exp-calc-rate'), '5');
    await setNumber('exp-calc-visitors', 99999999);
    assert.equal(await page.inputValue('#exp-calc-visitors'), '1000000');
    await setNumber('exp-calc-rate', 99);
    assert.equal(await page.inputValue('#exp-calc-rate'), '25');
    await setNumber('exp-calc-value', -5);
    assert.equal(await page.inputValue('#exp-calc-value'), '0');
    const clamped = await readExperienceCalc(page);
    assert.ok(!Object.values(clamped).some((v) => /NaN|Infinity/.test(v)), `no NaN/Infinity: ${JSON.stringify(clamped)}`);
    assert.deepEqual(clamped, { enquiries: '250,000', monthly: 'R 0', annual: 'R 0' });
    await open(page, '/experience?progress=0.51&still=1&exp_visitors=2000&exp_rate=4&exp_value=5000', 'load');
    await waitExperience(page);
    assert.equal(await page.inputValue('#exp-calc-visitors'), '2000');
    assert.equal(await page.inputValue('#exp-calc-rate'), '4');
    assert.equal(await page.inputValue('#exp-calc-value'), '5000');
    assert.deepEqual(await readExperienceCalc(page), { enquiries: '80', monthly: 'R 400 000', annual: 'R 4 800 000' });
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
    await page.waitForSelector('main h1');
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
    await page.waitForURL((u) => u.pathname === '/blog/what-is-ai-seo'); await page.waitForSelector('.article-body');
    assert.match(await h1(page), /What Is AI SEO/);
    const aiText = await page.locator('.article-body').innerText(); assert.ok(aiText.length > 400);
    await open(page, '/blog/pay-monthly-website-south-africa');
    const otherTitle = await h1(page); assert.match(otherTitle, /Pay Monthly Websites/);
    const otherText = await page.locator('.article-body').innerText(); assert.notEqual(otherText, aiText); assert.ok(otherText.length > 400);
    for (const p of ['/services', '/seo', '/web-design-pretoria', '/seo-johannesburg']) {
      await open(page, p); assert.notEqual(await h1(page), 'That page isn’t in this demo.');
    }
    await open(page, '/seo'); assert.match(await h1(page), /SEO packages/i); assert.equal(await page.locator('.plan-card').count(), 3);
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
    await page.waitForURL((u) => u.pathname === '/terms'); await page.waitForSelector('.legal-body');
    assert.equal(await h1(page), 'Terms of Service');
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

await step('E14', 'External link guard: zero outbound anchors, synthetic links intercepted by demo guards', async () => {
  await withPage('E14', async (page, context) => {
    for (const p of ['/home', '/contact', '/work']) {
      await open(page, p);
      assert.deepEqual(await externalAnchors(page), [], `zero external anchors on ${p}`);
    }
    await open(page, '/contact');
    assert.equal(await page.locator('.channel-list a').count(), 0, 'contact channel list has no outbound links');
    assert.match(await page.locator('.channel-list').innerText(), /synthetic preview|no calls are placed|no mail client/i);

    await open(page, '/home');
    await page.waitForSelector('#px-demo-badge');
    await page.evaluate(() => {
      const mk = (attr, href, text, top) => {
        const a = document.createElement('a');
        a.setAttribute(attr, '');
        a.setAttribute('href', href);
        a.textContent = text;
        a.style.cssText = `position:fixed;top:${top}px;left:16px;z-index:9999;background:#fff;color:#000;padding:8px;`;
        document.body.appendChild(a);
      };
      mk('data-test-ext', 'https://example.org/demo', 'Synthetic external', 220);
      mk('data-test-tel', 'tel:+27000000000', 'Synthetic phone', 280);
      mk('data-test-mail', 'mailto:demo@example.test', 'Synthetic mail', 340);
    });
    const beforePages = context.pages().length;
    const beforeUrl = page.url();
    await page.locator('[data-test-ext]').click();
    await page.waitForSelector('#px-demo-modal:not([hidden])');
    assert.equal(await page.locator('#px-demo-modal-title').innerText(), 'Leaving the demo');
    assert.match(await page.locator('#px-demo-modal-dest').innerText(), /example\.org/);
    assert.equal(context.pages().length, beforePages, 'no automatic external tab');
    await page.locator('#px-demo-modal .px-demo-btn', { hasText: 'Cancel' }).click();
    assert.ok(await page.locator('#px-demo-modal').isHidden());
    await page.locator('[data-test-tel]').click();
    await page.waitForSelector('#px-demo-modal:not([hidden])');
    assert.equal(await page.locator('#px-demo-modal-title').innerText(), 'No call will be placed');
    assert.equal(context.pages().length, beforePages, 'no tab from tel guard');
    await page.locator('#px-demo-modal button').click();
    assert.ok(await page.locator('#px-demo-modal').isHidden());
    await page.locator('[data-test-mail]').click();
    await page.waitForSelector('#px-demo-modal:not([hidden])');
    assert.equal(await page.locator('#px-demo-modal-title').innerText(), 'Email is disabled in this demo');
    assert.equal(context.pages().length, beforePages, 'no tab from mailto guard');
    await page.locator('#px-demo-modal button').click();
    assert.ok(await page.locator('#px-demo-modal').isHidden());
    assert.equal(page.url(), beforeUrl, 'URL unchanged by guarded synthetic links');

    await open(page, '/experience', 'load');
    await waitExperience(page);
    assert.deepEqual(await externalAnchors(page), [], 'zero external anchors on /experience');
    await page.waitForSelector('#px-demo-badge');
    await page.evaluate(() => {
      const a = document.createElement('a');
      a.setAttribute('data-test-ext', '');
      a.setAttribute('href', 'https://example.org/demo');
      a.textContent = 'Synthetic external';
      a.style.cssText = 'position:fixed;top:220px;left:16px;z-index:9999;background:#fff;color:#000;padding:8px;';
      document.body.appendChild(a);
    });
    await page.locator('[data-test-ext]').click();
    await page.waitForSelector('#px-demo-modal:not([hidden])');
    assert.equal(await page.locator('#px-demo-modal-title').innerText(), 'Leaving the demo');
    assert.equal(context.pages().length, beforePages, 'immersive external is guarded');
    await page.locator('#px-demo-modal .px-demo-btn', { hasText: 'Cancel' }).click();
    assert.ok(await page.locator('#px-demo-modal').isHidden());
  });
});

const INVENTORY = JSON.parse(await fs.readFile('docs/reverse-engineering/phase-2-route-inventory.json', 'utf8'));
const CORE_PATHS = INVENTORY.routes.map((r) => r.path);
const ALL_PATHS = [...new Set([...CORE_PATHS, '/services', '/home'])].sort();

await step('E15', 'Every in-scope route renders on direct URL and reload; browser history works', async () => {
  await withPage('E15', async (page) => {
    const failures = [];
    for (const p of ALL_PATHS) {
      const immersive = p === '/' || p === '/experience';
      if (p === '/sign-up') {
        await open(page, '/sign-up?package=minimum&billing=monthly&currency=ZAR');
      } else if (immersive) {
        await open(page, p, 'load');
        await waitExperience(page);
      } else {
        await open(page, p);
      }
      const info = await page.evaluate(() => ({
        h1: document.querySelector('h1')?.innerText?.trim() || '',
        robots: document.querySelector('meta[name=robots]')?.content || '',
        mainId: !!document.querySelector('main#main'),
        chaptersEl: !!document.querySelector('main#chapters.exp-flow'),
        chapterCount: document.querySelectorAll('.exp-chapter[data-chapter]').length,
        canvasCount: document.querySelectorAll('canvas').length,
      }));
      if (immersive) {
        if (!info.chaptersEl || info.chapterCount !== 7 || info.canvasCount !== 1) failures.push(`${p}: immersive structure missing`);
        if (!info.h1) failures.push(`${p}: no h1`);
      } else {
        if (!info.mainId || !info.h1 || info.h1.startsWith('That page isn’t')) failures.push(`${p}: ${info.h1 || 'no h1'}`);
      }
      if (!/noindex/.test(info.robots)) failures.push(`${p}: missing noindex`);
    }
    assert.deepEqual(failures, [], `route failures: ${failures.join('; ')}`);
    await open(page, '/work'); await page.reload({ waitUntil: 'domcontentloaded' }); await page.waitForSelector('main h1'); assert.match(await h1(page), /Our work/i);
    await open(page, '/home'); await page.locator('.desktop-nav a[href="/work"]').click(); await waitUrl(page, '/work');
    await page.waitForSelector('main h1'); await page.locator('.desktop-nav a[href="/about"]').click(); await waitUrl(page, '/about');
    await page.waitForSelector('main h1');
    await page.goBack(); await page.waitForSelector('main h1'); await page.waitForTimeout(200); assert.match(await h1(page), /Our work/i);
    await page.goForward(); await page.waitForSelector('main h1'); await page.waitForTimeout(200); assert.match(await h1(page), /About Position Xero/i);
  });
});

await step('E16', 'Route manifest audit: no broken internal links, placeholders or empty pages; useful 404', async () => {
  await withPage('E16', async (page) => {
    const allowed = new Set([...ALL_PATHS, '/blog/', '/services', '/home']);
    const baseOrigin = new URL(BASE).origin;
    const scanPaths = ['/', '/experience', '/home', '/packages', '/work', '/about', '/contact', '/how-we-work', '/faq', '/blog/', '/cognexa', '/services', '/seo', '/careers'];
    const badLinks = new Set();
    for (const p of scanPaths) {
      const immersive = p === '/' || p === '/experience';
      await open(page, p, immersive ? 'load' : 'domcontentloaded');
      if (immersive) await waitExperience(page);
      const hrefs = await page.locator('a[href]').evaluateAll((as) => as.map((a) => ({ href: a.getAttribute('href'), text: (a.innerText || a.getAttribute('aria-label') || '').trim() })));
      for (const { href, text } of hrefs) {
        if (href == null || href === '' || href === '#' || href.startsWith('javascript:')) { badLinks.add(`${p}: placeholder/invalid href "${href}" (${text})`); continue; }
        if (href.startsWith('#')) continue;
        let u;
        try { u = new URL(href, BASE + p); } catch { badLinks.add(`${p}: invalid href "${href}"`); continue; }
        if (u.protocol === 'mailto:' || u.protocol === 'tel:') { badLinks.add(`${p}: external protocol link ${href}`); continue; }
        if (u.protocol !== 'http:' && u.protocol !== 'https:') { badLinks.add(`${p}: unexpected protocol ${href}`); continue; }
        if (u.origin !== baseOrigin) { badLinks.add(`${p}: external link ${href}`); continue; }
        const pathname = u.pathname.replace(/\/+$/, '') === '/blog' ? '/blog/' : u.pathname.replace(/\/+$/, '') || '/';
        if (!allowed.has(pathname)) badLinks.add(`${p}: unknown internal link ${href}`);
      }
    }
    assert.deepEqual([...badLinks], [], [...badLinks].join('\n'));
    await open(page, '/a-route-that-does-not-exist');
    await page.waitForSelector('main h1');
    assert.match(await h1(page), /isn’t in this demo/);
    assert.ok(await page.locator('main a[href="/home"]').count() >= 1, '404 offers a route home');
    assert.match(await page.locator('main').innerText(), /no request was sent/i);
  });
});

await step('E17', 'Mobile layouts, keyboard skip link, reduced motion and immersive readability', async () => {
  await withPage('E17-mobile', async (page) => {
    for (const p of ['/', '/experience', '/home', '/packages', '/sign-up?package=minimum&billing=monthly', '/get-started', '/blog/', '/work', '/website-cost-calculator-south-africa', '/contact', '/careers']) {
      const immersive = p === '/' || p === '/experience';
      await open(page, p, immersive ? 'load' : 'domcontentloaded');
      if (immersive) await waitExperience(page);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      assert.ok(overflow <= 1, `${p}: horizontal overflow ${overflow}px at 390`);
    }
    await open(page, '/experience', 'load'); await waitExperience(page);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), '/experience: no horizontal overflow at 390');
    await open(page, '/home'); await page.keyboard.press('Tab');
    assert.equal(await page.evaluate(() => document.activeElement?.getAttribute('href')), '#main');
    assert.ok(await page.locator('.skip-link').isVisible());
  }, { viewport: { width: 390, height: 844 } });
  await withPage('E17-small', async (page) => {
    await open(page, '/home'); assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
    await open(page, '/packages'); assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
  }, { viewport: { width: 360, height: 800 } });
  await withPage('E17-reduced', async (page) => {
    await open(page, '/', 'load');
    await waitExperience(page);
    const initial = await page.evaluate(() => ({
      webgl: document.documentElement.dataset.experienceWebgl,
      mode: document.documentElement.dataset.experienceMode,
      still: document.documentElement.dataset.experienceStill,
      state: window.__PX_DEMO__.getState(),
      active: document.querySelector('.exp-chapter[data-active="true"]')?.innerText || '',
      canvases: document.querySelectorAll('canvas').length,
    }));
    assert.equal(initial.webgl, 'on');
    assert.equal(initial.mode, 'static');
    assert.equal(initial.still, 'false');
    assert.equal(initial.state.mode, 'static');
    assert.equal(initial.state.webgl, 'on');
    assert.equal(initial.canvases, 1);
    assert.match(initial.active, /Websites that get found\./);
    for (const [progress, heading] of [[0.24, 'Selected work, clearly fictional.'], [0.51, 'Estimate the shape of an opportunity.'], [0.96, 'Start with a conversation']]) {
      await page.evaluate((p) => window.__PX_DEMO__.setProgress(p), progress);
      await page.waitForTimeout(250);
      const snap = await page.evaluate(() => ({
        chapter: document.documentElement.dataset.chapter,
        active: document.querySelector('.exp-chapter[data-active="true"]')?.innerText || '',
        canvases: document.querySelectorAll('canvas').length,
      }));
      assert.ok(snap.active.includes(heading), `reduced motion readable at ${progress}: ${snap.active.slice(0, 80)}`);
      assert.equal(snap.canvases, 1);
    }
    const outputs = await readExperienceCalc(page);
    assert.deepEqual(outputs, { enquiries: '30', monthly: 'R 135 000', annual: 'R 1 620 000' });
  }, { reducedMotion: true });
});

await step('E18', 'Safety and noindex: meta + headers + persistent demo badge; no external or mutating requests', async () => {
  await withPage('E18', async (page) => {
    for (const p of ['/', '/experience', '/home', '/packages', '/sign-up?package=standard&billing=monthly', '/contact', '/privacy']) {
      const immersive = p === '/' || p === '/experience';
      await open(page, p, immersive ? 'load' : 'domcontentloaded');
      if (immersive) await waitExperience(page);
      assert.equal(await page.locator('meta[name=robots]').getAttribute('content'), 'noindex, nofollow, noarchive', p);
      await page.waitForSelector('#px-demo-badge', { timeout: 5000 });
      assert.match(await page.locator('#px-demo-badge').innerText(), /Recruitment demo · no real transactions/);
      assert.ok(await page.locator('#px-demo-badge').isVisible());
    }
    const html = await (await fetch(BASE + '/')).text();
    assert.match(html, /noindex, nofollow, noarchive/);
    assert.match(html, /demo-guards\.js/);
    const exp = await (await fetch(BASE + '/experience')).text();
    assert.match(exp, /noindex, nofollow, noarchive/);
    assert.match(exp, /demo-guards\.js/);
  });
});

await step('E19', 'Regression/performance: immersive WebGL canvas, measured FPS, no canvas leak', async () => {
  await withPage('E19', async (page) => {
    await open(page, '/experience', 'load');
    await waitExperience(page);
    await page.waitForTimeout(1000);
    const base = await page.evaluate(() => {
      const canvas = document.querySelector('#gl-canvas');
      const state = window.__PX_DEMO__.getState();
      return {
        ready: document.documentElement.dataset.experienceReady,
        webgl: document.documentElement.dataset.experienceWebgl,
        mode: state.mode,
        canvases: document.querySelectorAll('canvas').length,
        pxCanvas: Boolean(canvas && canvas.hasAttribute('data-px-webgl')),
        width: canvas ? canvas.width : null,
        height: canvas ? canvas.height : null,
        dpr: window.devicePixelRatio,
      };
    });
    assert.equal(base.ready, 'true');
    assert.equal(base.webgl, 'on');
    assert.equal(base.mode, 'motion');
    assert.equal(base.canvases, 1);
    assert.equal(base.pxCanvas, true);
    assert.equal(base.dpr, 2);
    assert.equal(base.width, 2160);
    assert.equal(base.height, 1350);
    await page.evaluate(() => window.__PX_DEMO__.setProgress(0));
    await page.waitForTimeout(250);
    const perf = await page.evaluate(async () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      const ts = [];
      const start = performance.now();
      await new Promise((resolve) => {
        const tick = (t) => {
          ts.push(t);
          const e = t - start;
          window.scrollTo(0, Math.round(max * Math.min(e / 3000, 1)));
          if (e < 3000) requestAnimationFrame(tick); else resolve();
        };
        requestAnimationFrame(tick);
      });
      const d = ts.slice(1).map((t, i) => t - ts[i]);
      const sum = d.reduce((a, b) => a + b, 0);
      return {
        frames: ts.length,
        avgFps: Math.round((1000 * d.length / sum) * 10) / 10,
        maxFrameMs: Math.round(Math.max(...d) * 10) / 10,
        avgFrameMs: Math.round((sum / d.length) * 100) / 100,
        endY: Math.round(scrollY),
        max,
        progress: window.__PX_DEMO__?.getState?.().progress ?? null,
        chapter: document.documentElement.dataset.chapter,
      };
    });
    assert.ok(perf.progress != null && perf.progress >= 0.98, `progress reached end during performance probe: ${perf.progress}`);
    assert.ok(perf.endY >= perf.max - 4, 'scroll reached end during performance probe');
    assert.ok(perf.avgFps >= 30, `expected at least 30fps in this environment, got ${perf.avgFps}`);
    await open(page, '/home');
    await page.locator('.desktop-nav a[href="/work"]').click(); await waitUrl(page, '/work');
    assert.equal(await page.locator('canvas').count(), 0, 'no canvases on standard app');
    await page.locator('.brand').first().click(); await waitUrl(page, '/home');
    assert.equal(await page.locator('canvas').count(), 0);
    await page.locator('.site-header a[href="/experience"]').first().click();
    await page.waitForURL((u) => u.pathname === '/experience', { timeout: 20000 });
    await waitExperience(page);
    assert.equal(await page.locator('canvas').count(), 1, 're-entering immersive yields exactly 1 canvas');
    results.push({
      id: 'E19-metrics',
      name: 'Immersive 3s scroll performance',
      status: 'info',
      metrics: perf,
      environment: 'Chrome headless Playwright, 1440x900 CSS viewport, deviceScaleFactor 2 capped to 1.5 (2160x1350 backing canvas)',
    });
  }, { deviceScaleFactor: 2 });
});

await step('E20', 'No-WebGL fallback: fallback panel, readable chapters, calculator and nav links', async () => {
  let fallbackBrowser;
  try {
    fallbackBrowser = await chromium.launch({
      executablePath: CHROME,
      headless: true,
      args: ['--no-sandbox', '--disable-webgl', '--disable-webgl2', '--disable-3d-apis'],
    });
    const context = await fallbackBrowser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();
    const audit = attachAudit(page, 'E20');
    try {
      await open(page, '/', 'load');
      await waitExperience(page);
      const initial = await page.evaluate(() => ({
        webgl: document.documentElement.dataset.experienceWebgl,
        fallbackHidden: document.getElementById('experience-fallback')?.hidden,
        state: window.__PX_DEMO__.getState(),
        active: document.querySelector('.exp-chapter[data-active="true"]')?.innerText || '',
      }));
      assert.equal(initial.webgl, 'fallback');
      assert.equal(initial.state.webgl, 'fallback');
      assert.equal(initial.fallbackHidden, false);
      assert.ok(await page.locator('#experience-fallback').isVisible(), 'fallback panel visible');
      assert.match(initial.active, /Websites that get found\./);

      await page.locator('[data-chapter-link="proof"]').click();
      await page.waitForFunction(() => document.documentElement.dataset.chapter === 'proof', { timeout: 8000 });
      const proof = await page.evaluate(() => ({
        active: [...document.querySelectorAll('.exp-chapter[data-active="true"]')].map((el) => el.dataset.chapter),
        text: document.querySelector('.exp-chapter[data-active="true"]')?.innerText || '',
      }));
      assert.deepEqual(proof.active, ['proof']);
      assert.match(proof.text, /Selected work, clearly fictional\./);

      await page.locator('[data-chapter-link="calculator"]').click();
      await page.waitForFunction(() => document.documentElement.dataset.chapter === 'calculator', { timeout: 8000 });
      const calc = await page.evaluate(() => ({
        active: [...document.querySelectorAll('.exp-chapter[data-active="true"]')].map((el) => el.dataset.chapter),
        text: document.querySelector('.exp-chapter[data-active="true"]')?.innerText || '',
      }));
      assert.deepEqual(calc.active, ['calculator']);
      assert.match(calc.text, /Estimate the shape of an opportunity\./);
      const calcOut = await readExperienceCalc(page);
      assert.ok(!Object.values(calcOut).some((v) => /NaN|Infinity/.test(v)));
      assert.deepEqual(calcOut, { enquiries: '30', monthly: 'R 135 000', annual: 'R 1 620 000' });

      await open(page, '/experience?progress=0.51&still=1', 'load');
      await waitExperience(page);
      const deep = await page.evaluate(() => ({
        webgl: document.documentElement.dataset.experienceWebgl,
        state: window.__PX_DEMO__.getState(),
        fallbackHidden: document.getElementById('experience-fallback')?.hidden,
        active: [...document.querySelectorAll('.exp-chapter[data-active="true"]')].map((el) => el.dataset.chapter),
        text: document.querySelector('.exp-chapter[data-active="true"]')?.innerText || '',
      }));
      assert.equal(deep.webgl, 'fallback');
      assert.equal(deep.state.webgl, 'fallback');
      assert.equal(deep.fallbackHidden, false);
      assert.ok(await page.locator('#experience-fallback').isVisible());
      assert.equal(deep.state.chapter, 'calculator');
      assert.deepEqual(deep.active, ['calculator']);
      assert.match(deep.text, /Estimate the shape of an opportunity\./);
      assert.deepEqual(await readExperienceCalc(page), { enquiries: '30', monthly: 'R 135 000', annual: 'R 1 620 000' });
    } finally {
      await context.close();
    }
    const problems = [...audit.errors, ...audit.console, ...audit.failed, ...audit.external, ...audit.nonGet];
    assert.deepEqual(problems, [], `E20 browser/network audit failed:\n${problems.slice(0, 8).join('\n')}`);
  } finally {
    if (fallbackBrowser) await fallbackBrowser.close();
  }
});

await step('E21', 'Synthetic content, aliases and provenance at runtime', async () => {
  await withPage('E21', async (page) => {
    await open(page, '/home');
    const homeText = await page.locator('body').innerText();
    for (const name of HOME_FEATURED_PROJECTS) assert.ok(homeText.includes(name), `home mentions ${name}`);
    for (const retired of RETIRED_NAMES) assert.ok(!homeText.toLowerCase().includes(retired.toLowerCase()), `home must not mention ${retired}`);

    await open(page, '/cognexa');
    const cognexaH1 = await h1(page);
    assert.match(cognexaH1, /Signal Automation/);
    assert.match(cognexaH1, /fictional/i);

    await open(page, '/work');
    assert.equal(await page.locator('.work-project').count(), 5);
    const workNames = (await page.locator('.work-project h2').allInnerTexts()).map((t) => t.trim());
    for (const name of FICTIONAL_PROJECTS) assert.ok(workNames.includes(name), `/work card ${name}`);
    const workText = await page.locator('body').innerText();
    for (const retired of RETIRED_NAMES) assert.ok(!workText.toLowerCase().includes(retired.toLowerCase()), `/work must not mention ${retired}`);
    const aliasData = await page.locator('.legacy-anchor[data-alias-for]').evaluateAll((els) => els.map((el) => ({
      id: el.id,
      forId: el.getAttribute('data-alias-for'),
      cardId: el.closest('.work-project')?.id || null,
    })));
    assert.equal(aliasData.length, 11, '11 legacy alias anchors');
    const aliasMap = Object.fromEntries(aliasData.map((a) => [a.id, a.forId]));
    assert.deepEqual(aliasMap, EXPECTED_ALIASES);
    for (const alias of aliasData) {
      assert.equal(alias.cardId, alias.forId, `alias ${alias.id} is inside card ${alias.forId}`);
    }

    await open(page, '/contact');
    assert.deepEqual(await externalAnchors(page), [], 'zero external anchors on /contact');
    assert.equal(await page.locator('.channel-list a').count(), 0);
    const channels = await page.locator('.channel-list').innerText();
    assert.match(channels, /Demo WhatsApp/);
    assert.match(channels, /synthetic preview/i);
    assert.match(channels, /no calls are placed/i);
    assert.match(channels, /hello@demo\.example/);
    assert.match(channels, /no mail client is opened/i);
    assert.match(channels, /@positionxero\.demo/);

    await open(page, '/experience', 'load');
    await waitExperience(page);
    const chapters = await page.evaluate(() => window.__PX_DEMO__.getState().chapters);
    assert.deepEqual(chapters, CHAPTER_ORDER);

    await open(page, '/?progress=0.44&still=1', 'load');
    await waitExperience(page);
    const deep = await page.evaluate(() => ({ state: window.__PX_DEMO__.getState(), htmlChapter: document.documentElement.dataset.chapter }));
    assert.ok(Math.abs(deep.state.progress - 0.44) <= 0.01, `progress ~0.44, got ${deep.state.progress}`);
    assert.equal(deep.state.chapter, 'calculator');
    assert.equal(deep.htmlChapter, 'calculator');
    assert.equal(deep.state.mode, 'still');
    assert.equal(deep.state.still, true);
  });
});

// ---------------------------------------------------------------------------
await browser.close();
server?.kill();
const passed = results.filter((r) => r.status === 'passed').length;
const failed = results.filter((r) => r.status === 'failed').length;
const report = { schemaVersion: 1, startedAt, finishedAt: new Date().toISOString(), base: BASE, browser: 'Google Chrome via playwright-core, headless', passed, failed, results };
await fs.mkdir('docs', { recursive: true });
await fs.writeFile('docs/phase-3-test-results.json', JSON.stringify(report, null, 2));
console.log(`\nE2E summary: ${passed} passed, ${failed} failed`);
if (failed) { console.log(results.filter((r) => r.status === 'failed').map((r) => `${r.id}: ${r.error?.split('\n')[0]}`).join('\n')); process.exit(1); }
