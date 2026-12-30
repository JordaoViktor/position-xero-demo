import { PLANS, PLAN_LIST, formatMoney, signupUrl, normalizeBilling } from './lib/pricing.js';

export function esc(value = '') {
  return String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

export function icon(name, cls = 'icon') {
  const paths = {
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    external: '<path d="M14 4h6v6M20 4l-9 9M10 5H5v14h14v-5"/>',
    sun: '<circle cx="12" cy="12" r="3.5"/><path d="M12 2v2.5M12 19.5V22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M2 12h2.5M19.5 12H22M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/>',
    moon: '<path d="M20 15.2A8.5 8.5 0 0 1 8.8 4 8.5 8.5 0 1 0 20 15.2Z"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    chevron: '<path d="m6 9 6 6 6-6"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    wa: '<path d="M20 11.6A8 8 0 0 1 8 18.7L4 20l1.4-3.8A8 8 0 1 1 20 11.6Z"/><path d="M9 9.5c.5 2.3 3.2 5 5.5 5.5"/>',
    phone: '<path d="M6 3h3l1.5 4-2 1.5a13 13 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A16 16 0 0 1 4 5.2 2 2 0 0 1 6 3Z"/>',
    copy: '<rect x="8" y="8" width="11" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h2"/>',
    lock: '<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  };
  return `<svg class="${esc(cls)}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${paths[name] || ''}</svg>`;
}

export function ext(href, label, cls = '') {
  return `<a class="${esc(cls)}" href="${esc(href)}" data-external="true" rel="noopener noreferrer">${label}</a>`;
}

export function demoNote(text = 'Recruitment demo · no real transactions') {
  return `<p class="demo-note" role="note">${esc(text)}</p>`;
}

function brandMark() {
  return `<svg class="brand-x" viewBox="0 0 32 32" fill="none" aria-hidden="true" focusable="false"><circle cx="16" cy="14.5" r="10" stroke="currentColor" stroke-width="1.3"/><ellipse cx="16" cy="14.5" rx="12" ry="4.6" stroke="currentColor" stroke-width="1" stroke-opacity="0.6" transform="rotate(-28 16 14.5)"/><circle cx="22.75" cy="7.6" r="2" fill="#56DFFF"/><path d="M16 24.5v4" stroke="#FF8A45" stroke-width="1.5" stroke-linecap="round"/></svg>`;
}

export function header({ active = '', variant = '' } = {}) {
  const nav = [
    ['/how-we-work', 'How it works'], ['/packages', 'Prices'], ['/work', 'Work'], ['/experience', 'Showcase'], ['/about', 'About'], ['/contact', 'Contact'],
  ];
  const links = nav.map(([href, label]) => `<a class="nav-link${active === href ? ' is-active' : ''}" href="${href}"${active === href ? ' aria-current="page"' : ''}>${label}</a>`).join('');
  const moreLinks = [
    ['/services', 'Services hub'], ['/seo', 'SEO packages'], ['/faq', 'FAQ'], ['/blog/', 'Blog'], ['/careers', 'Careers'], ['/website-cost-calculator-south-africa', 'Cost calculator'],
  ];
  return `
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header${variant === 'home' ? ' site-header--home' : ''}" data-site-header>
    <div class="wrap header-bar">
      <a class="brand" href="/home" aria-label="Position Xero demo home">
        ${brandMark()}
        <span>POSITION&nbsp;XERO</span>
      </a>
      <nav class="desktop-nav" aria-label="Primary">
        ${links}
        <details class="nav-more">
          <summary class="nav-link">More ${icon('chevron', 'icon icon-sm')}</summary>
          <div class="more-panel">
            ${moreLinks.map(([href, label]) => `<a href="${href}">${label}</a>`).join('')}
            <a href="/experience">Immersive showcase</a>
          </div>
        </details>
      </nav>
      <div class="header-actions">
        <button class="icon-btn theme-toggle" type="button" data-theme-toggle aria-label="Switch to dark mode" aria-pressed="false">${icon('moon')}<span class="theme-label">Dark</span></button>
        <a class="btn btn-primary btn-sm" href="/contact">${icon('phone')}<span>Contact</span></a>
        <button class="menu-toggle icon-btn" type="button" aria-expanded="false" aria-controls="mobile-menu" aria-label="Open menu">${icon('menu')}</button>
      </div>
    </div>
    <div class="mobile-menu" id="mobile-menu" hidden>
      <nav class="mobile-nav" aria-label="Mobile">
        ${nav.map(([href, label]) => `<a href="${href}"${active === href ? ' aria-current="page"' : ''}>${label}</a>`).join('')}
        ${moreLinks.map(([href, label]) => `<a href="${href}">${label}</a>`).join('')}
      </nav>
      <div class="mobile-menu-foot">
        <button class="btn btn-ghost btn-sm theme-toggle" type="button" data-theme-toggle aria-label="Switch to dark mode" aria-pressed="false">${icon('moon')}<span class="theme-label">Dark mode</span></button>
        <a class="btn btn-primary btn-sm" href="/contact">${icon('phone')}<span>Contact (demo)</span></a>
      </div>
    </div>
  </header>`;
}

export function footer() {
  return `
  <footer class="site-footer">
    <div class="wrap footer-grid">
      <div class="footer-brand">
        <a class="brand footer-logo" href="/home">${brandMark()}<span>POSITION&nbsp;XERO</span></a>
        <p>A fictional recruitment demo: coded websites, local SEO and AI search visibility for South African service businesses.</p>
        <p class="footer-demo">Recruitment demo · no real transactions</p>
      </div>
      <div class="footer-col"><h2>Explore</h2><a href="/home">Home</a><a href="/experience">Immersive showcase</a><a href="/packages">Website packages</a><a href="/work">Our work</a><a href="/about">About</a><a href="/contact">Contact</a></div>
      <div class="footer-col"><h2>Services</h2><a href="/services">All services</a><a href="/web-design-south-africa">Web design SA</a><a href="/seo-south-africa">SEO SA</a><a href="/ai-seo-south-africa">AI SEO SA</a><a href="/web-design-pretoria">Pretoria & Centurion</a><a href="/web-design-johannesburg">Johannesburg</a></div>
      <div class="footer-col"><h2>Resources</h2><a href="/how-we-work">How we work</a><a href="/faq">FAQ</a><a href="/blog/">Blog</a><a href="/website-cost-calculator-south-africa">Cost calculator</a><a href="/get-started">Onboarding brief</a><a href="/careers">Careers</a><a href="/seo">SEO packages</a></div>
      <div class="footer-col"><h2>Small print</h2><a href="/subscription-agreement">Subscription agreement</a><a href="/terms">Terms</a><a href="/privacy">Privacy</a><a href="/free-website-vs-website-builder">Builder vs coded guide</a><a href="/web-design-prices-south-africa">Web design prices</a></div>
    </div>
    <div class="wrap footer-bottom"><span>© 2026 Position Xero · South Africa — fictional demo</span><span>Not the official website. No data is sent.</span></div>
  </footer>`;
}

export function shell({ title, description, active = '', body }) {
  return {
    title: title ? `${title} | Position Xero Demo` : 'Position Xero Demo',
    description: description || 'Local recruitment demo of Position Xero services and flows. No real transactions.',
    body: `${header({ active })}<main id="main" tabindex="-1">${body}</main>${footer()}`,
  };
}

export function pageHero({ eyebrow, title, lede, actions = '', extra = '', klass = '', crumbs = [] }) {
  const crumbHtml = crumbs.length ? `<nav class="crumbs" aria-label="Breadcrumb">${crumbs.map(([href, label], i) => i === crumbs.length - 1 ? `<span aria-current="page">${esc(label)}</span>` : `<a href="${href}">${esc(label)}</a><span aria-hidden="true">/</span>`).join('')}</nav>` : '';
  return `
  <section class="page-hero ${klass}">
    <div class="wrap">
      ${crumbHtml}
      ${eyebrow ? `<p class="eyebrow">${esc(eyebrow)}</p>` : ''}
      <h1>${title}</h1>
      ${lede ? `<p class="page-lede">${lede}</p>` : ''}
      ${actions ? `<div class="hero-actions">${actions}</div>` : ''}
      ${extra || ''}
    </div>
  </section>`;
}

export function sectionBlock({ id = '', label = '', title = '', intro = '', body = '', className = '', band = '' }) {
  return `<section class="section ${band ? `band-${band}` : ''} ${className}"${id ? ` id="${esc(id)}"` : ''}><div class="wrap">${label ? `<p class="eyebrow">${esc(label)}</p>` : ''}${title ? `<h2 class="section-title">${title}</h2>` : ''}${intro ? `<p class="section-lede">${intro}</p>` : ''}${body}</div></section>`;
}

export function accordion(items, { id = 'faq', openFirst = false } = {}) {
  return `<div class="accordion" id="${esc(id)}">${items.map((it, i) => `
    <details class="acc-item"${openFirst && i === 0 ? ' open' : ''}>
      <summary><span>${esc(it.q)}</span>${icon('chevron', 'icon acc-icon')}</summary>
      <div class="acc-body"><p>${esc(it.a)}</p></div>
    </details>`).join('')}</div>`;
}

export function planCard(plan, { billing = 'monthly', currency = 'ZAR', compact = false, selected = false } = {}) {
  const bill = normalizeBilling(billing) || 'monthly';
  const amount = plan[bill][currency];
  const href = signupUrl({ planId: plan.id, billing: bill, currency });
  const originalMonthly = plan.monthly[currency];
  return `
  <article class="plan-card${plan.recommended ? ' is-recommended' : ''}${selected ? ' is-selected' : ''}${compact ? ' plan-card--compact' : ''}">
    <div class="plan-head"><h3>${esc(plan.name)}</h3>${plan.recommended ? '<span class="pill">Recommended</span>' : ''}</div>
    <p class="plan-price"><strong>${formatMoney(amount, currency)}</strong><span>/${bill === 'yearly' ? 'year' : 'month'}</span></p>
    <p class="plan-micro">${bill === 'yearly' ? '11 months · one month free' : `Illustrative monthly equivalent · ${formatMoney(originalMonthly, currency)}/month`}</p>
    <p class="plan-summary">${esc(plan.summary)}</p>
    <ul class="tick-list">${plan.features.slice(0, compact ? 4 : plan.features.length).map((f) => `<li>${icon('check')}<span>${esc(f)}</span></li>`).join('')}</ul>
    <a class="btn btn-${selected ? 'primary' : 'ghost'} btn-full" href="${esc(href)}">Choose ${esc(plan.name)} ${icon('arrow')}</a>
  </article>`;
}

export function comparisonTable(rows, { currency = 'ZAR', billing = 'monthly' } = {}) {
  return `<div class="table-scroll" tabindex="0" role="region" aria-label="Package comparison table, scroll horizontally">
    <table class="compare-table">
      <thead><tr><th scope="col">Feature</th>${PLAN_LIST.map((p) => `<th scope="col">${esc(p.name)}<small>${formatMoney(p[billing][currency], currency)}/${billing === 'yearly' ? 'yr' : 'mo'}</small></th>`).join('')}</tr></thead>
      <tbody>${rows.map(([label, ...vals]) => `<tr><th scope="row">${esc(label)}</th>${vals.map((v) => `<td>${v === true ? `<span class="yes" aria-label="Included">${icon('check')}</span>` : v === false ? '<span class="no" aria-label="Not included">—</span>' : esc(v)}</td>`).join('')}</tr>`).join('')}</tbody>
    </table></div>`;
}

export function breadcrumbs(items) {
  return `<nav class="crumbs" aria-label="Breadcrumb">${items.map(([href, label], i) => i === items.length - 1 ? `<span aria-current="page">${esc(label)}</span>` : `<a href="${href}">${esc(label)}</a><span aria-hidden="true">/</span>`).join('')}</nav>`;
}

export function finalCta({ title = 'Ready for your website?', text = 'Send us your business name and what you do. We take it from there.', primary = ['/packages', 'See the packages'], secondary = ['/contact', 'Contact us'] } = {}) {
  return `<section class="final-cta band-navy"><div class="wrap final-grid"><div><p class="eyebrow">Next step</p><h2>${esc(title)}</h2><p>${esc(text)}</p></div><div class="final-actions"><a class="btn btn-yellow" href="${primary[0]}">${esc(primary[1])} ${icon('arrow')}</a><a class="btn btn-outline-light" href="${secondary[0]}">${esc(secondary[1])}</a><a class="btn btn-outline-light" href="/contact">${icon('phone')}<span>Contact preview</span></a></div></div></section>`;
}

export function outcomeControl(name = 'outcome', value = 'success') {
  return `<fieldset class="outcome-control"><legend>Demo outcome</legend><label><input type="radio" name="${esc(name)}" value="success"${value === 'success' ? ' checked' : ''}> Success</label><label><input type="radio" name="${esc(name)}" value="failure"${value === 'failure' ? ' checked' : ''}> Simulated failure</label>${name === 'paymentOutcome' ? `<label><input type="radio" name="${name}" value="cancel"${value === 'cancel' ? ' checked' : ''}> Cancel</label>` : ''}</fieldset>`;
}

export function errorSummary(errors, id = 'error-summary') {
  const list = Object.values(errors).filter(Boolean);
  if (!list.length) return '';
  return `<div class="form-error-summary" id="${id}" role="alert" tabindex="-1"><strong>Please check the following:</strong><ul>${list.map((e) => `<li>${esc(e)}</li>`).join('')}</ul></div>`;
}

export function field({ id, name, label, type = 'text', value = '', error = '', required = false, placeholder = '', autocomplete = '', hint = '', min = '', max = '', step = '', options = null, attributes = '' }) {
  const req = required ? ' required' : '';
  const err = error ? ` aria-invalid="true" aria-describedby="${esc(id)}-error"` : '';
  const common = `id="${esc(id)}" name="${esc(name)}"${req}${err}${attributes ? ' ' + attributes : ''}`;
  const labelHtml = `<label for="${esc(id)}">${esc(label)}${required ? ' <span class="req" aria-hidden="true">*</span>' : ''}</label>`;
  let input;
  if (type === 'textarea') input = `<textarea ${common} rows="4" placeholder="${esc(placeholder)}">${esc(value)}</textarea>`;
  else if (options) input = `<select ${common}>${options.map((o) => `<option value="${esc(o.value ?? o)}"${String(o.value ?? o) === String(value) ? ' selected' : ''}>${esc(o.label ?? o)}</option>`).join('')}</select>`;
  else input = `<input ${common} type="${esc(type)}" value="${esc(value)}" placeholder="${esc(placeholder)}"${autocomplete ? ` autocomplete="${esc(autocomplete)}"` : ''}${min !== '' ? ` min="${esc(min)}"` : ''}${max !== '' ? ` max="${esc(max)}"` : ''}${step !== '' ? ` step="${esc(step)}"` : ''}>`;
  return `<div class="field${error ? ' has-error' : ''}">${labelHtml}${input}${hint ? `<p class="field-hint">${esc(hint)}</p>` : ''}${error ? `<p class="field-error" id="${esc(id)}-error">${esc(error)}</p>` : ''}</div>`;
}
