import { validateContact, validateCareer, fileIsPreviewableImage, formatBytes } from '../lib/forms.js';
import { PLAN_LIST, formatMoney } from '../lib/pricing.js';
import { submitMockForm } from '../lib/demo-service.js';
import { CONTACT_INTERESTS, CONTACT_BUDGETS, CAREERS } from '../content-pages.js';
import { esc, icon, pageHero, sectionBlock, finalCta, field, errorSummary } from '../ui.js';

export const DEMO_CONTACT = {
  firstName: 'Alex', lastName: 'Example', email: 'alex@example.test', phone: '+27 00 000 0000',
  business: 'Demo Plumbing Co.', website: 'https://demo-plumbing.example', interest: 'Website package', budget: 'R2,500 – R10,000/month', message: 'Synthetic demo enquiry: we need a five-page website for a plumbing team in Centurion.',
};
export const DEMO_APPLICANT = {
  name: 'Alex Example', email: 'alex@example.test', phone: '+27 00 000 0000', link: 'https://demo-portfolio.example',
  message: 'Synthetic demo application: I enjoy building fast, accessible websites and would like to help with client work.',
};

export function renderContact(ctx = {}) {
  const currency = ctx.currency || 'ZAR';
  const fromPrice = formatMoney(PLAN_LIST[0].monthly[currency], currency);
  const body = `
  ${pageHero({ eyebrow: 'Contact', klass: 'contact-hero', crumbs: [['/home', 'Home'], ['/contact', 'Contact']], title: 'Talk to us about your website', lede: `Use the demo form below. Send your business name and what you do, and we’ll show which package fits. Your website is built free, then from ${esc(fromPrice)} a month, and it goes live within 7 days of us getting your details.`,
    actions: `<a class="btn btn-yellow" href="#contact-form">Use the demo form ${icon('arrow')}</a><a class="btn btn-ghost" href="/packages">See demo packages</a>` }) }
  <section class="section band-paper contact-page"><div class="wrap contact-grid">
    <div id="contact-form-wrap">
      <div class="form-card">
        <div class="form-card-head"><div><p class="eyebrow">Prefer a form?</p><h2>Fill this in and we’ll reply within 24 hours</h2></div><button type="button" class="btn btn-ghost btn-sm" id="fill-contact-demo">Fill synthetic demo details</button></div>
        <p class="form-card-sub">In a real service this would send an enquiry. This local demo validates and confirms only in your browser.</p>
        <p class="inline-notice">Recruitment demo: the form never emails, messages or stores anything on a server.</p>
        <form id="contact-form" novalidate>
          <div class="form-row two">
            ${field({ id: 'ct-first', name: 'firstName', label: 'First name', required: true, value: DEMO_CONTACT.firstName, autocomplete: 'given-name' })}
            ${field({ id: 'ct-last', name: 'lastName', label: 'Last name', required: true, value: DEMO_CONTACT.lastName, autocomplete: 'family-name' })}
          </div>
          <div class="form-row two">
            ${field({ id: 'ct-email', name: 'email', label: 'Email', type: 'email', required: true, value: DEMO_CONTACT.email, autocomplete: 'email' })}
            ${field({ id: 'ct-phone', name: 'phone', label: 'Phone or messaging number', type: 'tel', required: true, value: DEMO_CONTACT.phone, autocomplete: 'tel' })}
          </div>
          <div class="form-row two">
            ${field({ id: 'ct-business', name: 'business', label: 'Business name', required: true, value: DEMO_CONTACT.business, autocomplete: 'organization' })}
            ${field({ id: 'ct-website', name: 'website', label: 'Current website (optional)', type: 'url', value: DEMO_CONTACT.website, placeholder: 'https://…' })}
          </div>
          <div class="form-row two">
            ${field({ id: 'ct-interest', name: 'interest', label: 'Service interest', required: true, value: DEMO_CONTACT.interest, options: [{ value: '', label: 'Choose one' }, ...CONTACT_INTERESTS.map((i) => ({ value: i, label: i }))] })}
            ${field({ id: 'ct-budget', name: 'budget', label: 'Monthly marketing budget', required: true, value: DEMO_CONTACT.budget, options: [{ value: '', label: 'Choose one' }, ...CONTACT_BUDGETS.map((b) => ({ value: b, label: b }))] })}
          </div>
          ${field({ id: 'ct-message', name: 'message', label: 'Anything else we should know? (optional)', type: 'textarea', value: DEMO_CONTACT.message, placeholder: 'Tell us what the business does and what you need.' })}
          <div id="contact-errors">${errorSummary({})}</div>
          <fieldset class="outcome-control"><legend>Demo outcome</legend><label><input type="radio" name="contactOutcome" value="success" checked> Success</label><label><input type="radio" name="contactOutcome" value="failure"> Simulated failure</label></fieldset>
          <div class="form-actions"><button class="btn btn-primary btn-lg" type="submit" id="contact-submit">Send my details (demo) ${icon('arrow')}</button><button class="btn btn-ghost" type="button" id="clear-contact">Clear form</button></div>
          <p class="demo-note">Demo contact form — no message is sent. No personal data leaves this tab.</p>
        </form>
        <div id="contact-success" hidden></div>
      </div>
    </div>
    <aside class="contact-aside">
      <div class="contact-card"><p class="eyebrow">What happens next</p><ol class="simple-list"><li><strong>We read your note</strong><span>In a real service we would reply within one business day.</span></li><li><strong>A short conversation</strong><span>We clarify your services, customers and timeline.</span></li><li><strong>A clear recommendation</strong><span>A package or a tailored quote with no pressure.</span></li></ol></div>
      <div class="contact-card"><p class="eyebrow">Other channels · demo guard</p>
        <ul class="channel-list"><li class="channel-link">${icon('wa')}<span>Demo WhatsApp · +27 00 000 0000 — synthetic preview, nothing is opened</span></li><li class="channel-link">${icon('phone')}<span>Demo phone · +27 00 000 0000 — no calls are placed</span></li><li class="channel-link"><span>Demo email · hello@demo.example — no mail client is opened</span></li><li class="channel-link"><span>Demo social · @positionxero.demo — illustrative handle</span></li></ul>
        <p class="micro-note">Synthetic channels shown for interface demonstration only; this rebuild has no outbound contact links.</p>
      </div>
      <div class="contact-card"><p class="eyebrow">Where we are (demo)</p><h3>Fictional studio · South Africa</h3><p>Pretoria, Centurion and Johannesburg are used as demo market context. No map, geolocation or real office address is included.</p></div>
    </aside>
  </div></section>
  ${finalCta({ title: 'Rather start with the numbers?', text: 'Compare the four packages or estimate a custom build. Every step stays local.' })}
  `;
  return { title: 'Contact Position Xero — demo form and synthetic channel previews', description: 'Demo contact form and synthetic channel examples for Position Xero.', body };
}

export function mountContact(root, ctx) {
  const form = root.querySelector('#contact-form');
  const wrap = root.querySelector('#contact-form-wrap');
  let busy = false;
  const get = () => Object.fromEntries([...form.querySelectorAll('input:not([type=radio]), textarea, select')].filter((el) => el.name).map((el) => [el.name, el.value]));
  const fill = () => { for (const [k, v] of Object.entries(DEMO_CONTACT)) { const el = form.elements[k]; if (el) el.value = v; } };
  form.addEventListener('submit', async (e) => {
    e.preventDefault(); if (busy) return;
    const data = get(); data.interest = form.elements.interest.value; data.budget = form.elements.budget.value;
    const errors = validateContact(data);
    root.querySelector('#contact-form-wrap .form-card')?.classList.remove('is-success');
    for (const el of form.querySelectorAll('.field-error.dynamic')) el.remove();
    form.querySelectorAll('[aria-invalid="true"]').forEach((el) => el.removeAttribute('aria-invalid'));
    root.querySelector('#contact-errors').innerHTML = errorSummary(errors, 'contact-error-list');
    if (Object.keys(errors).length) {
      const map = { firstName: 'ct-first', lastName: 'ct-last', email: 'ct-email', phone: 'ct-phone', business: 'ct-business', website: 'ct-website', interest: 'ct-interest', budget: 'ct-budget', message: 'ct-message' };
      for (const [k, msg] of Object.entries(errors)) { const el = form.elements[k === 'firstName' ? 'firstName' : k]; if (el) { el.setAttribute('aria-invalid', 'true'); el.insertAdjacentHTML('afterend', `<p class="field-error dynamic">${esc(msg)}</p>`); } }
      root.querySelector('#contact-error-list')?.focus(); return;
    }
    busy = true; const btn = root.querySelector('#contact-submit'); btn.disabled = true; btn.textContent = 'Submitting demo request…';
    const outcome = form.querySelector('input[name=contactOutcome]:checked')?.value || 'success';
    const key = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const result = await submitMockForm({ kind: 'contact', idempotencyKey: key, payload: data, outcome });
    busy = false; btn.disabled = false; btn.textContent = 'Send my details (demo)';
    if (!result.ok) {
      root.querySelector('#contact-errors').innerHTML = `<div class="inline-status inline-status--error" role="alert"><strong>Demo submission failed</strong><p>${esc(result.message)}</p></div>`;
      return;
    }
    form.hidden = true;
    root.querySelector('#fill-contact-demo').hidden = true;
    const success = root.querySelector('#contact-success');
    success.hidden = false;
    success.innerHTML = `<div class="success-card" id="contact-success-card"><p class="eyebrow">Demo complete</p><h2>Your demo enquiry was received locally</h2><p><strong>No message was sent.</strong> This is a simulated confirmation for the local build; no email, SMS or WhatsApp message left your browser.</p><dl class="order-lines"><div><dt>Reference</dt><dd id="contact-reference">${esc(result.reference)}</dd></div><div><dt>Business</dt><dd>${esc(data.business)}</dd></div><div><dt>Contact</dt><dd>${esc(data.firstName)} ${esc(data.lastName)} · ${esc(data.email)}</dd></div><div><dt>Interest</dt><dd>${esc(data.interest)} · ${esc(data.budget)}</dd></div></dl><div class="form-actions"><button type="button" class="btn btn-primary" id="contact-again">Start another demo enquiry</button><a class="btn btn-ghost" href="/packages">View packages</a></div></div>`;
    success.querySelector('#contact-again').addEventListener('click', () => { form.hidden = false; success.hidden = true; root.querySelector('#fill-contact-demo').hidden = false; root.querySelector('#contact-errors').innerHTML = ''; form.reset(); fill(); });
    success.scrollIntoView({ block: 'center' });
  });
  root.querySelector('#fill-contact-demo')?.addEventListener('click', fill);
  root.querySelector('#clear-contact')?.addEventListener('click', () => {
    form.querySelectorAll('input:not([type=radio]), textarea, select').forEach((el) => { if (el.name !== 'contactOutcome' && el.type !== 'checkbox') el.value = ''; });
    form.querySelectorAll('.field-error.dynamic').forEach((el) => el.remove());
    form.querySelectorAll('[aria-invalid="true"]').forEach((el) => el.removeAttribute('aria-invalid'));
    root.querySelector('#contact-errors').innerHTML = '';
  });
}

// ---------- Careers ----------
export function renderCareers() {
  const o = CAREERS.overview;
  const body = `
  ${pageHero({ eyebrow: o.eyebrow, klass: 'careers-hero', crumbs: [['/home', 'Home'], ['/careers', 'Careers']], title: o.title, lede: o.lede, actions: `<a class="btn btn-primary" href="#open-roles">See demo roles ${icon('arrow')}</a><a class="btn btn-ghost" href="/about">About the demo studio ${icon('arrow')}</a>` }) }
  ${sectionBlock({ label: 'Life at the fictional studio', title: 'Small fictional team, illustrative ownership', className: 'careers-intro', body: `<div class="three-col">${o.sections.map((s, i) => `<article class="stack-card"><span class="promise-num">0${i + 1}</span><h3>${esc(s.heading)}</h3><p>${esc(s.text)}</p></article>`).join('')}</div>` }) }
  ${sectionBlock({ id: 'open-roles', label: 'Open roles', title: 'Three fictional demo roles', intro: 'Fictional demo roles only — no application, CV or e-mail is sent from this local build.', band: 'navy', className: 'roles-section', body: `<div class="role-grid">${CAREERS.roles.map((r, i) => `<article class="role-card"><span class="promise-num">0${i + 1}</span><p class="eyebrow">${esc(r.type)}</p><h3><a href="${esc(r.path)}">${esc(r.title)}</a></h3><p>${esc(r.summary)}</p><a class="btn btn-yellow btn-sm" href="${esc(r.path)}">View demo role ${icon('arrow')}</a></article>`).join('')}</div>` }) }
  ${sectionBlock({ label: 'How the demo hiring flow works', title: 'A simulated local process, end to end', className: 'hiring-steps', body: `<div class="promise-grid">${[
    ['You complete the local form', 'Add synthetic details only. Nothing leaves this browser and no e-mail is sent.'],
    ['A person would read it', 'In a real process a founder reads applications; in this demo no reviewer receives anything.'],
    ['A short intro call', 'The real flow would discuss the work and your experience; here it is only described.'],
    ['A practical session', 'The real flow would use a focused, paid or time-boxed exercise on relevant work. No unpaid multi-day take-home.'],
  ].map(([h, p], i) => `<article class="promise-card"><span class="promise-num">0${i + 1}</span><h3>${esc(h)}</h3><p>${esc(p)}</p></article>`).join('')}</div>` }) }
  ${sectionBlock({ label: 'Before you apply', title: 'What to include', className: 'careers-prep', body: `<div class="two-col-copy"><p>Tell us which role you are interested in, one or two examples of relevant work and the part of the job that made you apply. A short portfolio or case study link is enough.</p><p>Applications on this demo are simulated locally. Do not upload a real CV or enter confidential information; the mock form accepts synthetic details only. These are fictional demo roles and no e-mail or application is sent.</p></div>` }) }
  ${finalCta({ title: 'Don’t see your role?', text: 'Careers here are fictional demo roles. Use the contact preview for general demo questions; no applications or e-mails are sent.' })}
  `;
  return { title: 'Careers at Position Xero — fictional demo roles', description: 'Demo careers overview and fictional remote roles at Position Xero.', body };
}

export function renderCareerRole(path) {
  const role = CAREERS.roles.find((r) => r.path === path);
  if (!role) return null;
  const body = `
  ${pageHero({ eyebrow: 'Careers · Open role', klass: 'career-role-hero', crumbs: [['/home', 'Home'], ['/careers', 'Careers'], [path, role.title]], title: role.title, lede: role.summary, actions: `<a class="btn btn-primary" href="#apply-form-wrap">Apply for this role ${icon('arrow')}</a><a class="btn btn-ghost" href="/careers">All roles ${icon('arrow')}</a>` }) }
  <section class="section band-paper job-page"><div class="wrap job-layout">
    <div class="job-body">${role.sections.map((s, i) => `<section class="job-section"><p class="eyebrow">${String(i + 1).padStart(2, '0')}</p><h2>${esc(s.heading)}</h2><p>${esc(s.text)}</p></section>`).join('')}<div class="inline-notice">This is a fictional demo role written for this demonstration. No e-mail, CV or application is sent anywhere; the form below is a local simulation. It is not a live vacancy.</div></div>
    <aside class="job-aside"><p class="eyebrow">Role snapshot</p><dl><div><dt>Type</dt><dd>${esc(role.type)}</dd></div><div><dt>Location</dt><dd>Remote · fictional demo</dd></div><div><dt>Hiring</dt><dd>Simulated local form only</dd></div></dl></aside>
  </div></section>
  <section class="section band-white apply-section" id="apply"><div class="wrap narrow">
    <div class="form-card" id="apply-form-wrap">
      <div class="form-card-head"><div><p class="eyebrow">Demo application</p><h2>${esc(role.title)}</h2></div><button type="button" class="btn btn-ghost btn-sm" id="fill-career-demo">Fill synthetic demo details</button></div>
      <div class="inline-notice">Fictional demo role — no e-mail is sent, no CV is uploaded and no application is sent. Use synthetic details only.</div>
      <form id="career-form" novalidate>
        <div class="form-row two">${field({ id: 'cr-name', name: 'name', label: 'Full name', required: true, value: DEMO_APPLICANT.name, autocomplete: 'name' })}${field({ id: 'cr-email', name: 'email', label: 'Email', type: 'email', required: true, value: DEMO_APPLICANT.email, autocomplete: 'email' })}</div>
        <div class="form-row two">${field({ id: 'cr-phone', name: 'phone', label: 'Phone or messaging number', type: 'tel', required: true, value: DEMO_APPLICANT.phone, autocomplete: 'tel' })}${field({ id: 'cr-link', name: 'link', label: 'Portfolio or professional profile (optional)', type: 'url', value: DEMO_APPLICANT.link, placeholder: 'https://…' })}</div>
        ${field({ id: 'cr-message', name: 'message', label: 'Why this role, and what have you done that is relevant?', type: 'textarea', required: true, value: DEMO_APPLICANT.message })}
        <div class="field"><label for="cr-resume">CV or portfolio file (optional)</label><input id="cr-resume" name="resume" type="file" accept=".pdf,.txt,.md,application/pdf,text/plain,text/markdown"><p class="field-hint">PDF, TXT or MD up to 2MB. The file is checked locally and never uploaded.</p><div id="resume-preview" class="upload-preview" aria-live="polite"></div></div>
        <label class="check-field"><input type="checkbox" name="consent"><span>I confirm this is a synthetic demo application and understand that no real submission, upload or hiring decision is made. <span class="req">*</span></span></label>
        <p class="field-error" id="cr-consent-error" hidden></p>
        <div id="career-errors">${errorSummary({})}</div>
        <fieldset class="outcome-control"><legend>Demo outcome</legend><label><input type="radio" name="careerOutcome" value="success" checked> Success</label><label><input type="radio" name="careerOutcome" value="failure"> Simulated failure</label></fieldset>
        <div class="form-actions"><button class="btn btn-primary btn-lg" type="submit" id="career-submit">Submit demo application ${icon('arrow')}</button><a class="btn btn-ghost" href="/careers">Back to roles</a></div>
        <p class="demo-note">Demo application — no CV upload, no email, no real submission.</p>
      </form>
      <div id="career-success" hidden></div>
    </div>
  </div></section>
  <section class="section band-navy other-roles"><div class="wrap"><p class="eyebrow">Other open roles</p><div class="related-grid">${CAREERS.roles.filter((r) => r.path !== path).map((r) => `<a class="related-card" href="${esc(r.path)}"><span>${esc(r.type)}</span><strong>${esc(r.title)}</strong>${icon('arrow')}</a>`).join('')}<a class="related-card" href="/how-we-work"><span>Process</span><strong>How we work</strong>${icon('arrow')}</a></div></div></section>
  ${finalCta({ title: 'Think you would fit?', text: 'Use the demo application above. This is a fictional role; no e-mail is sent and no one will contact you from this local build.' })}
  `;
  return { title: `${role.title} — remote role (demo)`, description: role.summary, body };
}

export function mountCareerRole(root) {
  const form = root.querySelector('#career-form');
  let busy = false;
  const get = () => ({ name: form.elements.name.value, email: form.elements.email.value, phone: form.elements.phone.value, link: form.elements.link.value, message: form.elements.message.value, consent: form.elements.consent.checked, resume: form.elements.resume.files?.[0] || null });
  const fill = () => { form.elements.name.value = DEMO_APPLICANT.name; form.elements.email.value = DEMO_APPLICANT.email; form.elements.phone.value = DEMO_APPLICANT.phone; form.elements.link.value = DEMO_APPLICANT.link; form.elements.message.value = DEMO_APPLICANT.message; form.elements.consent.checked = true; };
  form.elements.resume.addEventListener('change', () => {
    const box = root.querySelector('#resume-preview'); const f = form.elements.resume.files?.[0];
    if (!f) { box.innerHTML = ''; return; }
    const ok = /\.(pdf|txt|md)$/i.test(f.name) && f.size <= 2 * 1024 * 1024;
    box.innerHTML = ok ? `<figure class="local-preview local-preview--file"><strong>${esc(f.name)}</strong><figcaption>${formatBytes(f.size)} · ready for local demo · not uploaded</figcaption></figure>` : `<p class="field-error">Use a PDF, TXT or MD file up to 2MB. Nothing was uploaded.</p>`;
    if (!ok) form.elements.resume.value = '';
  });
  form.addEventListener('submit', async (e) => {
    e.preventDefault(); if (busy) return;
    const data = get(); const errors = validateCareer(data);
    for (const el of form.querySelectorAll('.field-error.dynamic')) el.remove();
    form.querySelectorAll('[aria-invalid="true"]').forEach((el) => el.removeAttribute('aria-invalid'));
    root.querySelector('#career-errors').innerHTML = errorSummary(errors, 'career-error-list');
    root.querySelector('#cr-consent-error').hidden = true;
    if (Object.keys(errors).length) {
      if (errors.consent) { const p = root.querySelector('#cr-consent-error'); p.hidden = false; p.textContent = errors.consent; }
      for (const [k, msg] of Object.entries(errors)) {
        if (k === 'consent') continue;
        const el = form.elements[k]; if (el) { el.setAttribute('aria-invalid', 'true'); (el.closest('.field') || el.parentElement).insertAdjacentHTML('beforeend', `<p class="field-error dynamic">${esc(msg)}</p>`); }
      }
      root.querySelector('#career-error-list')?.focus(); return;
    }
    busy = true; const btn = root.querySelector('#career-submit'); btn.disabled = true; btn.textContent = 'Submitting demo application…';
    const outcome = form.querySelector('input[name=careerOutcome]:checked')?.value || 'success';
    const key = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const payload = { name: data.name, email: data.email, phone: data.phone, link: data.link, message: data.message, resume: data.resume ? { name: data.resume.name, size: data.resume.size } : null };
    const result = await submitMockForm({ kind: 'career', idempotencyKey: key, payload, outcome });
    busy = false; btn.disabled = false; btn.textContent = 'Submit demo application';
    if (!result.ok) { root.querySelector('#career-errors').innerHTML = `<div class="inline-status inline-status--error" role="alert"><strong>Demo submission failed</strong><p>${esc(result.message)}</p></div>`; return; }
    form.hidden = true; root.querySelector('#fill-career-demo').hidden = true;
    const success = root.querySelector('#career-success'); success.hidden = false;
    success.innerHTML = `<div class="success-card" id="career-success-card"><p class="eyebrow">Demo complete</p><h2>Application completed locally</h2><p><strong>No application was sent and no file was uploaded.</strong> This confirmation exists only so you can test the demo flow.</p><dl class="order-lines"><div><dt>Reference</dt><dd id="career-reference">${esc(result.reference)}</dd></div><div><dt>Applicant</dt><dd>${esc(data.name)} · ${esc(data.email)}</dd></div><div><dt>File</dt><dd>${data.resume ? esc(data.resume.name) + ' · local only' : 'No file attached'}</dd></div></dl><div class="form-actions"><a class="btn btn-primary" href="/careers">Back to careers ${icon('arrow')}</a><a class="btn btn-ghost" href="/home">Home</a></div></div>`;
  });
  root.querySelector('#fill-career-demo')?.addEventListener('click', fill);
}
