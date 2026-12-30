import {
  ENQUIRY_DEFAULTS,
  ENQUIRY_LIMITS,
  normalizeEnquiryInput,
  calculateEnquiryOpportunity,
  formatEnquiryCurrency,
  formatEnquiryCount,
} from '../lib/calculator.js';
import { getCurrency } from '../../lib/prefs.js';

const FIELDS = [
  {
    key: 'visitors',
    dataKey: 'visitors',
    param: 'exp_visitors',
    inputId: 'exp-calc-visitors',
    rangeId: 'exp-calc-visitors-range',
    label: 'Monthly visitors',
    rangeLabel: 'Monthly visitors slider',
    hint: '0–1,000,000 visitors',
    inputMode: 'numeric',
  },
  {
    key: 'conversionRate',
    dataKey: 'rate',
    param: 'exp_rate',
    inputId: 'exp-calc-rate',
    rangeId: 'exp-calc-rate-range',
    label: 'Enquiry conversion rate (%)',
    rangeLabel: 'Enquiry conversion rate slider',
    hint: '0–25% of visitors',
    inputMode: 'decimal',
  },
  {
    key: 'jobValue',
    dataKey: 'value',
    param: 'exp_value',
    inputId: 'exp-calc-value',
    rangeId: 'exp-calc-value-range',
    label: 'Average job value',
    rangeLabel: 'Average job value slider',
    hint: '0–1,000,000 per job',
    inputMode: 'numeric',
  },
];

const OUTPUTS = [
  { key: 'enquiries', id: 'exp-calc-enquiries', label: 'Illustrative enquiries / month' },
  { key: 'monthly', id: 'exp-calc-monthly', label: 'Illustrative value / month' },
  { key: 'annual', id: 'exp-calc-annual', label: 'Illustrative value / year' },
];

function createElement(tag, attrs = {}, text) {
  const node = document.createElement(tag);
  for (const [name, value] of Object.entries(attrs)) {
    if (value === undefined || value === null || value === false) continue;
    node.setAttribute(name, String(value));
  }
  if (text !== undefined) node.textContent = text;
  return node;
}

function buildField(field, value, limits) {
  const wrap = createElement('div', { class: 'exp-calc-field' });
  const label = createElement('label', { class: 'exp-calc-label', for: field.inputId }, field.label);
  const row = createElement('div', { class: 'exp-calc-input-row' });
  const number = createElement('input', {
    class: 'exp-calc-input',
    type: 'number',
    id: field.inputId,
    name: field.dataKey,
    min: limits.min,
    max: limits.max,
    step: limits.step,
    inputmode: field.inputMode,
    autocomplete: 'off',
    'aria-describedby': `${field.inputId}-hint`,
    'data-exp-calc-input': field.dataKey,
    value,
  });
  const range = createElement('input', {
    class: 'exp-calc-range',
    type: 'range',
    id: field.rangeId,
    min: limits.min,
    max: limits.max,
    step: limits.step,
    'aria-label': field.rangeLabel,
    'data-exp-calc-range': field.dataKey,
    value,
  });
  const hint = createElement('p', { class: 'exp-calc-hint', id: `${field.inputId}-hint` }, field.hint);

  row.append(number);
  wrap.append(label, row, range, hint);
  return { wrap, number, range };
}

function buildOutputs() {
  const wrap = createElement('div', {
    class: 'exp-calc-output',
    'aria-live': 'polite',
    'data-exp-calc-outputs': '',
  });
  const outputs = {};

  for (const def of OUTPUTS) {
    const tile = createElement('div', { class: 'exp-calc-tile' });
    const label = createElement('span', { class: 'exp-calc-tile-label' }, def.label);
    const output = createElement('output', {
      class: 'exp-calc-value',
      id: def.id,
      'data-exp-calc-output': def.key,
    });
    tile.append(label, output);
    wrap.append(tile);
    outputs[def.key] = output;
  }

  return { wrap, outputs };
}

/**
 * Mount the DOM "Illustrative enquiry calculator" into a container.
 * @param {Element | null} container
 * @param {{ currency?: string }} [options]
 * @returns {{ destroy: () => void }}
 */
export function mountCalculator(container, { currency } = {}) {
  if (!container) return { destroy() {} };

  const requested = currency || getCurrency();
  const activeCurrency = String(requested || 'ZAR').toUpperCase() === 'USD' ? 'USD' : 'ZAR';
  const search = typeof window !== 'undefined' && window.location ? window.location.search : '';
  const params = new URLSearchParams(search);
  const initial = normalizeEnquiryInput({
    visitors: params.get('exp_visitors') ?? ENQUIRY_DEFAULTS.visitors,
    conversionRate: params.get('exp_rate') ?? ENQUIRY_DEFAULTS.conversionRate,
    jobValue: params.get('exp_value') ?? ENQUIRY_DEFAULTS.jobValue,
  });

  container.replaceChildren();

  const form = createElement('form', { class: 'exp-calc-form', 'data-exp-calculator-form': '', novalidate: '' });
  const fieldsWrap = createElement('div', { class: 'exp-calc-fields' });
  const controls = {};

  for (const field of FIELDS) {
    const built = buildField(field, initial[field.key], ENQUIRY_LIMITS[field.key]);
    controls[field.key] = built;
    fieldsWrap.append(built.wrap);
  }

  const { wrap: outputsWrap, outputs } = buildOutputs();
  const status = createElement(
    'p',
    { class: 'exp-calc-status', 'aria-live': 'polite' },
    `Showing illustrative values in ${activeCurrency} — demo model only.`,
  );

  form.append(fieldsWrap, outputsWrap, status);
  container.append(form);

  const listeners = [];
  const on = (target, type, handler) => {
    target.addEventListener(type, handler);
    listeners.push(() => target.removeEventListener(type, handler));
  };

  const readRaw = () => ({
    visitors: controls.visitors.number.value,
    conversionRate: controls.conversionRate.number.value,
    jobValue: controls.jobValue.number.value,
  });

  const sync = () => {
    const result = calculateEnquiryOpportunity(readRaw());
    for (const field of FIELDS) {
      controls[field.key].range.value = String(result.input[field.key]);
    }
    outputs.enquiries.textContent = formatEnquiryCount(result.monthlyEnquiries);
    outputs.monthly.textContent = formatEnquiryCurrency(result.monthlyValue, activeCurrency);
    outputs.annual.textContent = formatEnquiryCurrency(result.annualValue, activeCurrency);
  };

  for (const field of FIELDS) {
    const { number, range } = controls[field.key];

    on(number, 'input', () => sync());

    on(number, 'change', () => {
      const clamped = normalizeEnquiryInput({ [field.key]: number.value })[field.key];
      number.value = String(clamped);
      sync();
    });

    on(range, 'input', () => {
      number.value = range.value;
      sync();
    });
  }

  on(form, 'submit', (event) => {
    event.preventDefault();
    sync();
  });

  let destroyed = false;
  const destroy = () => {
    if (destroyed) return;
    destroyed = true;
    for (const off of listeners) off();
    listeners.length = 0;
    container.replaceChildren();
  };

  sync();
  return { destroy };
}
