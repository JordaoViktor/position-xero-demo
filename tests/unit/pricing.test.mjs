import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PLAN_LIST, PLANS, getPlan, formatMoney, parseSignupQuery, buildSignupQuery, signupUrl,
  normalizePlanId, normalizeBilling, normalizeCurrency, cheapestPlanFor, planCovers, cycleAmount,
} from '../../src/lib/pricing.js';
import { calculateWebsiteCost, COST_DEFAULTS, parseCostQuery, buildCostQuery } from '../../src/lib/cost-calculator.js';

test('four plans exist with observed ZAR and USD fixture pricing', () => {
  assert.deepEqual(PLAN_LIST.map((p) => p.id), ['minimum', 'standard', 'growth', 'full-house']);
  assert.equal(PLANS.minimum.monthly.ZAR, 49900);
  assert.equal(PLANS.minimum.yearly.ZAR, 548900);
  assert.equal(PLANS.standard.monthly.ZAR, 99900);
  assert.equal(PLANS.growth.monthly.ZAR, 149900);
  assert.equal(PLANS['full-house'].yearly.ZAR, 5498900);
  assert.equal(PLANS.minimum.monthly.USD, 4990);
});

test('yearly billing is exactly 11 monthly payments in both currencies', () => {
  for (const p of PLAN_LIST) {
    assert.equal(p.yearly.ZAR, p.monthly.ZAR * 11);
    assert.equal(p.yearly.USD, p.monthly.USD * 11);
  }
});

test('currency formatting matches observed style', () => {
  assert.equal(formatMoney(49900, 'ZAR'), 'R499');
  assert.equal(formatMoney(5498900, 'ZAR'), 'R54,989');
  assert.equal(formatMoney(4990, 'USD'), '$49.90');
  assert.equal(formatMoney(54890, 'USD'), '$548.90');
  assert.equal(formatMoney(0, 'ZAR'), 'R0');
});

test('query parsing validates package, billing and currency with documented fallbacks', () => {
  const good = parseSignupQuery('?package=full-house&billing=yearly&currency=USD');
  assert.deepEqual({ planId: good.planId, billing: good.billing, currency: good.currency, warnings: good.warnings }, { planId: 'full-house', billing: 'yearly', currency: 'USD', warnings: [] });
  const bad = parseSignupQuery('?package=nope&billing=weekly&currency=GBP', { currency: 'ZAR' });
  assert.equal(bad.planId, 'minimum');
  assert.equal(bad.billing, 'monthly');
  assert.equal(bad.currency, 'ZAR');
  assert.equal(bad.warnings.length, 2);
  assert.equal(normalizePlanId('standard'), 'standard');
  assert.equal(normalizeBilling('annual'), 'yearly');
  assert.equal(normalizeCurrency('usd'), 'USD');
  assert.equal(normalizeCurrency('gbp'), null);
});

test('query round-trip and signup URL stay consistent', () => {
  const q = buildSignupQuery({ planId: 'growth', billing: 'yearly', currency: 'ZAR' });
  assert.equal(q, '?package=growth&billing=yearly&currency=ZAR');
  assert.equal(signupUrl({ planId: 'growth', billing: 'yearly', currency: 'ZAR' }), '/sign-up?package=growth&billing=yearly&currency=ZAR');
  const parsed = parseSignupQuery(q);
  assert.equal(parsed.planId, 'growth');
  assert.equal(parsed.billing, 'yearly');
});

test('cycle amounts and package coverage follow published allowances', () => {
  assert.equal(cycleAmount('minimum', 'monthly', 'ZAR'), 49900);
  assert.equal(cycleAmount('standard', 'yearly', 'USD'), 109890);
  assert.equal(planCovers('minimum', { mail: 1, changeMinutes: 30 }).fits, true);
  assert.equal(planCovers('minimum', { mail: 2, changeMinutes: 30 }).fits, false);
  assert.equal(cheapestPlanFor({ mail: 1, changeMinutes: 60 }), 'standard');
  assert.equal(cheapestPlanFor({ mail: 3, changeMinutes: 120 }), 'growth');
  assert.equal(cheapestPlanFor({ mail: 5, changeMinutes: 240 }), 'full-house');
  assert.equal(cheapestPlanFor({ mail: 5, changeMinutes: 300 }), null);
  assert.equal(getPlan('full-house').changeMinutes, 240);
});

test('website cost calculator reproduces the observed default ranges and package fit', () => {
  const r = calculateWebsiteCost(COST_DEFAULTS);
  assert.deepEqual(r.firstYear, [749000, 1181200]);
  assert.deepEqual(r.ongoing, [449000, 881200]);
  assert.equal(r.chosen.id, 'diy');
  const pkgWay = r.ways.find((w) => w.id === 'package');
  assert.deepEqual(pkgWay.range, [1109900, 1218500]);
  const agencyWay = r.ways.find((w) => w.id === 'designer');
  assert.deepEqual(agencyWay.range, [1216900, 3306900]);
  assert.equal(r.packageFit.find((f) => f.id === 'standard').best, true);
  assert.equal(r.packageFit.find((f) => f.id === 'minimum').fits, false);
  assert.deepEqual(r.packageFit.find((f) => f.id === 'minimum').reasons.length, 1);
});

test('package route picks cheapest cover and quote-only cases are explicit', () => {
  const pkg = calculateWebsiteCost({ ...COST_DEFAULTS, who: 'package' });
  assert.equal(pkg.chosen.planId, 'standard');
  assert.deepEqual(pkg.firstYear, [1109900, 1218500]);
  const growth = calculateWebsiteCost({ ...COST_DEFAULTS, who: 'package', mail: 2, upkeep: 2 });
  assert.equal(growth.chosen.planId, 'growth');
  for (const override of [{ shop: true }, { book: true }, { pages: '10' }]) {
    const q = calculateWebsiteCost({ ...COST_DEFAULTS, who: 'package', ...override });
    assert.equal(q.chosen.quoteOnly, true);
    assert.equal(q.firstYear, null);
    assert.equal(q.quoteReasons.length, 1);
  }
});

test('cost calculator clamps invalid numbers and share query round-trips', () => {
  assert.equal(calculateWebsiteCost({ ...COST_DEFAULTS, mail: 99, build: -10, upkeep: 5000, rate: -4 }).input.mail, 5);
  const s = calculateWebsiteCost({ ...COST_DEFAULTS, pages: '10', book: true, domain: 'have', mail: 3, who: 'designer', build: 20, upkeep: 2, rate: 600 });
  assert.deepEqual({ pages: s.input.pages, book: s.input.book, domain: s.input.domain, mail: s.input.mail, who: s.input.who, build: s.input.build, upkeep: s.input.upkeep, rate: s.input.rate }, { pages: '10', book: true, domain: 'have', mail: 3, who: 'designer', build: 20, upkeep: 2, rate: 600 });
  const q = buildCostQuery(s.input);
  const restored = parseCostQuery(q);
  assert.deepEqual(restored, s.input);
});

test('cost calculator never produces NaN, negative or infinite ranges', () => {
  const weird = calculateWebsiteCost({ ...COST_DEFAULTS, build: 'abc', upkeep: Infinity, rate: 'x', mail: -3 });
  assert.ok(Number.isFinite(weird.firstYear[0]) && Number.isFinite(weird.firstYear[1]));
  assert.ok(weird.firstYear[0] >= 0 && weird.firstYear[1] >= weird.firstYear[0]);
  assert.ok(weird.ongoing[0] >= 0 && weird.ongoing[1] >= weird.ongoing[0]);
});
