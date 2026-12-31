import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ENQUIRY_DEFAULTS,
  normalizeEnquiryInput,
  calculateEnquiryOpportunity,
  formatEnquiryCurrency,
  formatEnquiryCount,
  parseEnquiryQuery,
  buildEnquiryQuery,
} from '../../src/experience/lib/calculator.js';

test('normalizeEnquiryInput uses defaults and clamps out-of-range values', () => {
  assert.deepEqual(normalizeEnquiryInput(), { ...ENQUIRY_DEFAULTS });
  assert.deepEqual(normalizeEnquiryInput({}), { visitors: 1200, conversionRate: 2.5, jobValue: 4500 });

  assert.deepEqual(normalizeEnquiryInput({
    visitors: -100,
    conversionRate: -1,
    jobValue: -5,
  }), { visitors: 0, conversionRate: 0, jobValue: 0 });

  assert.deepEqual(normalizeEnquiryInput({
    visitors: 5_000_000,
    conversionRate: 99,
    jobValue: 9_000_000,
  }), { visitors: 1_000_000, conversionRate: 25, jobValue: 1_000_000 });

  assert.deepEqual(normalizeEnquiryInput({
    visitors: NaN,
    conversionRate: '',
    jobValue: '   ',
  }), { visitors: 1200, conversionRate: 2.5, jobValue: 4500 });

  assert.deepEqual(normalizeEnquiryInput({
    visitors: 'abc',
    conversionRate: Infinity,
    jobValue: undefined,
  }), { visitors: 1200, conversionRate: 2.5, jobValue: 4500 });
});

test('calculateEnquiryOpportunity reproduces default and alternate scenarios', () => {
  const defaults = calculateEnquiryOpportunity({ visitors: 1200, conversionRate: 2.5, jobValue: 4500 });
  assert.equal(defaults.monthlyEnquiries, 30);
  assert.equal(defaults.annualEnquiries, 360);
  assert.equal(defaults.monthlyValue, 135000);
  assert.equal(defaults.annualValue, 1620000);
  assert.equal(defaults.simulated, true);
  assert.deepEqual(defaults.input, { visitors: 1200, conversionRate: 2.5, jobValue: 4500 });

  const bigger = calculateEnquiryOpportunity({ visitors: 2000, conversionRate: 4, jobValue: 5000 });
  assert.equal(bigger.monthlyEnquiries, 80);
  assert.equal(bigger.annualEnquiries, 960);
  assert.equal(bigger.monthlyValue, 400000);
  assert.equal(bigger.annualValue, 4800000);
  assert.equal(bigger.simulated, true);

  const empty = calculateEnquiryOpportunity();
  assert.equal(empty.monthlyEnquiries, 30);
  assert.equal(empty.annualEnquiries, 360);
  assert.equal(empty.monthlyValue, 135000);
  assert.equal(empty.annualValue, 1620000);
});

test('calculateEnquiryOpportunity handles zero and clamped inputs', () => {
  const zero = calculateEnquiryOpportunity({ visitors: 0, conversionRate: 2.5, jobValue: 4500 });
  assert.deepEqual(
    { monthlyEnquiries: zero.monthlyEnquiries, annualEnquiries: zero.annualEnquiries, monthlyValue: zero.monthlyValue, annualValue: zero.annualValue },
    { monthlyEnquiries: 0, annualEnquiries: 0, monthlyValue: 0, annualValue: 0 },
  );

  const zeroRate = calculateEnquiryOpportunity({ visitors: 2000, conversionRate: 0, jobValue: 5000 });
  assert.equal(zeroRate.monthlyEnquiries, 0);
  assert.equal(zeroRate.monthlyValue, 0);

  const clamped = calculateEnquiryOpportunity({ visitors: 2_000_000, conversionRate: 50, jobValue: 2_000_000 });
  assert.deepEqual(clamped.input, { visitors: 1_000_000, conversionRate: 25, jobValue: 1_000_000 });
  assert.equal(clamped.monthlyEnquiries, 250000);
  assert.equal(clamped.annualEnquiries, 3000000);
  assert.equal(clamped.monthlyValue, 250000000000);
  assert.equal(clamped.annualValue, 3000000000000);
  assert.equal(clamped.simulated, true);

  const invalid = calculateEnquiryOpportunity({ visitors: 'abc', conversionRate: '', jobValue: undefined });
  assert.deepEqual(invalid.input, { visitors: 1200, conversionRate: 2.5, jobValue: 4500 });
  assert.equal(invalid.simulated, true);
});

test('currency and count formatters produce expected values', () => {
  const zar = formatEnquiryCurrency(135000, 'ZAR').replace(/\u00a0|\u202f/g, ' ');
  assert.match(zar, /R/);
  assert.ok(zar.includes('135'), zar);
  assert.ok(zar.includes('000'), zar);

  const usd = formatEnquiryCurrency(135000, 'USD').replace(/\u00a0|\u202f/g, ' ');
  assert.match(usd, /\$/);
  assert.ok(usd.includes('135'), usd);
  assert.ok(usd.includes('000'), usd);

  assert.equal(formatEnquiryCount(30), '30');
  assert.equal(formatEnquiryCount(4.5), '4.5');
});

test('query parsing and building use the exp_ prefix and round-trip', () => {
  const parsed = parseEnquiryQuery('?exp_visitors=2000&exp_rate=4&exp_value=5000');
  assert.deepEqual(parsed, { visitors: 2000, conversionRate: 4, jobValue: 5000 });

  const unprefixed = parseEnquiryQuery('?visitors=800&rate=1.5&value=3000');
  assert.deepEqual(unprefixed, { visitors: 800, conversionRate: 1.5, jobValue: 3000 });

  const empty = parseEnquiryQuery('');
  assert.deepEqual(empty, { ...ENQUIRY_DEFAULTS });

  const query = buildEnquiryQuery({ visitors: 2000, conversionRate: 4, jobValue: 5000 });
  assert.equal(query, 'exp_visitors=2000&exp_rate=4&exp_value=5000');
  assert.deepEqual(parseEnquiryQuery(`?${query}`), { visitors: 2000, conversionRate: 4, jobValue: 5000 });

  const clamped = { visitors: -10, conversionRate: 100, jobValue: 9_999_999 };
  const clampedQuery = buildEnquiryQuery(clamped);
  assert.deepEqual(parseEnquiryQuery(`?${clampedQuery}`), {
    visitors: 0,
    conversionRate: 25,
    jobValue: 1_000_000,
  });
});
