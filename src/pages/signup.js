import {
  PLAN_LIST, getPlan, parseSignupQuery, buildSignupQuery, formatMoney, cycleAmount, planCovers,
} from '../lib/pricing.js';
import { validateSignup, isEmail, isPhone } from '../lib/forms.js';
import { processMockPayment, makeIdempotencyKey } from '../lib/demo-service.js';
import { loadSignupDraft, saveSignupDraft, clearSignupDraft, saveLastOrder } from '../lib/prefs.js';
import { esc, icon, ext, sectionBlock, pageHero, field, errorSummary } from '../ui.js';
import { SNAPSHOT } from '../content.js';

function planOptions(state) {
  return PLAN_LIST.map((p) => `
    <label class="plan-option${state.planId === p.id ? ' is-selected' : ''}">
      <input type="radio" name="package" value="${p.id}"${state.planId === p.id ? ' checked' : ''}>
      <span class="plan-option-body">
        <span class="plan-option-top"><strong>${esc(p.name)}</strong>${p.recommended ? '<em>Recommended</em>' : ''}</span>
        <span class="plan-option-price">${formatMoney(p[state.billing][state.currency], state.currency)} <small>/${state.billing === 'yearly' ? 'year' : 'month'}</small></span>
        <span class="plan-option-summary">${esc(p.summary)}</span>
      </span>
    </label>`).join('');
}

function summaryHtml(state) {
  const plan = getPlan(state.planId);
  const amount = cycleAmount(state.planId, state.billing, state.currency);
  const monthlyEquivalent = state.billing === 'yearly' ? plan.yearly[state.currency] / 11 : plan.monthly[state.currency];
  return `
    <p class="eyebrow">Your selection</p>
    <h2 class="summary-plan">${esc(plan.name)}</h2>
    <p class="summary-price"><strong>${formatMoney(amount, state.currency)}</strong><span>/${state.billing === 'yearly' ? 'year' : 'month'}</span></p>
    <p class="summary-note">${state.billing === 'yearly' ? '11 monthly payments for 12 months · one month free.' : 'Month-to-month. Cancel before the next billing date.'} ${state.billing === 'yearly' ? `Approx. ${formatMoney(monthlyEquivalent, state.currency)} a month.` : ''}</p>
    <ul class="tick-list">${plan.features.map((f) => `<li>${icon('check')}<span>${esc(f)}</span></li>`).join('')}</ul>
    <p class="micro-note">Reference snapshot ${SNAPSHOT}. Demo checkout — no card details, no charge.</p>`;
}

export function renderSignup(ctx) {
  const draft = loadSignupDraft() || {};
  const state = parseSignupQuery(ctx.query, { currency: ctx.currency });
  const plan = getPlan(state.planId);
  const body = `
  ${pageHero({
    eyebrow: 'Sign up', crumbs: [['/home', 'Home'], ['/packages', 'Packages'], ['/sign-up', 'Sign up']], klass: 'signup-hero',
    title: 'Sign up for your website', lede: 'Pick your package, agree to the terms and pay by card. Then send us your details, and your website goes live within 7 days of us getting them.',
    extra: `<div class="guard-note signup-guard-note" role="note">${icon('lock')}<p><strong>No real card payment here.</strong> In the real sign-up, Paystack handles the card; your card details never reach us. No fixed term: cancel any time with 30 days’ notice.</p></div>`,
  }) }
  <section class="section band-paper signup-section">
    <div class="wrap signup-grid">
      <div class="signup-main">
        <div class="outside-sa">
          <h2>Signing up from outside South Africa?</h2>
          <p>Card sign-up on this page charges in South African rand, for businesses in South Africa. Outside South Africa, WhatsApp us and we set up your billing in US dollars.</p>
          <div class="hero-actions">${ext('https://wa.me/27662412155?text=Hi%20Position%20Xero%2C%20I%27m%20outside%20South%20Africa%20and%20would%20like%20to%20sign%20up.', `${icon('wa')}<span>WhatsApp us</span>`, 'btn btn-yellow')}</div>
        </div>
        <div id="signup-fallback-note" class="inline-notice" role="status" ${state.warnings.length ? '' : 'hidden'}>${state.planId === 'minimum' && state.warnings.length ? 'If a package link was missing or invalid, we selected Minimum so your quote stays valid.' : ''}</div>
        <form id="signup-form" novalidate>
          <fieldset class="form-section">
            <legend><span>1</span> Choose your package</legend>
            <div class="plan-options" id="plan-options">${planOptions(state)}</div>
            <div class="form-row two">
              <div class="field"><span class="field-label">Billing</span><div class="segmented segmented--radio" role="radiogroup" aria-label="Billing period">
                <label class="seg-radio"><input type="radio" name="billing" value="monthly"${state.billing === 'monthly' ? ' checked' : ''}><span>Monthly</span></label>
                <label class="seg-radio"><input type="radio" name="billing" value="yearly"${state.billing === 'yearly' ? ' checked' : ''}><span>Yearly · 1 month free</span></label>
              </div></div>
              <div class="field"><span class="field-label">Demo market &amp; currency</span><div class="segmented segmented--radio" role="radiogroup" aria-label="Demo currency">
                <label class="seg-radio"><input type="radio" name="currency" value="ZAR"${state.currency === 'ZAR' ? ' checked' : ''}><span>South Africa · ZAR</span></label>
                <label class="seg-radio"><input type="radio" name="currency" value="USD"${state.currency === 'USD' ? ' checked' : ''}><span>Outside SA · USD</span></label>
              </div></div>
            </div>
            <p class="field-hint">USD is a labelled demo fixture from a USD-locale observation. We do not use location permission, IP lookup or live exchange rates.</p>
          </fieldset>

          <fieldset class="form-section">
            <legend><span>2</span> You and your business</legend>
            <div class="form-row two">
              ${field({ id: 'su-business', name: 'business', label: 'Business name', value: draft.business || '', required: true, autocomplete: 'organization', placeholder: 'Demo Plumbing Co.' })}
              ${field({ id: 'su-name', name: 'name', label: 'Your full name', value: draft.name || '', required: true, autocomplete: 'name', placeholder: 'Alex Example' })}
            </div>
            <div class="form-row two">
              ${field({ id: 'su-cell', name: 'cell', label: 'Cell or WhatsApp number', type: 'tel', value: draft.cell || '', required: true, autocomplete: 'tel', placeholder: '+27 00 000 0000', hint: 'Use a synthetic demo number; the mock adapter only checks format.' })}
              ${field({ id: 'su-email', name: 'email', label: 'Email', type: 'email', value: draft.email || '', required: true, autocomplete: 'email', placeholder: 'alex@example.test' })}
            </div>
            <label class="check-field"><input type="checkbox" name="agree"${draft.agree ? ' checked' : ''}><span>I agree to the demo <a href="/subscription-agreement" data-legal-link="subscription">subscription agreement</a>, <a href="/terms" data-legal-link="terms">terms</a> and <a href="/privacy" data-legal-link="privacy">privacy summary</a>. I understand this is a recruitment demo and no real contract or payment is created.</span></label>
            <p class="field-error" id="agree-error" hidden></p>
            <div id="signup-error-summary">${errorSummary({})}</div>
          </fieldset>

          <div class="form-actions">
            <button class="btn btn-primary btn-lg" type="submit" id="signup-submit">Continue to demo payment ${icon('arrow')}</button>
            <a class="btn btn-ghost" href="/packages">Back to packages</a>
          </div>
          <p class="demo-note">Demo payment — no charge. No card fields are requested and no details are transmitted.</p>
        </form>
      </div>
      <aside class="order-summary" aria-label="Package summary">
        <div id="signup-summary">${summaryHtml(state)}</div>
        <div class="summary-trust"><span>${icon('check')} Secure demo flow</span><span>${icon('check')} Draft kept in this tab</span><span>${icon('check')} No real transaction</span></div>
      </aside>
    </div>
  </section>

  <section class="section band-white signup-steps">
    <div class="wrap three-col">
      <article class="stack-card"><h3>1. Choose and sign up</h3><p>Select your package, billing and market. The summary updates before you continue.</p></article>
      <article class="stack-card"><h3>2. Complete the demo payment</h3><p>Choose success, simulated failure or cancel. Only success creates a synthetic receipt.</p></article>
      <article class="stack-card"><h3>3. Tell us about your business</h3><p>Continue to the onboarding questionnaire. Everything stays local to this browser tab.</p></article>
    </div>
  </section>

  <dialog class="demo-dialog" id="checkout-dialog" aria-labelledby="checkout-title">
    <div class="dialog-body" id="checkout-body"></div>
  </dialog>
  `;
  return { title: 'Sign up for a website package', description: 'Demo sign-up and simulated payment flow for Position Xero packages.', body, initial: state, draft };
}

export function mountSignup(root, ctx) {
  const state = parseSignupQuery(ctx.query, { currency: ctx.currency });
  const savedDraft = loadSignupDraft() || {};
  const form = root.querySelector('#signup-form');
  const dialog = root.querySelector('#checkout-dialog');
  const checkoutBody = root.querySelector('#checkout-body');
  let idempotencyKey = null;
  let receipt = null;
  let busy = false;

  const value = (name) => {
    const el = form.elements[name];
    if (!el) return '';
    if (el instanceof RadioNodeList) return el.value;
    return el.type === 'checkbox' ? el.checked : el.value;
  };
  const collect = () => ({ business: value('business').trim(), name: value('name').trim(), cell: value('cell').trim(), email: value('email').trim(), agree: !!value('agree') });
  const setDraft = () => saveSignupDraft({ ...collect(), planId: state.planId, billing: state.billing, currency: state.currency });
  const syncUrl = (replace = false) => {
    const qs = '/sign-up' + buildSignupQuery({ planId: state.planId, billing: state.billing, currency: state.currency });
    if (location.pathname + location.search !== qs) history[replace ? 'replaceState' : 'pushState']({ demo: true }, '', qs);
  };
  const refresh = () => {
    root.querySelector('#signup-summary').innerHTML = summaryHtml({ ...state });
    root.querySelectorAll('.plan-option').forEach((el) => el.classList.toggle('is-selected', el.querySelector('input[name=package]').checked));
    const legalBase = Object.fromEntries([...root.querySelectorAll('[data-legal-link]')].map((a) => [a.dataset.legalLink, a.getAttribute('href')]));
    const returnQs = buildSignupQuery({ planId: state.planId, billing: state.billing, currency: state.currency });
    root.querySelectorAll('[data-legal-link]').forEach((a) => {
      const target = { subscription: '/subscription-agreement', terms: '/terms', privacy: '/privacy' }[a.dataset.legalLink];
      a.setAttribute('href', `${target}?from=sign-up&return=${encodeURIComponent(returnQs)}`);
    });
    setDraft();
    ctx.packagesCurrency = state.currency;
    ctx.setCurrency(state.currency);
  };

  // Canonicalise missing / invalid query values without adding a history entry.
  const canonical = buildSignupQuery({ planId: state.planId, billing: state.billing, currency: state.currency });
  if (location.search !== canonical) history.replaceState({ demo: true }, '', `/sign-up${canonical}`);
  if (state.warnings.length) {
    const note = root.querySelector('#signup-fallback-note');
    note.hidden = false;
    note.textContent = state.warnings.join(' ');
  }

  form.addEventListener('change', (e) => {
    if (e.target.name === 'package') state.planId = e.target.value;
    if (e.target.name === 'billing') state.billing = e.target.value;
    if (e.target.name === 'currency') state.currency = e.target.value;
    if (['package', 'billing', 'currency'].includes(e.target.name)) {
      syncUrl(false);
      refresh();
    }
  });
  form.addEventListener('input', (e) => {
    if (['business', 'name', 'cell', 'email', 'agree'].includes(e.target.name)) {
      setDraft();
      const err = e.target.closest('.field')?.querySelector('.field-error');
      if (err) { err.remove(); e.target.removeAttribute('aria-invalid'); }
    }
  });

  const showErrors = (errors) => {
    form.querySelectorAll('.field-error.dynamic').forEach((p) => p.remove());
    form.querySelectorAll('[aria-invalid="true"]').forEach((el) => el.removeAttribute('aria-invalid'));
    const agreeError = root.querySelector('#agree-error'); agreeError.hidden = true; agreeError.textContent = '';
    const summary = root.querySelector('#signup-error-summary');
    summary.innerHTML = errorSummary(errors, 'signup-errors');
    if (Object.keys(errors).length) {
      const map = { business: 'su-business', name: 'su-name', cell: 'su-cell', email: 'su-email' };
      for (const [key, msg] of Object.entries(errors)) {
        if (key === 'agree') {
          agreeError.hidden = false; agreeError.textContent = msg;
          form.elements.agree.setAttribute('aria-invalid', 'true');
        } else {
          const input = form.elements[map[key]];
          if (input) {
            input.setAttribute('aria-invalid', 'true');
            input.insertAdjacentHTML('afterend', `<p class="field-error dynamic" id="${map[key]}-error">${esc(msg)}</p>`);
          }
        }
      }
      root.querySelector('#signup-errors')?.focus();
    }
  };

  const openCheckout = () => {
    const plan = getPlan(state.planId);
    const amount = cycleAmount(state.planId, state.billing, state.currency);
    idempotencyKey = makeIdempotencyKey('signup');
    receipt = null;
    checkoutBody.innerHTML = `
      <div class="dialog-head"><div><p class="eyebrow">Demo checkout</p><h2 id="checkout-title">Confirm your demo order</h2></div><button type="button" class="icon-btn" data-close-dialog aria-label="Close checkout">${icon('close')}</button></div>
      <p class="demo-payment-banner"><strong>Demo payment — no charge</strong><span>No card details. No payment provider. Nothing leaves this browser.</span></p>
      <dl class="order-lines">
        <div><dt>Package</dt><dd>${esc(plan.name)}</dd></div>
        <div><dt>Billing</dt><dd>${state.billing === 'yearly' ? 'Yearly · 11 months for 12' : 'Monthly'}</dd></div>
        <div><dt>Currency</dt><dd>${state.currency} ${state.currency === 'ZAR' ? '· South Africa' : '· Outside SA demo market'}</dd></div>
        <div class="order-total"><dt>Demo total</dt><dd>${formatMoney(amount, state.currency)}</dd></div>
      </dl>
      <fieldset class="form-section outcome-fieldset"><legend>Choose the simulated outcome</legend>
        <label class="radio-line"><input type="radio" name="paymentOutcome" value="success" checked><span><strong>Payment succeeds</strong><small>Create a synthetic receipt and continue to onboarding.</small></span></label>
        <label class="radio-line"><input type="radio" name="paymentOutcome" value="failure"><span><strong>Simulate a failure</strong><small>No receipt; retry is available.</small></span></label>
        <label class="radio-line"><input type="radio" name="paymentOutcome" value="cancel"><span><strong>Cancel payment</strong><small>Return without creating a transaction.</small></span></label>
      </fieldset>
      <div id="payment-result" role="status" aria-live="polite"></div>
      <div class="dialog-actions"><button class="btn btn-ghost" type="button" data-close-dialog>Back to details</button><button class="btn btn-primary btn-lg" type="button" id="run-demo-payment">Run demo payment ${icon('arrow')}</button></div>`;
    checkoutBody.querySelectorAll('[data-close-dialog]').forEach((b) => b.addEventListener('click', () => dialog.close()));
    checkoutBody.querySelector('#run-demo-payment').addEventListener('click', runPayment);
    if (typeof dialog.showModal === 'function') dialog.showModal(); else dialog.setAttribute('open', '');
  };

  const runPayment = async () => {
    if (busy) return;
    busy = true;
    const btn = checkoutBody.querySelector('#run-demo-payment');
    const outcome = checkoutBody.querySelector('input[name=paymentOutcome]:checked')?.value || 'success';
    const resultBox = checkoutBody.querySelector('#payment-result');
    btn.disabled = true; btn.textContent = 'Simulating…';
    resultBox.innerHTML = '<p class="inline-status">Running local demo adapter…</p>';
    const amountMinor = cycleAmount(state.planId, state.billing, state.currency);
    const plan = getPlan(state.planId);
    const result = await processMockPayment({ idempotencyKey, planId: state.planId, billing: state.billing, currency: state.currency, amountMinor, outcome });
    busy = false;
    btn.disabled = false;
    if (result.ok) {
      receipt = result;
      const customer = collect();
      saveLastOrder({ ...result, planId: state.planId, business: customer.business, name: customer.name, cell: customer.cell, email: customer.email });
      clearSignupDraft();
      checkoutBody.innerHTML = `
        <div class="dialog-head"><div><p class="eyebrow">Demo receipt</p><h2 id="checkout-title">You’re signed up — in demo mode</h2></div><button type="button" class="icon-btn" data-close-dialog aria-label="Close receipt">${icon('close')}</button></div>
        <div class="receipt-card" id="demo-receipt">
          <p class="receipt-mark">${icon('check')} Demo payment complete — no charge</p>
          <dl class="order-lines">
            <div><dt>Reference</dt><dd id="receipt-reference">${esc(result.reference)}</dd></div>
            <div><dt>Package</dt><dd>${esc(plan.name)} · ${state.billing === 'yearly' ? 'Yearly' : 'Monthly'}</dd></div>
            <div><dt>Demo total</dt><dd>${formatMoney(amountMinor, state.currency)}</dd></div>
            <div><dt>Business</dt><dd>${esc(customer.business)}</dd></div>
            <div><dt>Contact</dt><dd>${esc(customer.name)} · ${esc(customer.email)}</dd></div>
          </dl>
          <p>${esc(result.message)} ${result.duplicate ? 'This reference was reused — no duplicate transaction was created.' : ''}</p>
        </div>
        <div class="dialog-actions"><a class="btn btn-ghost" href="/packages" data-close-dialog>Back to packages</a><a class="btn btn-primary btn-lg" id="continue-onboarding" href="/get-started?package=${encodeURIComponent(state.planId)}&billing=${encodeURIComponent(state.billing)}&currency=${encodeURIComponent(state.currency)}">Continue to onboarding ${icon('arrow')}</a></div>`;
      checkoutBody.querySelectorAll('[data-close-dialog]').forEach((b) => b.addEventListener('click', () => dialog.close()));
    } else {
      resultBox.innerHTML = `<div class="inline-status inline-status--${result.status === 'cancelled' ? 'warn' : 'error'}" role="alert"><strong>${result.status === 'cancelled' ? 'Cancelled' : 'Payment failed'}</strong><p>${esc(result.message)}</p></div>`;
      btn.textContent = result.status === 'cancelled' ? 'Restart demo payment' : 'Retry demo payment';
    }
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = collect();
    const errors = validateSignup(data);
    showErrors(errors);
    if (Object.keys(errors).length) return;
    setDraft();
    openCheckout();
  });
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
  refresh();
}
