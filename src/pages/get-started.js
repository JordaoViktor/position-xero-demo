import { PLAN_LIST, getPlan, normalizeBilling, normalizeCurrency, buildSignupQuery, formatMoney, cycleAmount } from '../lib/pricing.js';
import { validateOnboarding, isEmail, fileIsPreviewableImage, formatBytes } from '../lib/forms.js';
import { completeMockOnboarding } from '../lib/demo-service.js';
import { loadOnboardingDraft, saveOnboardingDraft, clearOnboardingDraft, loadLastOrder } from '../lib/prefs.js';
import { esc, icon, pageHero, field, errorSummary, sectionBlock, finalCta } from '../ui.js';
import { SNAPSHOT } from '../content.js';

function planSummary(d) {
  const plan = getPlan(d.package || 'minimum');
  const currency = normalizeCurrency(d.currency) || 'ZAR';
  const billing = normalizeBilling(d.billing) || 'monthly';
  return `${plan.name} · ${billing === 'yearly' ? 'Yearly · 11 months for 12' : 'Monthly'} · ${formatMoney(cycleAmount(plan.id, billing, currency), currency)}${billing === 'yearly' ? '/year' : '/month'}`;
}

function radioGroup(name, legend, options, value = '', { required = false, hint = '' } = {}) {
  return `<fieldset class="field radio-group"><legend>${esc(legend)}${required ? ' <span class="req" aria-hidden="true">*</span>' : ''}</legend><div class="radio-options">${options.map((opt) => {
    const [val, label] = Array.isArray(opt) ? opt : [opt, opt];
    return `<label class="radio-pill"><input type="radio" name="${esc(name)}" value="${esc(val)}"${String(value) === String(val) ? ' checked' : ''}${required ? ' required' : ''}><span>${esc(label)}</span></label>`;
  }).join('')}</div>${hint ? `<p class="field-hint">${esc(hint)}</p>` : ''}</fieldset>`;
}

function checkLine(name, label, checked = false) {
  return `<label class="check-field"><input type="checkbox" name="${esc(name)}"${checked ? ' checked' : ''}><span>${label}</span></label>`;
}

export function renderGetStarted(ctx) {
  const order = loadLastOrder() || {};
  const draft = loadOnboardingDraft() || {};
  const query = new URLSearchParams(ctx.query || '');
  const initial = {
    package: (PLAN_LIST.find((p) => p.id === query.get('package'))?.id) || (PLAN_LIST.find((p) => p.id === order.planId)?.id) || (PLAN_LIST.find((p) => p.id === draft.package)?.id) || 'minimum',
    billing: normalizeBilling(query.get('billing')) || normalizeBilling(order.billing) || normalizeBilling(draft.billing) || 'monthly',
    currency: normalizeCurrency(query.get('currency')) || normalizeCurrency(order.currency) || normalizeCurrency(draft.currency) || ctx.currency,
    ...draft,
  };
  initial.package = (PLAN_LIST.find((p) => p.id === query.get('package'))?.id) || draft.package || PLAN_LIST.find((p) => p.id === order.planId)?.id || 'minimum';
  initial.billing = normalizeBilling(query.get('billing')) || draft.billing || normalizeBilling(order.billing) || 'monthly';
  initial.currency = normalizeCurrency(query.get('currency')) || draft.currency || normalizeCurrency(order.currency) || ctx.currency;
  const D = draft;
  const v = (key, fallback = '') => D[key] ?? fallback;

  const body = `
  ${pageHero({
    eyebrow: 'Get started', crumbs: [['/home', 'Home'], ['/packages', 'Packages'], ['/get-started', 'Get started']], klass: 'onboarding-hero',
    title: 'Tell us about your business', lede: 'Your website goes live within 7 days of us getting your details. Fill in what you can; we’ll ask about the rest.',
    extra: `<div class="guard-note onboarding-guard-note" role="note">${icon('lock')}<p><strong>Never type a password into this form.</strong> In a real service, access to your domain, business profile or email would be shared by invite or on a call. This local demo never asks for passwords.</p></div>`,
  }) }
  <section class="section band-paper onboarding-section">
    <div class="wrap onboarding-grid">
      <div class="onboarding-main">
        ${order.reference ? `<div class="inline-notice inline-notice--good" role="status">${icon('check')} Demo order <strong>${esc(order.reference)}</strong> selected: ${esc(getPlan(order.planId).name)}. Your contact details were prefilled from that local receipt.</div>` : ''}
        <div class="onboarding-toolbar"><span id="onboarding-progress-label">Required fields are marked with *</span><button type="button" class="btn btn-ghost btn-sm" id="skip-optional">Skip to the end ${icon('arrow')}</button></div>
        <p class="inline-notice" id="skip-note" role="status" hidden>Optional sections are hidden for a quicker demo. You can show them again.</p>
        <form id="onboarding-form" novalidate>
          <fieldset class="form-section">
            <legend><span>1</span> Your package</legend>
            <p class="onboarding-q">Which package did you choose? <span>Required</span></p>
            <div class="plan-options plan-options--onboarding" id="onboarding-plans">
              ${PLAN_LIST.map((p) => `<label class="plan-option${initial.package === p.id ? ' is-selected' : ''}"><input type="radio" name="package" value="${p.id}"${initial.package === p.id ? ' checked' : ''}><span class="plan-option-body"><span class="plan-option-top"><strong>${esc(p.name)}</strong></span><span class="plan-option-price">${formatMoney(p[initial.billing][initial.currency], initial.currency)} <small>/${initial.billing === 'yearly' ? 'year' : 'month'}</small></span><span class="plan-option-summary">${esc(p.summary)}</span></span></label>`).join('')}
            </div>
            <div class="form-row two">
              ${radioGroup('billing', 'Billing', [['monthly', 'Monthly'], ['yearly', 'Yearly · 11 months for 12']], initial.billing)}
              ${radioGroup('currency', 'Demo market', [['ZAR', 'South Africa · ZAR'], ['USD', 'Outside SA · USD fixture']], initial.currency)}
            </div>
            <p class="field-hint">Change your package here if the demo prefill is not right. <a href="/packages">Compare packages</a>.</p>
          </fieldset>

          <fieldset class="form-section">
            <legend><span>2</span> You and your business <small>must-haves</small></legend>
            <div class="form-row two">
              ${field({ id: 'ob-business', name: 'business', label: 'Business name', value: v('business', order.business || ''), required: true, placeholder: 'Demo Plumbing Co.', autocomplete: 'organization' })}
              ${field({ id: 'ob-contact', name: 'contact', label: 'Your name', value: v('contact', order.name || ''), required: true, placeholder: 'Alex Example', autocomplete: 'name' })}
            </div>
            <div class="form-row three">
              ${field({ id: 'ob-role', name: 'role', label: 'Your role', value: v('role'), placeholder: 'Owner' })}
              ${field({ id: 'ob-cell', name: 'cell', label: 'Cell or messaging number', type: 'tel', value: v('cell', order.cell || ''), required: true, placeholder: '+27 00 000 0000', autocomplete: 'tel' })}
              ${field({ id: 'ob-email', name: 'email', label: 'Email', type: 'email', value: v('email', order.email || ''), required: true, placeholder: 'alex@example.test', autocomplete: 'email' })}
            </div>
            ${field({ id: 'ob-about', name: 'about', label: 'What does your business do?', type: 'textarea', value: v('about'), required: true, placeholder: 'We repair and install…' })}
            <div class="form-row two">
              ${field({ id: 'ob-registeredName', name: 'registeredName', label: 'Registered company name (optional)', value: v('registeredName') })}
              ${field({ id: 'ob-registration', name: 'registration', label: 'Company registration number (optional)', value: v('registration') })}
            </div>
            ${field({ id: 'ob-approver', name: 'approver', label: "Who signs off the website, if it’s not you?", value: v('approver') })}
          </fieldset>

          <div class="optional-section" data-optional>
            <fieldset class="form-section">
              <legend><span>3</span> How customers reach you</legend>
              <div class="form-row three">
                ${field({ id: 'ob-phoneOnSite', name: 'phoneOnSite', label: 'Phone number on the website', type: 'tel', value: v('phoneOnSite') })}
                ${field({ id: 'ob-whatsapp', name: 'whatsapp', label: 'Messaging number for the button', type: 'tel', value: v('whatsapp') })}
                ${field({ id: 'ob-enquiryEmail', name: 'enquiryEmail', label: 'Email for website enquiries', type: 'email', value: v('enquiryEmail') })}
              </div>
              ${radioGroup('served', 'Where are customers served?', [['They come to us', 'They come to us'], ['We go to them', 'We go to them'], ['Both', 'Both']], v('served'))}
              <div class="form-row two">
                ${field({ id: 'ob-premises', name: 'premises', label: 'Premises address', type: 'textarea', value: v('premises') })}
                ${field({ id: 'ob-areas', name: 'areas', label: 'Towns or suburbs you serve', type: 'textarea', value: v('areas') })}
              </div>
              ${field({ id: 'ob-hours', name: 'hours', label: 'Opening hours', type: 'textarea', value: v('hours') })}
            </fieldset>

            <fieldset class="form-section">
              <legend><span>4</span> About the business</legend>
              <div class="form-row two">
                ${field({ id: 'ob-services', name: 'services', label: 'Main services or products', type: 'textarea', value: v('services') })}
                ${field({ id: 'ob-topServices', name: 'topServices', label: 'The 3 you most want more work for', type: 'textarea', value: v('topServices') })}
              </div>
              <div class="form-row two">
                ${field({ id: 'ob-customers', name: 'customers', label: 'Who are your customers?', type: 'textarea', value: v('customers') })}
                ${field({ id: 'ob-different', name: 'different', label: 'What makes you different?', type: 'textarea', value: v('different') })}
              </div>
              <div class="form-row three">
                ${field({ id: 'ob-yearStarted', name: 'yearStarted', label: 'Year you started', value: v('yearStarted') })}
                ${field({ id: 'ob-certifications', name: 'certifications', label: 'Registrations or certifications', value: v('certifications') })}
                ${field({ id: 'ob-prices', name: 'prices', label: 'Prices you want shown', value: v('prices') })}
              </div>
              <div class="form-row two">
                ${field({ id: 'ob-guarantees', name: 'guarantees', label: 'Guarantees you give', type: 'textarea', value: v('guarantees') })}
                ${field({ id: 'ob-reviews', name: 'reviews', label: 'Reviews or testimonials to feature', type: 'textarea', value: v('reviews') })}
              </div>
            </fieldset>

            <fieldset class="form-section">
              <legend><span>5</span> Domain and website</legend>
              ${radioGroup('hasDomain', 'Do you already have a domain?', ['Yes', 'No', 'Not sure'], v('hasDomain'))}
              <div class="form-row three">
                ${field({ id: 'ob-domain', name: 'domain', label: 'If yes: which domain?', value: v('domain'), placeholder: 'yourbusiness.example' })}
                ${field({ id: 'ob-registrar', name: 'registrar', label: 'Who is it registered with?', value: v('registrar') })}
                ${field({ id: 'ob-domainChoice1', name: 'domainChoice1', label: 'If no: first choice', value: v('domainChoice1') })}
              </div>
              <div class="form-row three">
                ${field({ id: 'ob-domainChoice2', name: 'domainChoice2', label: 'Backup 1', value: v('domainChoice2') })}
                ${field({ id: 'ob-domainChoice3', name: 'domainChoice3', label: 'Backup 2', value: v('domainChoice3') })}
                ${radioGroup('hasWebsite', 'Do you have a website?', ['Yes', 'No'], v('hasWebsite'))}
              </div>
              <div class="form-row two">
                ${field({ id: 'ob-currentWebsite', name: 'currentWebsite', label: 'If yes: its address', value: v('currentWebsite') })}
                ${field({ id: 'ob-hostedBy', name: 'hostedBy', label: 'Who built or hosts it?', value: v('hostedBy') })}
              </div>
            </fieldset>

            <fieldset class="form-section">
              <legend><span>6</span> Email</legend>
              ${radioGroup('emailNow', 'Where is business email now?', ['Free webmail', 'A paid productivity suite', 'With our current website host', 'No business email yet'], v('emailNow'))}
              <div class="form-row two">
                ${field({ id: 'ob-emailAddresses', name: 'emailAddresses', label: 'Email addresses you want', value: v('emailAddresses'), placeholder: 'hello@, alex@' })}
                ${field({ id: 'ob-aliases', name: 'aliases', label: 'Aliases you’d like', value: v('aliases'), placeholder: 'info@, sales@' })}
              </div>
            </fieldset>

            <fieldset class="form-section">
              <legend><span>7</span> Look and feel</legend>
              <div class="upload-grid">
                <div class="field"><label for="ob-logo">Your logo (optional)</label><input id="ob-logo" name="logo" type="file" accept="image/png,image/jpeg,image/webp,image/gif"><p class="field-hint">PNG, JPG, WebP or GIF up to 3MB. Previewed locally; never uploaded.</p><div class="upload-preview" id="logo-preview" aria-live="polite"></div></div>
                ${checkLine('noLogo', 'I don’t have a logo yet', v('noLogo'))}
              </div>
              <div class="form-row three">
                ${field({ id: 'ob-colour1', name: 'colour1', label: 'Colour 1 (optional)', value: v('colour1') })}
                ${field({ id: 'ob-colour2', name: 'colour2', label: 'Colour 2 (optional)', value: v('colour2') })}
                ${field({ id: 'ob-colour3', name: 'colour3', label: 'Colour 3 (optional)', value: v('colour3') })}
              </div>
              <div class="form-row two">
                ${checkLine('chooseColours', 'You choose the colours', v('chooseColours'))}
                ${checkLine('chooseFonts', 'You choose the fonts', v('chooseFonts'))}
              </div>
              ${field({ id: 'ob-fontsWanted', name: 'fontsWanted', label: 'Fonts you’d like (optional)', value: v('fontsWanted') })}
              <div class="form-row two">
                ${field({ id: 'ob-websitesLiked', name: 'websitesLiked', label: '2 or 3 websites you like, and why', type: 'textarea', value: v('websitesLiked') })}
                ${field({ id: 'ob-doNotWant', name: 'doNotWant', label: 'Anything you don’t want?', type: 'textarea', value: v('doNotWant') })}
              </div>
              ${radioGroup('tone', 'Preferred tone', ['Friendly', 'Professional', 'Somewhere in between'], v('tone'))}
            </fieldset>

            <fieldset class="form-section">
              <legend><span>8</span> Photos</legend>
              <div class="upload-grid upload-grid--three">
                ${[1, 2, 3].map((n) => `<div class="field"><label for="ob-photo${n}">Photo ${n} (optional)</label><input id="ob-photo${n}" name="photo${n}" type="file" accept="image/png,image/jpeg,image/webp,image/gif"><div class="upload-preview" id="photo${n}-preview" aria-live="polite"></div></div>`).join('')}
              </div>
              ${field({ id: 'ob-photosLink', name: 'photosLink', label: 'A link to more photos', value: v('photosLink') })}
              ${checkLine('photoPermission', 'These photos and logo are mine, or I have permission to use them.', v('photoPermission'))}
            </fieldset>

            <fieldset class="form-section">
              <legend><span>9</span> Social media</legend>
              <div class="form-row three">
                ${field({ id: 'ob-facebook', name: 'facebook', label: 'Social profile 1', value: v('facebook') })}
                ${field({ id: 'ob-instagram', name: 'instagram', label: 'Social profile 2', value: v('instagram') })}
                ${field({ id: 'ob-linkedin', name: 'linkedin', label: 'Professional profile', value: v('linkedin') })}
              </div>
              <div class="form-row two">
                ${field({ id: 'ob-tiktok', name: 'tiktok', label: 'Short-video profile', value: v('tiktok') })}
                ${field({ id: 'ob-youtube', name: 'youtube', label: 'Video profile', value: v('youtube') })}
              </div>
            </fieldset>

            <fieldset class="form-section">
              <legend><span>10</span> Business profile</legend>
              ${radioGroup('googleProfile', 'Do you have a business profile?', ['Yes, I can manage it', 'Yes, but I’m not sure who has access', 'No', 'Not sure'], v('googleProfile'))}
              ${field({ id: 'ob-googleProfileLink', name: 'googleProfileLink', label: 'Link to your profile', value: v('googleProfileLink') })}
            </fieldset>

            <fieldset class="form-section" data-plan-section="standard">
              <legend><span>11</span> Getting found in search <small>Standard and up</small></legend>
              <div class="form-row two">
                ${field({ id: 'ob-googleSearches', name: 'googleSearches', label: 'What would a customer search for to find you?', type: 'textarea', value: v('googleSearches') })}
                ${field({ id: 'ob-areasToGrow', name: 'areasToGrow', label: 'Towns or areas you want more customers from', type: 'textarea', value: v('areasToGrow') })}
              </div>
              <div class="form-row two">
                ${field({ id: 'ob-customerQuestions', name: 'customerQuestions', label: 'The questions customers ask you most', type: 'textarea', value: v('customerQuestions') })}
                ${field({ id: 'ob-topicsAvoid', name: 'topicsAvoid', label: 'Topics to stay away from', type: 'textarea', value: v('topicsAvoid') })}
              </div>
              ${radioGroup('searchConsole', 'Do you have search console or analytics access?', ['Yes', 'No', 'Not sure'], v('searchConsole'))}
            </fieldset>

            <fieldset class="form-section" data-plan-section="growth">
              <legend><span>12</span> Calls, reviews and listings <small>Growth and up</small></legend>
              <div class="form-row three">
                ${field({ id: 'ob-reportEmail', name: 'reportEmail', label: 'Who should get the monthly report?', type: 'email', value: v('reportEmail') })}
                ${field({ id: 'ob-trackNumbers', name: 'trackNumbers', label: 'Phone numbers to track calls on', value: v('trackNumbers') })}
                ${field({ id: 'ob-customersMonth', name: 'customersMonth', label: 'Customers a month (roughly)', value: v('customersMonth') })}
              </div>
              ${radioGroup('contactAfterJob', 'How should customers be asked for feedback after a job?', ['Messaging app', 'SMS', 'Email', 'A mix'], v('contactAfterJob'))}
              ${checkLine('directoryOk', 'You may list our business details (name, phone, website, address or service area) in relevant directories.', v('directoryOk'))}
              <div class="form-row two">
                ${field({ id: 'ob-directoriesNow', name: 'directoriesNow', label: 'Directories you’re already on', type: 'textarea', value: v('directoriesNow') })}
                ${field({ id: 'ob-quarterlyCall', name: 'quarterlyCall', label: 'Best day and time for a quarterly call', value: v('quarterlyCall') })}
              </div>
            </fieldset>

            <fieldset class="form-section" data-plan-section="full-house">
              <legend><span>13</span> Full SEO <small>Full House</small></legend>
              <div class="form-row two">
                ${field({ id: 'ob-competitors', name: 'competitors', label: 'The 2 or 3 competitors you lose work to', type: 'textarea', value: v('competitors') })}
                ${field({ id: 'ob-localAreas', name: 'localAreas', label: 'Up to 10 towns or suburbs for local pages', type: 'textarea', value: v('localAreas') })}
              </div>
              ${field({ id: 'ob-linkPartners', name: 'linkPartners', label: 'Suppliers, partners, associations or sponsorships that might link to your website', type: 'textarea', value: v('linkPartners') })}
            </fieldset>

            <fieldset class="form-section">
              <legend><span>14</span> Billing and launch</legend>
              <div class="form-row three">
                ${field({ id: 'ob-invoiceName', name: 'invoiceName', label: 'Name to put on invoices', value: v('invoiceName') })}
                ${field({ id: 'ob-vat', name: 'vat', label: 'VAT number, if you have one', value: v('vat') })}
                ${field({ id: 'ob-billingEmail', name: 'billingEmail', label: 'Billing email', type: 'email', value: v('billingEmail') })}
              </div>
              <div class="form-row two">
                ${field({ id: 'ob-liveBy', name: 'liveBy', label: 'A date you need the website live by', type: 'date', value: v('liveBy') })}
                ${field({ id: 'ob-homepageNotice', name: 'homepageNotice', label: 'A special or notice for the homepage', value: v('homepageNotice') })}
              </div>
            </fieldset>

            <fieldset class="form-section">
              <legend><span>15</span> Anything else</legend>
              ${field({ id: 'ob-anythingElse', name: 'anythingElse', label: 'Anything else we should know?', type: 'textarea', value: v('anythingElse') })}
            </fieldset>
          </div>

          <fieldset class="form-section final-form-section" id="onboarding-final">
            <legend><span>16</span> Send your details</legend>
            <p>This is a local demo. Submitting will not send your details to Position Xero, create an account, upload files or trigger an email.</p>
            <div class="summary-box"><strong>Summary</strong><span id="onboarding-summary">${esc(planSummary(initial))}</span><span id="onboarding-optional-count"></span></div>
            ${checkLine('agree', 'I agree to the demo <a href="/terms">terms</a> and <a href="/privacy">privacy summary</a>. REQUIRED', v('agree'))}
            <p class="field-error" id="ob-agree-error" hidden></p>
            <div id="onboarding-errors">${errorSummary({})}</div>
            <fieldset class="outcome-control"><legend>Demo outcome</legend><label><input type="radio" name="onboardingOutcome" value="success" checked> Success</label><label><input type="radio" name="onboardingOutcome" value="failure"> Simulated failure</label></fieldset>
            <div class="form-actions"><button class="btn btn-primary btn-lg" type="submit" id="onboarding-submit">Send my details (demo) ${icon('arrow')}</button><button class="btn btn-ghost" type="button" id="show-optional" hidden>Show optional sections</button></div>
            <p class="demo-note">Demo questionnaire — no real submission. No files are uploaded.</p>
          </fieldset>
        </form>
      </div>
      <aside class="order-summary onboarding-summary" aria-label="Onboarding summary">
        <p class="eyebrow">Your brief</p><h2 class="summary-plan" id="aside-plan">${esc(getPlan(initial.package).name)}</h2><p class="summary-price" id="aside-price">${esc(planSummary(initial))}</p>
        <p class="summary-note">Required: package, billing, business name, your name, cell/messaging number, email, what the business does, and confirming the demo terms.</p>
        <ul class="tick-list"><li>${icon('check')}<span>Optional answers can be skipped or added later.</span></li><li>${icon('check')}<span>Logo and photos preview locally only.</span></li><li>${icon('check')}<span>Draft stays in this browser tab.</span></li></ul>
        <p class="micro-note">Illustrative demo table (fictional, ${SNAPSHOT} snapshot). No live account, upload or message is created.</p>
      </aside>
    </div>
  </section>
  `;
  return { title: 'Get started with your website', description: 'Demo onboarding questionnaire for a new Position Xero website package.', body };
}

export function mountGetStarted(root, ctx) {
  const form = root.querySelector('#onboarding-form');
  const formData = () => {
    const out = {};
    for (const el of form.elements) {
      if (!el.name || el.type === 'file' || el.type === 'submit' || el.type === 'button' || el.type === 'radio' || el.type === 'checkbox') continue;
      out[el.name] = el.value;
    }
    for (const r of form.querySelectorAll('input[type=radio]:checked')) out[r.name] = r.value;
    for (const c of form.querySelectorAll('input[type=checkbox]')) out[c.name] = c.checked;
    return out;
  };
  const saveDraft = () => saveOnboardingDraft(formData());
  let validPackage = '';
  const syncSummary = (push = false) => {
    const d = formData();
    const summary = planSummary(d);
    const el = root.querySelector('#onboarding-summary'); if (el) el.textContent = summary;
    const ap = root.querySelector('#aside-plan'); if (ap) ap.textContent = getPlan(d.package).name;
    const apr = root.querySelector('#aside-price'); if (apr) apr.textContent = summary;
    root.querySelectorAll('#onboarding-plans .plan-option').forEach((el) => el.classList.toggle('is-selected', el.querySelector('input').checked));
    const qs = buildSignupQuery({ planId: d.package, billing: d.billing, currency: d.currency });
    const target = `/get-started${qs}`;
    if (push && location.pathname + location.search !== target) history.pushState({ demo: true }, '', target);
    validPackage = d.package;
  };
  const updateVisibility = () => {
    const d = formData();
    root.querySelectorAll('[data-optional] fieldset[data-plan-section]').forEach((section) => {
      const need = section.dataset.planSection;
      const visible = need === 'standard' ? d.package !== 'minimum' : need === 'growth' ? ['growth', 'full-house'].includes(d.package) : d.package === 'full-house';
      section.hidden = !visible;
    });
    const optCount = root.querySelectorAll('[data-optional] input:not([type=file]):not([type=radio]):not([type=checkbox]), [data-optional] textarea, [data-optional] input[type=radio]:checked, [data-optional] input[type=checkbox]:checked').length;
    root.querySelector('#onboarding-optional-count').textContent = `Optional sections are currently ${root.querySelector('[data-optional]').hidden ? 'hidden' : 'visible'}.`;
  };
  form.addEventListener('input', (e) => { saveDraft(); if (e.target.name === 'package' || e.target.name === 'billing' || e.target.name === 'currency') { syncSummary(true); updateVisibility(); } });
  form.addEventListener('change', (e) => {
    saveDraft();
    if (e.target.name === 'package' || e.target.name === 'billing' || e.target.name === 'currency') { syncSummary(true); updateVisibility(); }
    if (['logo', 'photo1', 'photo2', 'photo3'].includes(e.target.name)) handleFilePreview(e.target);
  });

  const handleFilePreview = (input) => {
    const n = input.name;
    const preview = root.querySelector(`#${n}-preview`);
    if (!preview) return;
    if (!input.files || !input.files[0]) { preview.innerHTML = ''; return; }
    const file = input.files[0];
    if (!['logo', 'photo1', 'photo2', 'photo3'].includes(n)) return;
    if (!fileIsPreviewableImage(file)) {
      preview.innerHTML = `<p class="field-error">Choose a PNG, JPG, WebP or GIF up to 3MB. Nothing was uploaded.</p>`;
      input.value = '';
      return;
    }
    if (preview._url) URL.revokeObjectURL(preview._url);
    const url = URL.createObjectURL(file);
    preview._url = url;
    preview.innerHTML = `<figure class="local-preview"><img src="${url}" alt="Local preview of ${esc(file.name)}"><figcaption>${esc(file.name)} · ${formatBytes(file.size)} · local preview only</figcaption></figure>`;
  };

  const skipBtn = root.querySelector('#skip-optional');
  const showBtn = root.querySelector('#show-optional');
  skipBtn.addEventListener('click', () => {
    root.querySelector('[data-optional]').hidden = true;
    skipBtn.hidden = true; showBtn.hidden = false;
    root.querySelector('#skip-note').hidden = false;
    root.querySelector('#onboarding-final').scrollIntoView({ behavior: 'smooth', block: 'start' });
    root.querySelector('#onboarding-final input[name="agree"]')?.focus({ preventScroll: true });
  });
  showBtn.addEventListener('click', () => {
    root.querySelector('[data-optional]').hidden = false;
    skipBtn.hidden = false; showBtn.hidden = true;
    root.querySelector('#skip-note').hidden = true;
  });

  let busy = false;
  let idempotencyKey = null;
  let completedKey = null;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (busy) return;
    const data = formData();
    const errors = validateOnboarding(data);
    // Optional email validation.
    for (const [name, label] of [['reportEmail', 'monthly report email'], ['billingEmail', 'billing email'], ['enquiryEmail', 'enquiries email']]) {
      if (data[name] && !isEmail(data[name])) errors[name] = `Enter a valid ${label}.`;
    }
    for (const el of form.querySelectorAll('.field-error.dynamic')) el.remove();
    form.querySelectorAll('[aria-invalid="true"]').forEach((el) => el.removeAttribute('aria-invalid'));
    root.querySelector('#onboarding-errors').innerHTML = errorSummary(errors, 'onboarding-error-list');
    root.querySelector('#ob-agree-error').hidden = true;
    if (Object.keys(errors).length) {
      const map = { package: 'package', billing: 'billing', business: 'ob-business', contact: 'ob-contact', cell: 'ob-cell', email: 'ob-email', about: 'ob-about', agree: 'agree' };
      for (const [key, msg] of Object.entries(errors)) {
        if (key === 'agree') { const p = root.querySelector('#ob-agree-error'); p.hidden = false; p.textContent = msg; root.querySelector('[name=agree]').setAttribute('aria-invalid', 'true'); }
        else if (key === 'package' || key === 'billing') { /* handled via summary */ }
        else { const input = form.elements[map[key] || key]; if (input) { input.setAttribute('aria-invalid', 'true'); input.insertAdjacentHTML('afterend', `<p class="field-error dynamic" id="${map[key] || key}-error">${esc(msg)}</p>`); } }
      }
      root.querySelector('#onboarding-error-list')?.focus();
      return;
    }
    busy = true;
    const btn = root.querySelector('#onboarding-submit');
    btn.disabled = true; btn.textContent = 'Saving demo questionnaire…';
    if (!idempotencyKey) idempotencyKey = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const outcome = form.querySelector('input[name=onboardingOutcome]:checked')?.value || 'success';
    const result = await completeMockOnboarding({ idempotencyKey, payload: { ...data, logo: form.elements.logo?.files?.[0]?.name || '', photo1: form.elements.photo1?.files?.[0]?.name || '', photo2: form.elements.photo2?.files?.[0]?.name || '', photo3: form.elements.photo3?.files?.[0]?.name || '' }, outcome });
    busy = false;
    if (!result.ok) {
      btn.disabled = false; btn.textContent = 'Retry demo questionnaire';
      root.querySelector('#onboarding-errors').innerHTML = `<div class="inline-status inline-status--error" role="alert"><strong>Demo save failed</strong><p>${esc(result.message)}</p></div>`;
      return;
    }
    clearOnboardingDraft();
    const plan = getPlan(data.package);
    root.querySelector('.onboarding-main').innerHTML = `
      <div class="success-card" id="onboarding-success">
        <p class="eyebrow">Demo complete</p>
        <h2>Thanks — your demo brief is saved locally</h2>
        <p>No details were sent to Position Xero. No files were uploaded. This is the end of the demonstration onboarding flow.</p>
        <dl class="order-lines"><div><dt>Reference</dt><dd id="onboarding-reference">${esc(result.reference)}</dd></div><div><dt>Package</dt><dd>${esc(plan.name)} · ${data.billing === 'yearly' ? 'Yearly' : 'Monthly'} · ${esc(data.currency)}</dd></div><div><dt>Business</dt><dd>${esc(data.business)}</dd></div><div><dt>Contact</dt><dd>${esc(data.contact)} · ${esc(data.email)}</dd></div></dl>
        <p>${esc(result.message)} ${result.duplicate ? 'No duplicate record was created.' : ''}</p>
        <div class="form-actions"><a class="btn btn-primary" href="/home">Back to home ${icon('arrow')}</a><a class="btn btn-ghost" href="/packages">View packages</a><a class="btn btn-ghost" href="/experience">Open the immersive showcase</a></div>
      </div>`;
    root.querySelector('#onboarding-success').scrollIntoView({ block: 'start' });
  });

  updateVisibility();
  syncSummary(false);
  // Keep the URL aligned with the initial selection without adding history.
  const d0 = formData();
  const target0 = `/get-started${buildSignupQuery({ planId: d0.package, billing: d0.billing, currency: d0.currency })}`;
  if (location.pathname + location.search !== target0) history.replaceState({ demo: true }, '', target0);
}
