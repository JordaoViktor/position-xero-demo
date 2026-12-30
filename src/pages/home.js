import { PLANS, PLAN_LIST, formatMoney, PACKAGE_FEATURE_ROWS, PACKAGE_FAQS } from '../lib/pricing.js';
import { PROJECTS, HOME_FAQS, PACKAGE_PROMISES, SNAPSHOT } from '../content.js';
import { esc, icon, ext, planCard, sectionBlock, accordion, finalCta, pageHero, comparisonTable, outcomeControl, field } from '../ui.js';

const WA = 'https://wa.me/27662412155?text=Hi%20Position%20Xero%2C%20I%27d%20like%20a%20website%20for%20my%20business.';

function heroArt() {
  return `<div class="hero-art" aria-hidden="true">
    <div class="hero-orbit orbit-a"></div>
    <div class="hero-orbit orbit-b"></div>
    <span class="hero-spark s1"></span><span class="hero-spark s2"></span><span class="hero-spark s3"></span><span class="hero-spark s4"></span><span class="hero-spark s5"></span>
    <div class="hero-browser">
      <div class="hb-top"><i></i><i></i><i></i></div>
      <div class="hb-screen"><span class="hb-line hb-l1"></span><span class="hb-line hb-l2"></span><span class="hb-line hb-l3"></span><span class="hb-button"></span></div>
    </div>
    <div class="hero-cursor"></div>
    <div class="hero-shadow"></div>
  </div>`;
}

export function renderHome(ctx) {
  const currency = ctx.currency;
  const billing = ctx.homeBilling || 'monthly';
  const featured = PROJECTS.filter((p) => p.featuredHome);
  const body = `
  <section class="home-hero">
    <div class="wrap home-hero-grid">
      <div class="home-hero-copy">
        <p class="hero-kicker">Free website design · South Africa</p>
        <h1>We build your website <mark>for free.</mark></h1>
        <p class="hero-special"><span title="Reference snapshot observed ${SNAPSHOT}; not a live commercial offer">Christmas special</span><small class="sr-only">Reference snapshot observed ${SNAPSHOT}; not a live commercial offer.</small></p>
        <p class="hero-sub">Then <strong>from ${formatMoney(PLANS.minimum.monthly[currency], currency)} a month</strong> to host it and look after it. Live in 7 days. No contract.</p>
        <div class="hero-actions">
          ${ext(WA, `${icon('wa')}<span>WhatsApp us</span>`, 'btn btn-yellow btn-hero')}
          <a class="btn btn-ghost btn-hero" href="/experience">See our immersive showcase</a>
        </div>
        <p class="hero-call">or call ${ext('tel:+27662412155', '066 241 2155', 'hero-phone')}</p>
      </div>
      ${heroArt()}
    </div>
  </section>

  ${sectionBlock({ id: 'how-it-works', title: 'How it works', band: 'navy', className: 'home-steps', body: `
    <div class="steps-grid">
      <article class="step-card"><span class="step-number">1</span><div class="step-copy"><h3>Pick a package</h3><p>Sign up and pay by card in 2 minutes, or WhatsApp us first.</p></div><a href="/packages">Compare packages ${icon('arrow')}</a></article>
      <article class="step-card"><span class="step-number">2</span><div class="step-copy"><h3>We build it</h3><p>Tell us about your business and send your logo and photos. We write and build your site in 7 days.</p></div><a href="/how-we-work">See the 7-day process ${icon('arrow')}</a></article>
      <article class="step-card"><span class="step-number">3</span><div class="step-copy"><h3>You’re live</h3><p>We connect your domain and launch. Then we look after the site and make small changes each month.</p></div><a href="/work">See sites we’ve built ${icon('arrow')}</a></article>
    </div>` }) }

  ${sectionBlock({ id: 'packages', label: 'One monthly price', title: 'Built free, then from R499 a month', intro: `Every package includes the website build, hosting, maintenance and a monthly change allowance. Prices below are a dated reference snapshot (${SNAPSHOT}).`, className: 'home-pricing', body: `
    <div class="control-row">
      <div class="segmented" role="group" aria-label="Billing period">
        <button type="button" class="seg-btn${billing === 'monthly' ? ' is-active' : ''}" data-home-billing="monthly" aria-pressed="${billing === 'monthly'}">Monthly</button>
        <button type="button" class="seg-btn${billing === 'yearly' ? ' is-active' : ''}" data-home-billing="yearly" aria-pressed="${billing === 'yearly'}">Yearly <span>1 month free</span></button>
      </div>
      <div class="segmented" role="group" aria-label="Display currency">
        <button type="button" class="seg-btn${currency === 'ZAR' ? ' is-active' : ''}" data-home-currency="ZAR" aria-pressed="${currency === 'ZAR'}">ZAR</button>
        <button type="button" class="seg-btn${currency === 'USD' ? ' is-active' : ''}" data-home-currency="USD" aria-pressed="${currency === 'USD'}">USD</button>
      </div>
    </div>
    <div class="plans-grid home-plans">${PLAN_LIST.map((p) => planCard(p, { billing, currency })).join('')}</div>
    <div class="table-heading"><h3>Everything in each package</h3><a class="text-link" href="/packages">Full comparison ${icon('arrow')}</a></div>
    ${comparisonTable(PACKAGE_FEATURE_ROWS, { currency, billing })}
    <p class="micro-note">Domain registration/renewal is extra at cost. Shop, booking and larger builds are quoted separately. USD is a clearly labelled demo fixture observed in a USD locale — no live exchange rate is fetched.</p>
  ` }) }

  ${sectionBlock({ label: 'Sites we’ve built', title: 'Websites that do a real job for local businesses', band: 'navy', className: 'home-work', body: `
    <div class="work-feature-grid">${featured.map((p) => `
      <article class="work-feature-card">
        <a class="work-feature-art" href="/work#${esc(p.id)}" aria-label="View ${esc(p.name)} in our work">
          ${projectArt(p, 'small')}
        </a>
        <div class="work-feature-copy"><p class="eyebrow">${esc(p.stack)}</p><h3><a href="/work#${esc(p.id)}">${esc(p.name)}</a></h3><p>${esc(p.summary)}</p></div>
      </article>`).join('')}
    </div>
    <div class="section-actions"><a class="btn btn-yellow" href="/work">See the full portfolio ${icon('arrow')}</a><span class="micro-note micro-note--light">Public project names and domains are used as a dated reference snapshot. Visuals are original demo placeholders.</span></div>
  ` }) }

  ${sectionBlock({ label: 'Our promise to you', title: 'Straightforward by design', className: 'promises-section', body: `
    <div class="promise-grid">${PACKAGE_PROMISES.map((p, i) => `<article class="promise-card"><span class="promise-num">0${i + 1}</span><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></article>`).join('')}</div>
    <div class="promise-strip"><div><strong>7 days</strong><span>Target launch after details received</span></div><div><strong>0</strong><span>Long lock-in contracts</span></div><div><strong>100%</strong><span>Your domain and files stay yours</span></div><div><strong>4</strong><span>Clear packages, one monthly price</span></div></div>
  ` }) }

  ${sectionBlock({ label: 'Questions', title: 'The things business owners ask first', className: 'home-faq', body: accordion(HOME_FAQS, { id: 'home-faq', openFirst: true }) + `<p class="center-link"><a class="text-link" href="/faq">Read all frequently asked questions ${icon('arrow')}</a></p>` }) }

  ${finalCta({ title: 'Ready for a website that pulls its weight?', text: 'Compare the packages, or send a quick demo enquiry. Nothing is charged or sent from this local build.' })}
  `;
  return { title: 'Free website design South Africa, from R499/month', description: 'Local demo of the Position Xero conventional homepage: website packages, portfolio, promises and FAQs.', body };
}

function projectArt(p, size = '') {
  const c = p.demoVisual.colors;
  return `<div class="project-art project-art--${esc(size)}" style="--art-a:${esc(c[0])};--art-b:${esc(c[1])};--art-c:${esc(c[2])}"><span class="art-label">${esc(p.demoVisual.label)}</span><strong>${esc(p.demoVisual.motif)}</strong><span class="art-domain">${esc(p.domain)}</span></div>`;
}

export function mountHome(root, ctx) {
  root.querySelectorAll('[data-home-billing]').forEach((btn) => btn.addEventListener('click', () => {
    ctx.homeBilling = btn.dataset.homeBilling;
    ctx.rerenderPreserveScroll();
  }));
  root.querySelectorAll('[data-home-currency]').forEach((btn) => btn.addEventListener('click', () => {
    ctx.setCurrency(btn.dataset.homeCurrency);
    ctx.rerenderPreserveScroll();
  }));
}
