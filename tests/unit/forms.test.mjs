import test from 'node:test';
import assert from 'node:assert/strict';
import { validateSignup, validateContact, validateCareer, validateOnboarding, isEmail, isPhone, isHttpUrl, fileIsPreviewableImage } from '../../src/lib/forms.js';
import { processMockPayment, submitMockForm, completeMockOnboarding, resetDemoService } from '../../src/lib/demo-service.js';
import { ARTICLES, GUIDES, PROJECTS } from '../../src/content.js';
import { SERVICE_PAGES, LEGAL_PAGES, CAREERS } from '../../src/content-pages.js';

test('signup validation catches required fields, bad email/phone and missing agreement', () => {
  const empty = validateSignup({});
  assert.deepEqual(Object.keys(empty).sort(), ['agree', 'business', 'cell', 'email', 'name']);
  const bad = validateSignup({ business: 'Demo', name: 'Alex', cell: '123', email: 'nope', agree: false });
  assert.ok(bad.cell && bad.email && bad.agree);
  const good = validateSignup({ business: 'Demo Plumbing Co.', name: 'Alex Example', cell: '+27 00 000 0000', email: 'alex@example.test', agree: true });
  assert.deepEqual(good, {});
  assert.equal(isEmail('a@b.co'), true);
  assert.equal(isEmail('a@b'), false);
  assert.equal(isPhone('+27 00 000 0000'), true);
  assert.equal(isHttpUrl('https://demo.example'), true);
  assert.equal(isHttpUrl('javascript:alert(1)'), false);
});

test('contact and career validation cover optional URL and consent rules', () => {
  const contact = validateContact({ firstName: 'Alex', lastName: 'Example', email: 'alex@example.test', phone: '0000000000', business: 'Demo', interest: 'SEO', budget: 'Not sure yet' });
  assert.deepEqual(contact, {});
  assert.ok(validateContact({ firstName: 'Alex', lastName: 'E', email: 'x', phone: '1', business: 'B', interest: 'SEO', budget: 'x', website: 'ftp://bad' }).website);
  const career = validateCareer({ name: 'Alex', email: 'alex@example.test', phone: '0000000000', message: 'Keen', consent: true });
  assert.deepEqual(career, {});
  assert.ok(validateCareer({ name: '', email: 'x', phone: '1', message: '', consent: false }).consent);
  assert.ok(validateCareer({ name: 'Alex', email: 'alex@example.test', phone: '0000000000', message: 'Keen', consent: true, resume: { name: 'virus.exe', size: 10 } }).resume);
});

test('onboarding requires package, billing, contact and business basics', () => {
  const empty = validateOnboarding({});
  assert.deepEqual(Object.keys(empty).sort(), ['about', 'agree', 'billing', 'business', 'cell', 'contact', 'email', 'package']);
  const good = validateOnboarding({ package: 'standard', billing: 'yearly', business: 'Demo', contact: 'Alex', cell: '0000000000', email: 'alex@example.test', about: 'Plumbing', agree: true });
  assert.deepEqual(good, {});
});

test('file helpers are restrictive', () => {
  assert.equal(fileIsPreviewableImage({ type: 'image/png', size: 100 }), true);
  assert.equal(fileIsPreviewableImage({ type: 'image/svg+xml', size: 100 }), false);
  assert.equal(fileIsPreviewableImage({ type: 'image/png', size: 4 * 1024 * 1024 }), false);
});

test('mock payment success is idempotent and failure/cancel create no transaction', async () => {
  resetDemoService();
  const args = { idempotencyKey: 'k-1', planId: 'minimum', billing: 'monthly', currency: 'ZAR', amountMinor: 49900 };
  const failed = await processMockPayment({ ...args, outcome: 'failure' });
  assert.equal(failed.ok, false);
  assert.equal(failed.status, 'failed');
  const cancelled = await processMockPayment({ ...args, outcome: 'cancel' });
  assert.equal(cancelled.status, 'cancelled');
  const paid = await processMockPayment({ ...args, outcome: 'success' });
  assert.equal(paid.ok, true);
  assert.match(paid.reference, /^DEMO-PAY-/);
  const duplicate = await processMockPayment({ ...args, outcome: 'success' });
  assert.equal(duplicate.reference, paid.reference);
  assert.equal(duplicate.duplicate, true);
  const next = await processMockPayment({ ...args, idempotencyKey: 'k-2', outcome: 'success' });
  assert.notEqual(next.reference, paid.reference);
});

test('mock contact/career/onboarding submissions never duplicate and expose retry on failure', async () => {
  resetDemoService();
  const failed = await submitMockForm({ kind: 'contact', idempotencyKey: 'm-1', payload: { name: 'Alex' }, outcome: 'failure' });
  assert.equal(failed.ok, false);
  const ok = await submitMockForm({ kind: 'contact', idempotencyKey: 'm-1', payload: { name: 'Alex' }, outcome: 'success' });
  assert.match(ok.reference, /^DEMO-MSG-/);
  const dup = await submitMockForm({ kind: 'contact', idempotencyKey: 'm-1', payload: { name: 'Alex' }, outcome: 'success' });
  assert.equal(dup.duplicate, true);
  assert.equal(dup.reference, ok.reference);
  const app = await submitMockForm({ kind: 'career', idempotencyKey: 'a-1', payload: {}, outcome: 'success' });
  assert.match(app.reference, /^DEMO-APP-/);
  const onb = await completeMockOnboarding({ idempotencyKey: 'o-1', payload: { business: 'Demo' }, outcome: 'success' });
  assert.match(onb.reference, /^DEMO-ONB-/);
  const onbDup = await completeMockOnboarding({ idempotencyKey: 'o-1', payload: { business: 'Demo' }, outcome: 'success' });
  assert.equal(onbDup.duplicate, true);
});

test('editorial manifest covers all 21 reference article slugs without duplicates', () => {
  const paths = ARTICLES.map((a) => a.path);
  assert.equal(paths.length, 21);
  assert.equal(new Set(paths).size, 21);
  assert.deepEqual([...new Set(ARTICLES.map((a) => a.category))].sort(), ['AI SEO', 'SEO', 'Websites']);
  assert.equal(GUIDES.length, 3);
  for (const a of [...ARTICLES, ...GUIDES]) {
    assert.ok(a.sections.length >= 3 && a.sections.every((s) => s.heading && s.text), a.path);
  }
});

test('route data covers required P1/P2 pages and portfolio anchors', () => {
  for (const p of ['/web-design-south-africa', '/seo-south-africa', '/seo', '/web-design-pretoria', '/web-design-johannesburg', '/seo-pretoria', '/seo-johannesburg', '/ai-seo-south-africa', '/services']) assert.ok(SERVICE_PAGES[p], p);
  assert.ok(LEGAL_PAGES['/terms'] && LEGAL_PAGES['/privacy'] && LEGAL_PAGES['/subscription-agreement']);
  assert.equal(CAREERS.roles.length, 3);
  for (const id of ['tiny-homes-sa', 'otaku-kulture', 'cajee-botes', 'vital-socks', 'austek-engineering', 'peak-leads']) assert.ok(PROJECTS.some((p) => p.id === id), id);
});
