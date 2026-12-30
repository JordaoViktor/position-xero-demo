import { PLAN_LIST, PACKAGE_FEATURE_ROWS, PACKAGE_FAQS, formatMoney, signupUrl, normalizeBilling } from '../lib/pricing.js';
import { SNAPSHOT, PACKAGE_PROMISES, SMALL_CHANGES } from '../content.js';
import { esc, icon, ext, planCard, sectionBlock, accordion, finalCta, pageHero, comparisonTable } from '../ui.js';

const WA = 'https://wa.me/27662412155?text=Hi%20Position%20Xero%2C%20I%27d%20like%20to%20understand%20the%20website%20packages.';

export function renderPackages(ctx) {
  const currency = ctx.currency;
  const billing = normalizeBilling(ctx.packagesBilling || 'monthly');
  const minPlan = PLAN_LIST[0];
  const fromPrice = formatMoney(minPlan.monthly[currency], currency);
  const body = `
  ${pageHero({
    eyebrow: 'Website packages', klass: 'packages-hero',
    crumbs: [['/home', 'Home'], ['/packages', 'Website packages']],
    title: `Website packages:<span class="hero-subtitle">your site built free, then from ${esc(fromPrice)} a month</span>`,
    lede: `We build your website, host it and look after it, from ${esc(fromPrice)} a month. Built free. Live in 7 days. No contract. Wrapping up a <a href="/free-website-vs-website-builder">free website builder or a site built for you</a>? Compare the real costs.`,
    actions: ext(WA, `${icon('wa')}<span>WhatsApp us</span>`, 'btn btn-yellow'),
  }) }

  ${sectionBlock({ id: 'plans', title: 'Built free, then a monthly price', intro: 'Each package has everything in the one before it. Your domain is not included; we can register it for you at cost.', className: 'packages-shop', body: `
    <div class="control-row">
      <div class="segmented" role="group" aria-label="Billing period">
        <button type="button" class="seg-btn${billing === 'monthly' ? ' is-active' : ''}" data-packages-billing="monthly" aria-pressed="${billing === 'monthly'}">Monthly</button>
        <button type="button" class="seg-btn${billing === 'yearly' ? ' is-active' : ''}" data-packages-billing="yearly" aria-pressed="${billing === 'yearly'}">Yearly <span>1 month free</span></button>
      </div>
      <div class="segmented" role="group" aria-label="Display currency">
        <button type="button" class="seg-btn${currency === 'ZAR' ? ' is-active' : ''}" data-packages-currency="ZAR" aria-pressed="${currency === 'ZAR'}">ZAR</button>
        <button type="button" class="seg-btn${currency === 'USD' ? ' is-active' : ''}" data-packages-currency="USD" aria-pressed="${currency === 'USD'}">USD</button>
      </div>
    </div>
    <div class="plans-grid plans-grid--four">${PLAN_LIST.map((p) => planCard(p, { billing, currency })).join('')}</div>
    <div class="package-illustration" aria-hidden="true">
      <div class="pi-step"><span>01</span><strong>Free coded build</strong><small>Up to 5 focused pages</small></div><div class="pi-line"></div>
      <div class="pi-step"><span>02</span><strong>Hosting &amp; care</strong><small>Maintenance included</small></div><div class="pi-line"></div>
      <div class="pi-step"><span>03</span><strong>Monthly changes</strong><small>From 30 minutes up to 4 hours</small></div><div class="pi-line"></div>
      <div class="pi-step"><span>04</span><strong>Search growth</strong><small>SEO from Standard upward</small></div>
    </div>
    <p class="micro-note">Yearly billing is 11 monthly payments for 12 months. Domain registration/renewal is extra at cost. USD figures are an explicit demo fixture observed in a USD locale. Prices are a dated reference snapshot.</p>
  ` }) }

  <span id="more" aria-hidden="true"></span>
  ${sectionBlock({ id: 'compare', label: 'Everything in each package', title: 'Compare the four packages side by side', intro: 'Scroll horizontally on a smaller screen. Included features are based on the public page snapshot observed for this demo.', band: 'white', className: 'packages-compare', body: comparisonTable(PACKAGE_FEATURE_ROWS, { currency, billing }) + `<div class="compare-actions"><a class="btn btn-primary" href="${esc(signupUrl({ planId: 'standard', billing, currency }))}">Start with Standard ${icon('arrow')}</a><a class="btn btn-ghost" href="/website-cost-calculator-south-africa">Estimate a custom project ${icon('arrow')}</a></div>` }) }

  ${sectionBlock({ label: 'How a pay-monthly website works', title: 'One fee covers the build, hosting and ongoing care', className: 'why-monthly', body: `
    <div class="three-col">${[
      ['Build included', 'We design and code your site from scratch — no separate R15,000 build invoice before you can go live.'],
      ['Hosting and upkeep', 'Fast hosting, security updates, backups and technical maintenance are part of the monthly service.'],
      ['Small changes each month', 'Send text edits, new photos or a short notice inside your monthly allowance. We handle the updates.'],
    ].map(([h, p]) => `<article class="stack-card"><h3>${esc(h)}</h3><p>${esc(p)}</p></article>`).join('')}</div>
    <div class="yearly-callout"><div><p class="eyebrow">Pay for 11 months, get 12</p><h3>Yearly billing gives you one month free</h3><p>For example, Minimum is ${formatMoney(minPlan.yearly[currency], currency)} a year — 11 monthly payments for 12 months. Switch billing above to see every plan.</p></div><a class="btn btn-yellow" href="#plans">See yearly prices ${icon('arrow')}</a></div>
  ` }) }

  ${sectionBlock({ label: 'Our promises', title: 'Promises we can stand behind', band: 'navy', className: 'package-promises', body: `<div class="promise-grid">${PACKAGE_PROMISES.map((p, i) => `<article class="promise-card"><span class="promise-num">0${i + 1}</span><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></article>`).join('')}</div>` }) }

  ${sectionBlock({ label: 'Changes and limits', title: 'What counts as a small change', band: 'white', className: 'small-changes', body: `<div class="three-col">${SMALL_CHANGES.map((c, i) => `<article class="stack-card"><span class="promise-num">0${i + 1}</span><h3>${esc(c.title)}</h3><p>${esc(c.text)}</p></article>`).join('')}</div>` }) }

  ${sectionBlock({ label: 'Questions about the packages', title: 'Before you choose', band: 'white', className: 'packages-faq', body: accordion([...PACKAGE_FAQS, ...PACKAGE_PROMISES.slice(0, 0)], { id: 'package-faq' }) + `<p class="center-link"><a class="text-link" href="/faq">More questions about getting started ${icon('arrow')}</a></p>` }) }

  ${finalCta({ title: 'Let’s get your website live', text: 'Choose a plan to start the demo sign-up flow. Every payment and receipt in this build is simulated locally.' })}
  `;
  return { title: 'Website packages from R499/month', description: 'Compare the four Position Xero website packages: Minimum, Standard, Growth and Full House.', body };
}

export function mountPackages(root, ctx) {
  root.querySelectorAll('[data-packages-billing]').forEach((btn) => btn.addEventListener('click', () => {
    ctx.packagesBilling = btn.dataset.packagesBilling;
    ctx.rerenderPreserveScroll();
  }));
  root.querySelectorAll('[data-packages-currency]').forEach((btn) => btn.addEventListener('click', () => {
    ctx.setCurrency(btn.dataset.packagesCurrency);
    ctx.rerenderPreserveScroll();
  }));
}
