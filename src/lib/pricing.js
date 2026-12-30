export const PLAN_IDS = ['minimum', 'standard', 'growth', 'full-house'];
export const CURRENCIES = ['ZAR', 'USD'];

/**
 * Amounts are integer minor units (cents) from an illustrative demo table
 * (fictional, 29 Dec 2026 snapshot). ZAR yearly = monthly x 11. USD values are
 * an illustrative fictitious demo conversion fixture; no live exchange-rate
 * lookup is performed.
 */
export const PLANS = {
  minimum: {
    id: 'minimum', name: 'Minimum', recommended: false,
    monthly: { ZAR: 49900, USD: 4990 },
    yearly: { ZAR: 548900, USD: 54890 },
    mailboxes: 1, changeMinutes: 30, blogPosts: 0,
    summary: 'Your website, built and looked after.',
    features: ['Website built in code, up to 5 pages', 'Hosting and maintenance included', '1 business mailbox', 'Up to 30 minutes of changes a month', 'Business profile set up'],
  },
  standard: {
    id: 'standard', name: 'Standard', recommended: true,
    monthly: { ZAR: 99900, USD: 9990 },
    yearly: { ZAR: 1098900, USD: 109890 },
    mailboxes: 2, changeMinutes: 60, blogPosts: 2,
    summary: 'Plus on-site SEO, blog posts and a managed business profile.',
    features: ['Everything in Minimum', 'On-site SEO and business profile management', '2 blog posts a month', '2 business mailboxes', 'Up to 1 hour of changes a month', 'Monthly report'],
  },
  growth: {
    id: 'growth', name: 'Growth', recommended: false,
    monthly: { ZAR: 149900, USD: 14990 },
    yearly: { ZAR: 1648900, USD: 164890 },
    mailboxes: 3, changeMinutes: 120, blogPosts: 4,
    summary: 'Plus call tracking, reviews and directory listings.',
    features: ['Everything in Standard', '4 blog posts a month', 'Call, message and form tracking', 'Review-request kit', '10 directory listings', '3 business mailboxes', 'Up to 2 hours of changes a month'],
  },
  'full-house': {
    id: 'full-house', name: 'Full House', recommended: false,
    monthly: { ZAR: 499900, USD: 49990 },
    yearly: { ZAR: 5498900, USD: 549890 },
    mailboxes: 5, changeMinutes: 240, blogPosts: 8,
    summary: 'Plus full SEO, local pages and same-day changes.',
    features: ['Everything in Growth', 'Full SEO for one local business website', '8 blog posts a month', 'Heatmap improvements', 'Local landing pages', '5 business mailboxes', 'Up to 4 hours of changes a month'],
  },
};

export const PLAN_LIST = PLAN_IDS.map((id) => PLANS[id]);

export function getPlan(id) {
  return PLANS[normalizePlanId(id)] || PLANS.minimum;
}

export function normalizeCurrency(value) {
  const v = String(value || '').toUpperCase();
  return CURRENCIES.includes(v) ? v : null;
}

export function normalizeBilling(value) {
  const v = String(value || '').toLowerCase();
  return v === 'yearly' || v === 'annual' ? 'yearly' : v === 'monthly' ? 'monthly' : null;
}

export function normalizePlanId(value) {
  const v = String(value || '').toLowerCase();
  if (PLAN_IDS.includes(v)) return v;
  if (v === 'full' || v === 'fullhouse' || v === 'full_house') return 'full-house';
  return null;
}

export function formatMoney(minor, currency = 'ZAR') {
  const cur = normalizeCurrency(currency) || 'ZAR';
  const amount = Number.isFinite(Number(minor)) ? Number(minor) : 0;
  if (cur === 'USD') {
    return `$${(amount / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }
  return `R${(amount / 100).toLocaleString('en-US', { maximumFractionDigits: 0 })}`;
}

export function cycleAmount(planId, billing, currency) {
  const plan = getPlan(planId);
  const bill = normalizeBilling(billing) || 'monthly';
  const cur = normalizeCurrency(currency) || 'ZAR';
  return plan[bill][cur];
}

export function cycleLabel(billing) {
  return normalizeBilling(billing) === 'yearly' ? 'year' : 'month';
}

export function yearlyValue(planId, currency) {
  const plan = getPlan(planId);
  return plan.yearly[normalizeCurrency(currency) || 'ZAR'];
}

export function parseSignupQuery(search, defaults = {}) {
  const params = new URLSearchParams(search || '');
  const warnings = [];
  let planId = normalizePlanId(params.get('package'));
  if (!planId) {
    planId = normalizePlanId(defaults.package) || 'minimum';
    if (params.has('package')) warnings.push('Unknown package value; using minimum.');
    else warnings.push('No package selected; using minimum.');
  }
  let billing = normalizeBilling(params.get('billing'));
  if (!billing) {
    billing = normalizeBilling(defaults.billing) || 'monthly';
    if (params.has('billing')) warnings.push('Unknown billing value; using monthly.');
  }
  let currency = normalizeCurrency(params.get('currency'));
  if (!currency) currency = normalizeCurrency(defaults.currency) || 'ZAR';
  return { planId, billing, currency, warnings };
}

export function buildSignupQuery({ planId, billing, currency }) {
  const q = new URLSearchParams();
  q.set('package', normalizePlanId(planId) || 'minimum');
  q.set('billing', normalizeBilling(billing) || 'monthly');
  if (currency) q.set('currency', normalizeCurrency(currency) || 'ZAR');
  return `?${q.toString()}`;
}

export function signupUrl({ planId = 'minimum', billing = 'monthly', currency } = {}) {
  return `/sign-up${buildSignupQuery({ planId, billing, currency })}`;
}

export function planCovers(planId, { mail = 1, changeMinutes = 60 } = {}) {
  const plan = getPlan(planId);
  const reasons = [];
  if (Number(mail) > plan.mailboxes) reasons.push(`needs ${mail} mailboxes (plan has ${plan.mailboxes})`);
  if (Number(changeMinutes) > plan.changeMinutes) reasons.push(`needs ${changeMinutes} minutes of changes (plan has ${plan.changeMinutes})`);
  return { fits: reasons.length === 0, reasons };
}

export function cheapestPlanFor({ mail = 1, changeMinutes = 60 } = {}) {
  for (const id of PLAN_IDS) {
    if (planCovers(id, { mail, changeMinutes }).fits) return id;
  }
  return null;
}

export const PACKAGE_FEATURE_ROWS = [
  ['Website built in code', true, true, true, true],
  ['Up to 5 pages', true, true, true, true],
  ['Hosting and maintenance', true, true, true, true],
  ['Words written for you', true, true, true, true],
  ['Business mailboxes', '1', '2', '3', '5'],
  ['Monthly changes', '30 min', '1 hour', '2 hours', '4 hours'],
  ['Blog posts a month', '0', '2', '4', '8'],
  ['On-site SEO', false, true, true, true],
  ['Business profile managed', false, true, true, true],
  ['Call, message and form tracking', false, false, true, true],
  ['Review-request kit', false, false, true, true],
  ['Directory listings', false, false, '10', '10+'],
  ['Full SEO and local pages', false, false, false, true],
  ['Same-day changes', false, false, false, true],
];

export const PACKAGE_FAQS = [
  { q: 'Do I own my website?', a: 'Yes. The content, domain, and the site files we create for you are yours. The monthly fee covers hosting, maintenance, and the work included in your plan.' },
  { q: 'Is there a contract?', a: 'The monthly packages are month-to-month. You can cancel by giving reasonable written notice before your next billing date.' },
  { q: 'Why is the build free?', a: 'The build is included because we look after hosting, maintenance, and improvements on an ongoing monthly basis. The monthly fee starts once your site is ready to go live.' },
  { q: 'What happens if I leave?', a: 'We hand over your domain and the website files, and remove our hosting. There is no 12-month lock-in and no exit penalty.' },
  { q: 'Can I pay yearly?', a: 'Yes. Yearly billing costs 11 monthly payments and gives you 12 months of service — one month free.' },
  { q: 'Do prices include VAT?', a: 'Unless stated otherwise, prices are illustrative demo prices from a fictional table (29 Dec 2026 snapshot). VAT treatment depends on the supplier and your location; this demo does not issue a tax invoice.' },
];
