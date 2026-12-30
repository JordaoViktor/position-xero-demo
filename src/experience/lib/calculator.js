// Pure math for the immersive "Illustrative enquiry calculator" chapter.
// Numbers describe a made-up funnel model for a recruitment demo; they are not
// forecasts, offers or claims about any real business.

export const ENQUIRY_LIMITS = Object.freeze({
  visitors: { min: 0, max: 1000000, step: 50 },
  conversionRate: { min: 0, max: 25, step: 0.1 },
  jobValue: { min: 0, max: 1000000, step: 100 },
});

export const ENQUIRY_DEFAULTS = Object.freeze({
  visitors: 1200,
  conversionRate: 2.5,
  jobValue: 4500,
});

function toFinite(value, fallback) {
  const number = typeof value === 'string' && value.trim() === '' ? Number.NaN : Number(value);
  return Number.isFinite(number) ? number : fallback;
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

/** Coerce raw form input into safe, bounded numbers. */
export function normalizeEnquiryInput(raw = {}) {
  const input = raw && typeof raw === 'object' ? raw : {};
  return {
    visitors: clamp(toFinite(input.visitors, ENQUIRY_DEFAULTS.visitors), ENQUIRY_LIMITS.visitors.min, ENQUIRY_LIMITS.visitors.max),
    conversionRate: clamp(toFinite(input.conversionRate, ENQUIRY_DEFAULTS.conversionRate), ENQUIRY_LIMITS.conversionRate.min, ENQUIRY_LIMITS.conversionRate.max),
    jobValue: clamp(toFinite(input.jobValue, ENQUIRY_DEFAULTS.jobValue), ENQUIRY_LIMITS.jobValue.min, ENQUIRY_LIMITS.jobValue.max),
  };
}

/** Parse the calculator inputs from a query string (used for deterministic demos/tests). */
export function parseEnquiryQuery(search = '') {
  const params = new URLSearchParams(String(search).replace(/^\?/, ''));
  // Accept the immersive page's own prefix (exp_) to avoid clashing with SPA params.
  const pick = (key) => params.get(`exp_${key}`) ?? params.get(key) ?? undefined;
  return normalizeEnquiryInput({
    visitors: pick('visitors'),
    conversionRate: pick('rate'),
    jobValue: pick('value'),
  });
}

/** Build a query string fragment for the calculator inputs. */
export function buildEnquiryQuery(raw = {}) {
  const input = normalizeEnquiryInput(raw);
  const params = new URLSearchParams();
  params.set('exp_visitors', String(input.visitors));
  params.set('exp_rate', String(input.conversionRate));
  params.set('exp_value', String(input.jobValue));
  return params.toString();
}

/**
 * Illustrative monthly/yearly funnel model:
 *   enquiries = visitors × conversionRate / 100
 *   value     = enquiries × average job value
 */
export function calculateEnquiryOpportunity(raw = {}) {
  const input = normalizeEnquiryInput(raw);
  const monthlyEnquiries = input.visitors * (input.conversionRate / 100);
  const annualEnquiries = monthlyEnquiries * 12;
  const monthlyValue = monthlyEnquiries * input.jobValue;
  const annualValue = monthlyValue * 12;

  return {
    input,
    monthlyEnquiries: Math.round(monthlyEnquiries * 10) / 10,
    annualEnquiries: Math.round(annualEnquiries),
    monthlyValue: Math.round(monthlyValue),
    annualValue: Math.round(annualValue),
    simulated: true,
  };
}

/** Small currency formatter shared by the UI and tests. */
export function formatEnquiryCurrency(value, currency = 'ZAR', locale = undefined) {
  const amount = Number.isFinite(Number(value)) ? Number(value) : 0;
  const code = String(currency || 'ZAR').toUpperCase() === 'USD' ? 'USD' : 'ZAR';
  const tag = locale || (code === 'USD' ? 'en-US' : 'en-ZA');
  try {
    return new Intl.NumberFormat(tag, {
      style: 'currency',
      currency: code,
      maximumFractionDigits: 0,
    }).format(amount);
  } catch {
    return `${code} ${Math.round(amount)}`;
  }
}

/** Small number formatter for enquiry counts (up to one decimal). */
export function formatEnquiryCount(value) {
  const amount = Number.isFinite(Number(value)) ? Number(value) : 0;
  return new Intl.NumberFormat('en-US', { maximumFractionDigits: 1 }).format(amount);
}
