import { PLANS, PLAN_IDS, getPlan, cheapestPlanFor, formatMoney, planCovers } from './pricing.js';

/**
 * Website cost estimator — local demonstration using illustrative fictional figures
 * (fictional demo table, 29 Dec 2026 snapshot). Not real vendor prices.
 * - defaults: 5 pages, no shop/bookings, new domain, 1 mailbox, DIY, 10 build hours,
 *   1 upkeep hour/month, R300/hour.
 * - default demo output: first year R7,490–R11,812; later years R4,490–R8,812.
 * Builder, provider and agency ranges are deliberately labelled fictional demo approximations.
 * All amounts below are integer cents (ZAR).
 */
export const RAND = (rands) => Math.round(rands * 100);

export const COST_DEFAULTS = Object.freeze({
  pages: '5', shop: false, book: false, domain: 'new', mail: 1, who: 'diy', build: 10, upkeep: 1, rate: 300,
});

export const COST_PRESETS = [300, 30.23, 600];

const PAGE_VALUES = ['5', '10', '25', 'more'];
const WHO_VALUES = ['diy', 'designer', 'package'];

function clampNumber(value, fallback, min, max) {
  const n = Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

export function parseCostQuery(search = '') {
  const p = new URLSearchParams(search || '');
  const s = { ...COST_DEFAULTS };
  if (p.has('pages') && PAGE_VALUES.includes(p.get('pages'))) s.pages = p.get('pages');
  if (p.has('shop')) s.shop = p.get('shop') === '1' || p.get('shop') === 'true';
  if (p.has('book')) s.book = p.get('book') === '1' || p.get('book') === 'true';
  if (p.has('domain') && ['new', 'have'].includes(p.get('domain'))) s.domain = p.get('domain');
  if (p.has('mail')) s.mail = Math.round(clampNumber(p.get('mail'), COST_DEFAULTS.mail, 0, 5));
  if (p.has('who') && WHO_VALUES.includes(p.get('who'))) s.who = p.get('who');
  if (p.has('build')) s.build = clampNumber(p.get('build'), COST_DEFAULTS.build, 0, 2000);
  if (p.has('upkeep')) s.upkeep = clampNumber(p.get('upkeep'), COST_DEFAULTS.upkeep, 0, 200);
  if (p.has('rate')) s.rate = clampNumber(p.get('rate'), COST_DEFAULTS.rate, 0, 100000);
  return s;
}

export function buildCostQuery(input = COST_DEFAULTS) {
  const s = normalizeCostInput(input);
  const q = new URLSearchParams();
  q.set('pages', s.pages);
  if (s.shop) q.set('shop', '1');
  if (s.book) q.set('book', '1');
  q.set('domain', s.domain);
  q.set('mail', String(s.mail));
  q.set('who', s.who);
  q.set('build', String(s.build));
  q.set('upkeep', String(s.upkeep));
  q.set('rate', String(s.rate));
  return `?${q.toString()}`;
}

export function normalizeCostInput(input = {}) {
  const merged = { ...COST_DEFAULTS, ...input };
  return {
    pages: PAGE_VALUES.includes(String(merged.pages)) ? String(merged.pages) : '5',
    shop: !!merged.shop,
    book: !!merged.book,
    domain: merged.domain === 'have' ? 'have' : 'new',
    mail: Math.round(clampNumber(merged.mail, 1, 0, 5)),
    who: WHO_VALUES.includes(String(merged.who)) ? String(merged.who) : 'diy',
    build: clampNumber(merged.build, 10, 0, 2000),
    upkeep: clampNumber(merged.upkeep, 1, 0, 200),
    rate: clampNumber(merged.rate, 300, 0, 100000),
  };
}

function addRange(a, b) { return [a[0] + b[0], a[1] + b[1]]; }
function scaleRange(a, k) { return [Math.round(a[0] * k), Math.round(a[1] * k)]; }

function domainRange(domain) {
  return domain === 'have' ? [0, 0] : [RAND(110), RAND(197)];
}

function emailRange(mail) {
  return [RAND(780) * mail, RAND(1415) * mail];
}

function timeRange(input) {
  return Math.round(RAND(input.rate) * (Number(input.build) + Number(input.upkeep) * 12));
}

function upkeepTimeRange(input) {
  return Math.round(RAND(input.rate) * Number(input.upkeep) * 12);
}

function builderRange(input) {
  const complex = input.shop || input.book;
  let low = complex ? RAND(1393) : 0;
  let high = complex ? RAND(7200) : RAND(3600);
  if (input.pages === 'more') {
    low = Math.max(low, RAND(1393));
    high = Math.max(high, RAND(8500));
  }
  return [low, high];
}

function agencyRange(input) {
  // Explicit fictional demo approximation; default is anchored near the demo table R12,169–R33,069.
  if (input.pages === '5' && !input.shop && !input.book) return [RAND(12059), RAND(32872)];
  let low = RAND(12000), high = RAND(33000);
  if (input.pages === '10') { low += RAND(6000); high += RAND(12000); }
  if (input.pages === '25') { low += RAND(13000); high += RAND(30000); }
  if (input.pages === 'more') { low += RAND(25000); high += RAND(70000); }
  if (input.shop) { low += RAND(12000); high += RAND(35000); }
  if (input.book) { low += RAND(7000); high += RAND(18000); }
  return [low, high];
}

function packageRange(input, domain) {
  const eligible = input.pages === '5' && !input.shop && !input.book;
  const planId = eligible ? cheapestPlanFor({ mail: input.mail, changeMinutes: Math.round(Number(input.upkeep) * 60) }) : null;
  if (!planId) return null;
  const plan = getPlan(planId);
  const d = domainRange(domain);
  return {
    planId,
    firstYear: [plan.yearly.ZAR + d[0], plan.monthly.ZAR * 12 + d[1]],
    ongoing: [plan.yearly.ZAR + d[0], plan.monthly.ZAR * 12 + d[1]],
  };
}

function packageFit(input) {
  const eligibleScope = input.pages === '5' && !input.shop && !input.book;
  const changeMinutes = Math.round(Number(input.upkeep) * 60);
  const rows = PLAN_IDS.map((id) => {
    if (!eligibleScope) {
      return { id, fits: false, reasons: ['Needs a custom quote: packages cover up to 5 pages with no shop or bookings.'], label: 'Needs a quote' };
    }
    const cover = planCovers(id, { mail: input.mail, changeMinutes });
    const plan = getPlan(id);
    const reasons = [];
    if (Number(input.mail) > plan.mailboxes) reasons.push(`needs ${input.mail} mailbox${Number(input.mail) === 1 ? '' : 'es'} (plan has ${plan.mailboxes})`);
    if (changeMinutes > plan.changeMinutes) reasons.push(`needs ${changeMinutes} minutes of changes a month (plan has ${plan.changeMinutes})`);
    return { id, fits: cover.fits, reasons, label: cover.fits ? 'Covers what you picked' : 'Falls short' };
  });
  const bestId = rows.find((r) => r.fits)?.id || null;
  return rows.map((r) => ({ ...r, best: r.id === bestId, label: r.best ? 'Covers what you picked, and the cheapest that does' : r.label }));
}

export function calculateWebsiteCost(rawInput = COST_DEFAULTS) {
  const input = normalizeCostInput(rawInput);
  const domain = domainRange(input.domain);
  const email = emailRange(input.mail);
  const builder = builderRange(input);
  const agency = agencyRange(input);
  const time = timeRange(input);
  const upkeepTime = upkeepTimeRange(input);

  const diyFirst = addRange(addRange(addRange(builder, domain), email), [time, time]);
  const diyOngoing = addRange(addRange(addRange(builder, domain), email), [upkeepTime, upkeepTime]);

  const agencyFirst = addRange(agency, domain);
  const agencyOngoing = addRange(domain, email);

  const pkg = packageRange(input, input.domain);
  const fit = packageFit(input);

  const ways = [
    { id: 'diy', label: 'Build it yourself, your time included', range: diyFirst, chosen: input.who === 'diy' },
    { id: 'designer', label: 'A freelancer or a web agency, once-off', range: agencyFirst, chosen: input.who === 'designer' },
    { id: 'package', label: 'Built for you on one of our packages', range: pkg ? pkg.firstYear : null, chosen: input.who === 'package', quoteOnly: !pkg },
  ];

  let chosen;
  const items = [];
  if (input.who === 'diy') {
    chosen = { id: 'diy', firstYear: diyFirst, ongoing: diyOngoing, quoteOnly: false, planId: null };
    items.push(
      { label: 'Builder plan (fictional), a year', detail: 'Fictional demo range for a site that fits the options above.', range: builder },
      { label: 'Your domain, first year', detail: input.domain === 'have' ? 'Existing domain renewal not included.' : 'Fictional demo range (R110–R197).', range: domain },
      { label: 'Email on your domain', detail: `${input.mail} mailbox${input.mail === 1 ? '' : 'es'} × R780–R1,415 a year (fictional demo).`, range: email },
      { label: 'Your time', detail: `${input.build} build hours + ${input.upkeep} upkeep hours/month × 12, at R${input.rate}/hour.`, range: [time, time] },
    );
  } else if (input.who === 'designer') {
    chosen = { id: 'designer', firstYear: agencyFirst, ongoing: agencyOngoing, quoteOnly: false, planId: null };
    items.push(
      { label: 'Freelancer or agency build', detail: 'Fictional demo approximation; not a real quote.', range: agency },
      { label: 'Your domain, first year', detail: input.domain === 'have' ? 'Existing domain renewal not included.' : 'Fictional demo range.', range: domain },
    );
  } else {
    chosen = pkg
      ? { id: 'package', firstYear: pkg.firstYear, ongoing: pkg.ongoing, quoteOnly: false, planId: pkg.planId }
      : { id: 'package', firstYear: null, ongoing: null, quoteOnly: true, planId: null };
  }

  const quoteReasons = [];
  if (input.pages !== '5') quoteReasons.push('more than 5 pages');
  if (input.shop) quoteReasons.push('online shop');
  if (input.book) quoteReasons.push('online bookings');
  if (!quoteReasons.length && !pkg) quoteReasons.push('mailboxes or change time exceed all four packages');

  return {
    input,
    chosen,
    ways,
    packageFit: fit,
    quoteOnly: chosen.quoteOnly,
    quoteReasons,
    items,
    firstYear: chosen.firstYear,
    ongoing: chosen.ongoing,
    display: {
      firstYear: chosen.firstYear ? `${formatMoney(chosen.firstYear[0])} to ${formatMoney(chosen.firstYear[1])}` : 'Custom quote',
      ongoing: chosen.ongoing ? `${formatMoney(chosen.ongoing[0])} to ${formatMoney(chosen.ongoing[1])}` : 'Priced on your brief',
    },
    assumptions: 'Illustrative fictional figures — not real vendor prices. Demo estimate using the illustrative demo table (fictional, 29 Dec 2026 snapshot); builder, provider and agency amounts are fictional local fixtures. No quotation, no live exchange rate, and no guarantee.',
  };
}

export function costCitation() {
  return 'Position Xero (2026). Website Cost Calculator South Africa — illustrative fictional demo figures (fictional, 29 Dec 2026 snapshot), not real vendor prices; fictional approximation for local evaluation. No live commercial offer.';
}

export const COST_FAQ = [
  { q: 'Is this a real quotation?', a: 'No. It is a local demonstration calculator. The ranges illustrate how choices change a first-year budget; they are not an offer, and no details leave this browser.' },
  { q: 'Why does the yearly cost differ from the first year?', a: 'The first year includes setup time and a new domain where selected. Later years usually drop build hours and include renewal, email and ongoing change time.' },
  { q: 'When do I need a custom quote?', a: 'Online shops, online bookings, more than five pages, or mailbox/change requirements beyond Full House need a tailored proposal.' },
  { q: 'How are the monthly packages compared?', a: 'The calculator checks each package’s mailbox and monthly change allowance. It only shows a package as a fit when it covers what you picked.' },
];
