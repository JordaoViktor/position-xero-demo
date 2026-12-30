import {
  PLAN_LIST, PACKAGE_FAQS, formatMoney, signupUrl,
} from '../lib/pricing.js';
import {
  PROJECTS, HOME_FAQS, GUIDES, ARTICLES, GUIDE_BY_PATH, ARTICLE_BY_PATH, PACKAGE_PROMISES, SMALL_CHANGES, SNAPSHOT,
} from '../content.js';
import { SERVICE_PAGES, COGNEXA_PAGE, FAQ_GROUPS, LEGAL_PAGES, CAREERS } from '../content-pages.js';
import {
  esc, icon, ext, pageHero, sectionBlock, accordion, finalCta, planCard, breadcrumbs, field, demoNote,
} from '../ui.js';

import { legacyAliasesFor } from '../data/demo-aliases.js';

// Legacy saved-link anchors resolved through the shared compatibility table.
function legacyAnchorsFor(projectId) {
  return legacyAliasesFor(projectId)
    .map((alias) => `<span class="legacy-anchor" id="${esc(alias)}" data-alias-for="${esc(projectId)}" aria-hidden="true"></span>`)
    .join('');
}

function projectArt(p, extraClass = '') {
  const c = (p.demoVisual && p.demoVisual.colors) || ['#05070a', '#2ee6ff', '#ff6a1f'];
  const motif = (p.demoVisual && p.demoVisual.motif) || p.name;
  const label = (p.demoVisual && p.demoVisual.label) || 'Interface study';
  return `<div class="project-art ${extraClass}" style="--art-a:${esc(c[0])};--art-b:${esc(c[1])};--art-c:${esc(c[2])}">
    <span class="art-label">${esc(label)} · simulated demo visual</span>
    <div class="art-browser"><div class="art-browser-bar"><i></i><i></i><i></i><span>${esc(p.domain)}</span></div><div class="art-stage"><strong>${esc(motif)}</strong><span>${esc(p.name)}</span></div></div>
    <div class="art-phone"><i></i><strong>${esc(String(motif).slice(0, 3))}</strong><span></span></div>
    <span class="art-domain">${esc(p.domain)}</span>
  </div>`;
}

// ---------- Work ----------
export function renderWork(ctx) {
  const body = `
  ${pageHero({ eyebrow: 'Portfolio · simulated demo', klass: 'work-hero', crumbs: [['/home', 'Home'], ['/work', 'Our work']], title: 'Our work — fictional portfolio demo', lede: 'Simulated case studies for this recruitment demo: every business, interface and metric below is invented. No real clients, real results or live sites are shown; the artwork is original demo visuals.' }) }
  <nav class="work-jump" aria-label="Projects on this page"><div class="wrap work-jump-inner">${PROJECTS.map((p) => `<a href="#${esc(p.id)}">${esc(p.name)}</a>`).join('')}</div></nav>
  <section class="section band-paper" id="work-list"><div class="wrap work-list">
    ${PROJECTS.map((p, i) => {
      const metric = p.metric ? `<p class="micro-note">Illustrative metric: ${esc(p.metric.value)} ${esc(p.metric.label)}. Simulated, not a real result.</p>` : '';
      const sector = p.sector || 'Demo project';
      const stack = p.stack || 'Demo stack';
      const href = p.href || `#${p.id}`;
      const action = p.type === 'internal'
        ? `<a class="btn btn-primary btn-sm" href="/experience">Open the experience ${icon('arrow')}</a>`
        : `<a class="btn btn-primary btn-sm" href="${esc(href)}">View case card ${icon('arrow')}</a>`;
      return `
      <article class="work-project${i % 2 ? ' work-project--flip' : ''}" id="${esc(p.id)}">
        ${legacyAnchorsFor(p.id)}
        <div class="work-project-art">${projectArt(p, 'project-art--wide')}</div>
        <div class="work-project-copy">
          <p class="eyebrow">${String(i + 1).padStart(2, '0')} / Simulated case study · ${esc(sector)}</p>
          <h2>${esc(p.name)}</h2>
          <p>${esc(p.summary)}</p>
          <dl class="project-meta"><div><dt>Demo domain</dt><dd>${esc(p.domain)}</dd></div><div><dt>Demo stack</dt><dd>${esc(stack)}</dd></div></dl>
          ${metric}
          <div class="work-project-actions">
            ${action}
            <span class="micro-note">Fictional business and original demo visual; no real client or result is represented.</span>
          </div>
        </div>
      </article>`;
    }).join('')}
  </div></section>
  <section class="section band-navy work-return"><div class="wrap split-cta"><div><p class="eyebrow">The immersive version</p><h2>Want the full scroll-driven story?</h2><p>The showcase takes the same simulated projects through a 3D gallery, the revenue calculator and the illustrative seven-day process.</p></div><a class="btn btn-yellow" href="/experience">Return to /experience ${icon('arrow')}</a></div></section>
  ${finalCta({ title: 'Want a site like these?', text: 'Start with the packages or send a demo enquiry. These case studies are simulated; nothing here links to a real client site.' })}
  `;
  return { title: 'Our work — simulated demo portfolio', description: 'Simulated case studies with invented businesses and illustrative metrics for the Position Xero recruitment demo.', body };
}

// ---------- About ----------
export function renderAbout(ctx = {}) {
  const currency = ctx.currency || 'ZAR';
  const fromPrice = formatMoney(PLAN_LIST[0].monthly[currency], currency);
  const body = `
  ${pageHero({ eyebrow: 'About · fictional demo studio', klass: 'about-hero', crumbs: [['/home', 'Home'], ['/about', 'About']], title: 'About Position Xero: a fictional demo studio', lede: `Position Xero is a fictional, founder-led web studio invented for this recruitment demo. In this made-up scenario it serves a South African market with hand-coded websites and monthly care: the build is free, then from ${esc(fromPrice)} a month in illustrative demo prices.`,
    actions: `<a class="btn btn-primary" href="/packages">See the packages ${icon('arrow')}</a><a class="btn btn-ghost" href="/contact">Talk to us ${icon('arrow')}</a>` }) }
  ${sectionBlock({ label: 'Our story', title: 'Why this demo studio exists', className: 'about-story', body: `<div class="two-col-copy"><p>This is a fictional scenario, not a real company. In the story, the studio starts where a small business’s enquiries start: its website, and the SEO that puts it in front of people already searching. That is the work its fictional founders come from.</p><p>The scenario is about good local businesses losing work to unclear websites. The demo studio exists to show how a site could be fast, direct and looked after every month, with ownership and illustrative pricing that are easy to understand.</p></div>` }) }
  ${sectionBlock({ label: 'How we work with you', title: 'Three principles that shape every project', band: 'navy', body: `<div class="three-col">${[
    ['Built in code', 'Every package site is coded by hand, so the page carries only what it needs and stays quick on a phone. No page-builder plugin stack.'],
    ['Prices in the open', 'The demo packages start at R499 a month and include the build, hosting and a change allowance. These are illustrative demo prices; what is extra is named before work starts.'],
    ['Yours to keep', 'In this scenario your domain, content and site files stay yours. You can move to another developer; the work you paid for belongs to you.'],
  ].map(([h, p], i) => `<article class="stack-card"><span class="promise-num">0${i + 1}</span><h3>${esc(h)}</h3><p>${esc(p)}</p></article>`).join('')}</div>` }) }
  ${sectionBlock({ label: 'Meet the demo team', title: 'The fictional people in this scenario', className: 'founders-section', body: `
    <div class="founders-grid">
      <article class="founder-card"><div class="founder-avatar" aria-hidden="true">AM</div><div><h3>Ava Mercer</h3><p class="eyebrow">Co-founder · product &amp; delivery</p><p>Fictional persona for this demo. Leads the build and the customer journey in the scenario, turning a business brief into a site that explains the offer and makes the next step easy.</p></div></article>
      <article class="founder-card"><div class="founder-avatar founder-avatar--alt" aria-hidden="true">NB</div><div><h3>Noah Brink</h3><p class="eyebrow">Co-founder · engineering &amp; growth</p><p>Fictional persona for this demo. Focuses on the online systems behind the scenario’s growth: how leads arrive, how they are answered and what happens after a site goes live.</p></div></article>
    </div>
    <p class="micro-note">Fictional personas for this recruitment demo — not real people. Monogram placeholders are original to this demo.</p>` }) }
  ${finalCta({ title: 'Let’s get your website live', text: 'See the packages, or ask a question about your project. Nothing is sent from this demo.' })}
  `;
  return { title: 'About Position Xero: a fictional demo studio', description: 'Fictional web studio scenario for the Position Xero recruitment demo — invented personas and illustrative demo prices.', body };
}

// ---------- How we work ----------
export function renderHowWeWork() {
  const steps = [
    ['Day 0', 'A 15-minute call', 'Tell us what the business needs, who the customers are and where the website should send them. You do not need a finished brief.'],
    ['Day 1–2', 'Plan and content', 'We turn the call into a page plan and a simple content list. You send the required words, logo, photos and access details.'],
    ['Day 3–4', 'Build', 'We build the site in code and write the first draft around your services. Demo forms, contact buttons and tracking placeholders are connected.'],
    ['Day 5', 'Review and refine', 'You review the staged site on desktop and phone and send one consolidated set of changes. We refine the structure and details.'],
    ['Day 6–7', 'Launch', 'We connect the domain, check the live site and hand over the basics. Your monthly care and change time then continue.'],
  ];
  const body = `
  ${pageHero({ eyebrow: 'How we work · illustrative demo process', klass: 'process-hero', crumbs: [['/home', 'Home'], ['/how-we-work', 'How we work']], title: 'From a 15-minute call to a live website in 7 days', lede: 'A calm, structured demo process that starts with a short call and ends with a site you understand and own. The timeline is illustrative for this fictional studio.',
    actions: `<a class="btn btn-primary" href="/packages">See the packages ${icon('arrow')}</a><a class="btn btn-ghost" href="/contact">Ask a question ${icon('arrow')}</a>` }) }
  ${sectionBlock({ label: 'The 7-day flow', title: 'How it works', className: 'process-steps', body: `<ol class="timeline">${steps.map(([day, title, text]) => `<li><span class="timeline-day">${esc(day)}</span><div><h3>${esc(title)}</h3><p>${esc(text)}</p></div></li>`).join('')}</ol><p class="micro-note">This seven-day flow is an illustrative demo process for a fictional studio, not a real service promise. Larger, shop or booking projects would need their own timeline.</p>` }) }
  ${sectionBlock({ label: 'What we need from you', title: 'Send these details once — not in fifty messages', band: 'navy', className: 'what-to-send', body: `<div class="three-col">${[
    ['Business basics', 'Your business name, the services you sell, the areas you serve and the way customers normally contact you.'],
    ['Proof and pictures', 'A logo and photos if you have them, plus any reviews or examples of work you are happy to show.'],
    ['Access details', 'Where your domain is registered and whether you already have email or an old website. Use the onboarding form so it is in one place.'],
  ].map(([h, p]) => `<article class="stack-card"><h3>${esc(h)}</h3><p>${esc(p)}</p></article>`).join('')}</div>` }) }
  ${sectionBlock({ label: 'Every month after launch', title: 'The website keeps getting looked after', className: 'after-launch', body: `<div class="two-col-copy"><div><h3>This is not “launch and disappear”.</h3><p>In this demo scenario, hosting, maintenance, backups and small changes are part of the monthly service. Your package sets the change allowance and reporting level, so there is no surprise invoice each time a photo changes.</p></div><div><h3>What a small change looks like</h3><p>Text edits, swapping a photo, updating hours, adding a service to an existing page or publishing a short notice. New pages, shops and campaigns are quoted separately.</p></div></div>` }) }
  ${sectionBlock({ label: 'Demo commitments', title: 'What the demo studio commits to in the scenario', band: 'navy', className: 'process-promises', body: `<div class="promise-grid">${PACKAGE_PROMISES.map((p, i) => `<article class="promise-card"><span class="promise-num">0${i + 1}</span><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></article>`).join('')}</div>` }) }
  ${sectionBlock({ label: 'Working together', title: 'Online-first, direct with the fictional demo team', className: 'founders-section', body: `<div class="two-col-copy"><p>In this scenario most work never needs a formal office meeting. Calls, previews, content and feedback happen through the demo forms on this site, which keeps the process quick and everything written down. No real message is sent from this demo.</p><p>You deal with the demo team — Ava and Noah, fictional personas — rather than a chain of account managers. This is a recruitment demo, so there is no real office, team or in-person kick-off.</p></div><div class="founders-grid founders-grid--small"><article class="founder-card"><div class="founder-avatar" aria-hidden="true">AM</div><div><h3>Ava Mercer</h3><p class="eyebrow">Co-founder · fictional persona</p></div></article><article class="founder-card"><div class="founder-avatar founder-avatar--alt" aria-hidden="true">NB</div><div><h3>Noah Brink</h3><p class="eyebrow">Co-founder · fictional persona</p></div></article></div>` }) }
  ${finalCta({ title: 'Ready to start the 7-day build?', text: 'Pick a package or tell us what you need. The local demo will not send or charge anything.' })}
  `;
  return { title: 'How we build your website in 7 days — illustrative demo process', description: 'An illustrative demo process for a fictional studio: the seven-day build flow, what to send and how monthly care works in the scenario.', body };
}

// ---------- FAQ ----------
export function renderFaq(ctx = {}) {
  const currency = ctx.currency || 'ZAR';
  const fromPrice = formatMoney(PLAN_LIST[0].monthly[currency], currency);
  const body = `
  ${pageHero({ eyebrow: 'Frequently asked questions', klass: 'faq-hero', crumbs: [['/home', 'Home'], ['/faq', 'FAQ']], title: 'Questions about our website packages', lede: `Your website is built free, then from ${esc(fromPrice)} a month in illustrative demo prices. Here is what that means, what the monthly price pays for and what stays yours.`,
    actions: `<a class="btn btn-yellow" href="/contact">Contact preview</a><a class="btn btn-ghost" href="/packages">See the packages</a>` }) }
  <section class="section band-paper faq-page"><div class="wrap faq-wrap">
    ${FAQ_GROUPS.map((g, i) => `<section class="faq-group" aria-labelledby="faq-group-${i}">${i === 0 ? `<div class="faq-group-head"><h2 id="faq-group-${i}" class="section-title">${esc(g.title)}</h2><div class="faq-currency"><span>Prices in</span><div class="segmented" role="group" aria-label="Display currency"><button type="button" class="seg-btn${currency === 'ZAR' ? ' is-active' : ''}" data-faq-currency="ZAR" aria-pressed="${currency === 'ZAR'}">ZAR</button><button type="button" class="seg-btn${currency === 'USD' ? ' is-active' : ''}" data-faq-currency="USD" aria-pressed="${currency === 'USD'}">USD</button></div></div></div>` : `<h2 id="faq-group-${i}" class="section-title">${esc(g.title)}</h2>`}${accordion(g.items, { id: `faq-group-${i}` })}</section>`).join('')}
    <div class="faq-links"><a href="/how-we-work">How the 7-day build works ${icon('arrow')}</a><a href="/work">See the demo cases ${icon('arrow')}</a><a href="/packages">Compare packages ${icon('arrow')}</a><a href="/contact">Contact the team ${icon('arrow')}</a></div>
  </div></section>
  ${finalCta({ title: 'Still unsure which package fits?', text: 'Use the cost calculator or send a demo enquiry. We will never ask for card details in this demo.' })}
  `;
  return { title: 'FAQ — website packages, SEO and ownership', description: 'Answers to common questions about the Position Xero demo website packages and monthly service.', body };
}

export function mountFaq(root, ctx) {
  root.querySelectorAll('[data-faq-currency]').forEach((btn) => btn.addEventListener('click', () => {
    ctx.setCurrency(btn.dataset.faqCurrency);
    ctx.rerenderPreserveScroll();
  }));
}

// ---------- Blog index ----------
const SEO_ORDER = ['/blog/local-or-national-seo', '/blog/does-blogging-help-seo', '/blog/what-is-seo', '/blog/how-long-does-seo-take', '/blog/local-seo-for-service-businesses', '/blog/how-to-get-your-business-on-google', '/blog/why-competitor-ranks-higher', '/blog/what-is-position-zero'];
const AI_ORDER = ['/blog/what-is-ai-seo', '/blog/how-to-rank-in-google-ai-overviews', '/blog/track-ai-traffic-google-analytics'];

function articleCard(a, featured = false) {
  const href = a.path;
  const cat = a.category.toUpperCase();
  return `<article class="article-card${featured ? ' article-card--featured' : ''}"><a class="article-card-link" href="${esc(href)}"><span class="article-cat">${esc(cat)}</span><h3>${esc(a.title)}</h3><p>${esc(a.summary)}</p><span class="article-more">Read guide ${icon('arrow')}</span></a></article>`;
}

export function renderBlogIndex() {
  const web = [...GUIDES, ...ARTICLES.filter((a) => a.category === 'Websites')];
  const sorder = SEO_ORDER.map((p) => ARTICLE_BY_PATH[p]).filter(Boolean);
  const ai = AI_ORDER.map((p) => ARTICLE_BY_PATH[p]).filter(Boolean);
  // Any authored article not placed by the explicit demo ordering still appears.
  const placed = new Set([...web, ...sorder, ...ai].map((a) => a.path));
  for (const a of ARTICLES) if (!placed.has(a.path)) { if (a.category === 'SEO') sorder.push(a); else if (a.category === 'AI SEO') ai.push(a); else web.push(a); }
  const body = `
  ${pageHero({ eyebrow: 'Blog', klass: 'blog-hero', crumbs: [['/home', 'Home'], ['/blog/', 'Blog']], title: 'Website, SEO and AI SEO guides', lede: 'Plain-English, authored demo guides for a fictional South African small-business scenario: what a website costs, how to choose a web developer, SEO, Google Business Profile and AI search.' }) }
  <section class="section band-paper blog-page"><div class="wrap">
    <section class="blog-group" aria-labelledby="blog-websites"><div class="blog-group-head"><h2 id="blog-websites">Websites</h2><p>What a website costs, how to choose between a builder and a coded site, and how to turn visitors into enquiries.</p></div><div class="article-grid">${web.map((a) => articleCard(a)).join('')}</div></section>
    <section class="blog-group" aria-labelledby="blog-seo"><div class="blog-group-head"><h2 id="blog-seo">SEO</h2><p>How local and national search works for service businesses, explained without jargon.</p></div><div class="article-grid article-grid--three">${sorder.map((a) => articleCard(a)).join('')}</div></section>
    <section class="blog-group" aria-labelledby="blog-ai"><div class="blog-group-head"><h2 id="blog-ai">AI SEO</h2><p>How to be understood and cited in AI Overviews and answer engines.</p></div><div class="article-grid article-grid--three">${ai.map((a) => articleCard(a)).join('')}</div></section>
  </div></section>
  ${finalCta({ title: 'Let’s get your website live', text: 'Turn the reading into a plan: compare the packages or try the cost calculator.' })}
  `;
  return { title: 'Website, SEO and AI SEO guides for South African businesses', description: 'Authored demo guides about websites, SEO and AI search for a fictional South African service-business scenario.', body };
}

// ---------- Article / guide ----------
export function renderArticle(path) {
  const a = GUIDE_BY_PATH[path] || ARTICLE_BY_PATH[path];
  if (!a) return null;
  const isGuide = !!GUIDE_BY_PATH[path];
  const parent = isGuide ? ['/blog/', 'Guides'] : ['/blog/', 'Blog'];
  const related = (a.related || []).map((p) => GUIDE_BY_PATH[p] || ARTICLE_BY_PATH[p]).filter(Boolean);
  const extraCta = path === '/website-cost-calculator-south-africa' ? '' : '';
  const body = `
  ${pageHero({ eyebrow: `${a.category} · ${a.minutes} min read`, klass: 'article-hero', crumbs: [['/home', 'Home'], parent, [path, a.category]], title: a.title, lede: a.summary,
    actions: `<span class="inline-chip">Authored demo summary</span><span class="inline-chip">Demo snapshot ${SNAPSHOT}</span>` }) }
  <article class="section band-paper article-page"><div class="wrap article-layout">
    <div class="article-body">
      ${a.sections.map((s, i) => `<section class="article-section" id="section-${i + 1}"><h2>${esc(s.heading)}</h2><p>${esc(s.text)}</p></section>`).join('')}
      <div class="article-disclaimer">This page is an original, condensed demo article on general topics. It is not a copy of any real article and is not professional legal, financial or SEO advice for a specific business.</div>
      <div class="article-actions"><a class="btn btn-primary" href="${path === '/web-design-prices-south-africa' || path === '/free-website-vs-website-builder' || isGuide ? '/website-cost-calculator-south-africa' : '/packages'}">${isGuide ? 'Try the cost calculator' : 'See the packages'} ${icon('arrow')}</a><a class="btn btn-ghost" href="/contact">Ask a demo question</a></div>
    </div>
    <aside class="article-aside">
      <p class="eyebrow">On this page</p>
      <nav aria-label="On this page">${a.sections.map((s, i) => `<a href="#section-${i + 1}">${esc(s.heading)}</a>`).join('')}</nav>
      <p class="micro-note">Demo snapshot ${SNAPSHOT}. This is illustrative demo content; prices and rankings are never guaranteed.</p>
    </aside>
  </div></article>
  ${related.length ? `<section class="section band-navy related-section"><div class="wrap"><p class="eyebrow">Related reading</p><div class="related-grid">${related.map((r) => `<a class="related-card" href="${esc(r.path)}"><span>${esc(r.category)}</span><strong>${esc(r.title)}</strong>${icon('arrow')}</a>`).join('')}</div></div></section>` : ''}
  ${finalCta({ title: 'Put the advice to work', text: 'Compare the packages, try the calculator or start a demo enquiry.' })}
  `;
  return { title: a.title, description: a.summary, body };
}

// ---------- Service pages ----------
export function renderServicePage(path, ctx) {
  const page = SERVICE_PAGES[path];
  if (!page) return null;
  const currency = ctx.currency || 'ZAR';
  const related = (page.related || []).map((p) => SERVICE_PAGES[p] ? [p, SERVICE_PAGES[p].eyebrow.split('·')[0].trim()] : (ARTICLE_BY_PATH[p] ? [p, ARTICLE_BY_PATH[p].title] : GUIDE_BY_PATH[p] ? [p, GUIDE_BY_PATH[p].title] : [p, p]));
  const planHtml = page.plans ? `<div class="plans-grid plans-grid--three seo-plans">${page.plans.map((id) => planCard(PLAN_LIST.find((p) => p.id === id), { billing: 'monthly', currency })).join('')}</div>` : '';
  const body = `
  ${pageHero({ eyebrow: page.eyebrow, klass: 'service-hero', crumbs: [['/home', 'Home'], ['/services', 'Services'], [path, page.eyebrow.split('·')[0].trim()]], title: page.title, lede: page.lede,
    actions: `<a class="btn btn-primary" href="/packages">See the packages ${icon('arrow')}</a><a class="btn btn-ghost" href="/contact">Talk to us ${icon('arrow')}</a>` }) }
  <section class="section band-paper service-page"><div class="wrap">
    ${page.highlights ? `<div class="highlight-strip">${page.highlights.map((h) => `<span>${icon('check')}${esc(h)}</span>`).join('')}</div>` : ''}
    ${planHtml}
    <div class="service-sections">${page.sections.map((s, i) => `<section class="service-section"><p class="eyebrow">0${i + 1}</p><h2>${esc(s.heading)}</h2><p>${esc(s.text)}</p></section>`).join('')}</div>
    ${path === '/services' ? `<div class="service-hub-grid"><a href="/web-design-south-africa"><span>01</span><h3>Web development</h3><p>Fast coded websites for service businesses.</p>${icon('arrow')}</a><a href="/seo-south-africa"><span>02</span><h3>SEO</h3><p>Local search, service pages and Google Business Profile.</p>${icon('arrow')}</a><a href="/ai-seo-south-africa"><span>03</span><h3>AI search visibility</h3><p>Be understood and cited by answer engines.</p>${icon('arrow')}</a></div>` : ''}
    ${related.length ? `<div class="related-links"><h2>Explore next</h2><div class="related-grid">${related.map(([href, label]) => `<a class="related-card" href="${esc(href)}"><span>Related</span><strong>${esc(label)}</strong>${icon('arrow')}</a>`).join('')}</div></div>` : ''}
  </div></section>
  ${finalCta({ title: 'Talk about your project', text: 'Use the demo contact form or compare the packages. No real enquiry is sent.' })}
  `;
  return { title: page.title, description: page.lede, body };
}

// ---------- AI workflow showcase (/cognexa route) ----------
export function renderCognexa() {
  const p = COGNEXA_PAGE;
  const body = `
  <section class="cognexa-demo-hero"><div class="wrap"><nav class="crumbs" aria-label="Breadcrumb"><a href="/home">Home</a><span aria-hidden="true">/</span><span aria-current="page">${esc(p.title)}</span></nav><p class="eyebrow">${esc(p.eyebrow)} · fictional showcase</p><h1>${esc(p.title)}</h1><p class="page-lede">${esc(p.lede)}</p><div class="hero-actions"><a class="btn btn-yellow" href="/ai-seo-south-africa">Explore AI SEO ${icon('arrow')}</a><a class="btn btn-outline-light" href="/contact">Contact preview</a></div></div></section>
  <section class="section band-navy cognexa-demo-body"><div class="wrap"><div class="three-col">${p.blocks.map((b, i) => `<article class="stack-card cognexa-pillar"><span class="promise-num">0${i + 1}</span><h2>${esc(b.title)}</h2><p>${esc(b.text)}</p></article>`).join('')}</div><p class="micro-note micro-note--light">${esc(p.note)} This is a fictional AI-workflow showcase for the recruitment demo; no external site is linked.</p></div></section>
  ${finalCta({ title: 'Want AI search built into your website?', text: 'AI visibility is included from the Standard package upward. Start with a demo enquiry or compare the plans.' })}
  `;
  return { title: `${p.title} — fictional AI workflow showcase`, description: 'Simulated demo showcase of AI search optimisation, workflow automation and custom AI builds for a fictional studio.', body };
}

// ---------- Legal ----------
export function renderLegal(path, ctx) {
  const doc = LEGAL_PAGES[path];
  if (!doc) return null;
  const params = new URLSearchParams(ctx.query || '');
  const from = params.get('from');
  const ret = params.get('return');
  let backHref = '/sign-up';
  if (from === 'sign-up' && ret) {
    const decoded = decodeURIComponent(ret);
    backHref = `/sign-up${decoded.startsWith('?') ? decoded : '?' + decoded}`;
  }
  const body = `
  ${pageHero({ eyebrow: 'Demo legal summary', klass: 'legal-hero', crumbs: [['/home', 'Home'], [path, doc.title]], title: doc.title, lede: doc.intro,
    actions: from ? `<a class="btn btn-primary back-to-signup" href="${esc(backHref)}">${icon('arrow')} Back to sign-up — keep my draft</a>` : `<a class="btn btn-primary" href="/sign-up">Open demo sign-up ${icon('arrow')}</a>` }) }
  <section class="section band-paper legal-page"><div class="wrap legal-layout">
    <aside class="legal-aside"><p class="eyebrow">On this page</p><nav aria-label="Document sections">${doc.sections.map(([h], i) => `<a href="#legal-${i + 1}">${esc(h)}</a>`).join('')}</nav><p class="micro-note">${esc(doc.updated)}. This is a plain-language demo summary, not a binding contract or legal advice.</p></aside>
    <div class="legal-body">
      <div class="inline-notice">${esc(doc.updated)} — local demo summary. No clause here creates a real agreement or authorises a charge, message or upload.</div>
      ${doc.sections.map(([h, text], i) => `<section id="legal-${i + 1}" class="legal-section"><h2>${esc(h)}</h2><p>${esc(text)}</p></section>`).join('')}
      <div class="article-actions">${from ? `<a class="btn btn-primary back-to-signup" href="${esc(backHref)}">Back to sign-up — keep my draft ${icon('arrow')}</a>` : `<a class="btn btn-primary" href="/sign-up">Open demo sign-up ${icon('arrow')}</a>`}<a class="btn btn-ghost" href="/contact">Contact page (demo)</a></div>
    </div>
  </div></section>
  ${finalCta({ title: 'Need the full flow?', text: 'Return to the demo sign-up or packages. Draft details are kept in this browser tab while you read.' })}
  `;
  return { title: doc.title, description: doc.intro, body };
}

// ---------- 404 ----------
export function renderNotFound(ctx) {
  const body = `
  <section class="section band-paper not-found"><div class="wrap narrow"><p class="eyebrow">404 · Local demo</p><h1>That page isn’t in this demo.</h1><p class="page-lede">The address <code>${esc(ctx.path)}</code> does not match a route in the verified navigation. Use one of the links below; no request was sent anywhere.</p><div class="hero-actions"><a class="btn btn-primary" href="/home">Go to the homepage ${icon('arrow')}</a><a class="btn btn-ghost" href="/packages">See packages</a><a class="btn btn-ghost" href="/experience">Open the showcase</a></div></div></section>`;
  return { title: 'Page not found', description: 'Useful 404 page for the local Position Xero demo.', body };
}
