import {
  COST_DEFAULTS, COST_PRESETS, COST_FAQ, parseCostQuery, buildCostQuery, calculateWebsiteCost, costCitation, normalizeCostInput,
} from '../lib/cost-calculator.js';
import { formatMoney, getPlan } from '../lib/pricing.js';
import { esc, icon, pageHero, sectionBlock, accordion, finalCta } from '../ui.js';
import { SNAPSHOT } from '../content.js';

const PAGES_OPTS = [['5', '1 to 5', 'Home, Services, Prices, About and Contact is five pages.'], ['10', '6 to 10', 'A broader service site with a few focused landing pages.'], ['25', '11 to 25', 'More depth: campaigns, locations or a larger catalogue.'], ['more', 'More than 25', 'A larger content project — likely a custom quote.']];
const RATE_PRESETS = [
  { value: 300, label: 'R300', hint: 'Fictional preset starting point' },
  { value: 30.23, label: 'R30.23', hint: 'Fictional low preset' },
  { value: 600, label: 'R600', hint: 'Fictional high preset' },
];

function optionLine(name, value, label, current, type = 'radio') {
  const checked = (type === 'radio' && String(current) === String(value)) || (type === 'checkbox' && !!current);
  return `<label class="calc-choice"><input type="${type}" name="${esc(name)}" value="${esc(value)}"${checked ? ' checked' : ''}><span>${esc(label)}</span></label>`;
}

function resultHtml(result) {
  const r = result;
  const routeText = { diy: 'Build it yourself', designer: 'Freelancer or agency', package: 'Position Xero demo monthly package' }[r.chosen.id];
  const items = r.items.length ? `<ul class="cost-lines">${r.items.map((it) => `<li><div><strong>${esc(it.label)}</strong><small>${esc(it.detail)}</small></div><span>${it.range[0] === it.range[1] ? formatMoney(it.range[0]) : `${formatMoney(it.range[0])} – ${formatMoney(it.range[1])}`}</span></li>`).join('')}</ul>` : '';
  const packageTitle = r.chosen.planId ? `${getPlan(r.chosen.planId).name} covers your selection` : r.chosen.quoteOnly ? 'Needs a custom quote' : '';
  return `
    <div class="cost-result-head"><p class="eyebrow">What it adds up to</p><h2 id="cost-result-title">${esc(routeText)}</h2></div>
    <div class="cost-total" aria-live="polite" id="cost-live">
      <div class="cost-total-main"><span>First year</span><strong>${esc(r.display.firstYear)}</strong></div>
      <div class="cost-total-sub"><span>Every year after</span><strong>${esc(r.display.ongoing)}</strong></div>
    </div>
    ${r.chosen.quoteOnly ? `<div class="inline-notice inline-notice--warn"><strong>Custom quote needed</strong><p>${r.quoteReasons.length ? `Because of: ${esc(r.quoteReasons.join(', '))}. ` : ''}The four packages cover up to five pages with no shop or bookings; send your brief for a proposal.</p></div>` : ''}
    ${packageTitle ? `<p class="cost-fit-note">${icon('check')} ${esc(packageTitle)}</p>` : ''}
    ${r.chosen.id === 'package' && r.chosen.quoteOnly ? '' : `<h3 class="cost-subtitle">Your first year, itemised</h3>${items}`}
    <p class="micro-note">${esc(r.assumptions)}</p>
    <div class="cost-ways"><h3 class="cost-subtitle">First year, three ways</h3><ul>${r.ways.map((w) => `<li class="${w.chosen ? 'is-chosen' : ''}${w.quoteOnly ? ' is-quote' : ''}"><span>${esc(w.label)}</span><strong>${w.range ? `${formatMoney(w.range[0])} – ${formatMoney(w.range[1])}` : 'Custom quote'}</strong></li>`).join('')}</ul></div>
    <div class="cost-fit"><h3 class="cost-subtitle">Our four packages, to compare</h3><ul class="fit-list">${r.packageFit.map((f) => `<li class="${f.fits ? 'is-fit' : 'is-short'}${f.best ? ' is-best' : ''}"><div><strong>${esc(getPlan(f.id).name)}</strong><span>${f.reasons.length ? `${esc(f.label)}: ${esc(f.reasons.join('; '))}` : esc(f.label)}</span></div>${f.best ? '<em>Cheapest fit</em>' : ''}</li>`).join('')}</ul></div>
    <div class="cost-actions"><button type="button" class="btn btn-primary btn-sm" id="copy-cost-link">${icon('copy')} Copy a link to this answer</button><button type="button" class="btn btn-ghost btn-sm" id="copy-cost-citation">Copy the citation</button></div>
    <p class="inline-status" id="cost-copy-status" role="status" aria-live="polite"></p>`;
}

export function renderCostCalculator(ctx) {
  const initial = parseCostQuery(ctx.query || '');
  const result = calculateWebsiteCost(initial);
  const body = `
  ${pageHero({
    eyebrow: 'Website cost calculator · South Africa', klass: 'cost-hero',
    crumbs: [['/home', 'Home'], ['/website-cost-calculator-south-africa', 'Cost calculator']],
    title: 'How much will a website cost your business? Work it out in rand',
    lede: 'Pick what your site needs and who builds it. You get the first year and every year after in rand, your own time included. All figures are illustrative fictional demo prices, not real vendor prices. Our own demo packages are shown beside the answer, as one option.',
    actions: `<a class="btn btn-chip" href="#cost-calculator">The calculator</a><a class="btn btn-chip" href="#cost-how">How it works</a><a class="btn btn-chip" href="#cost-prices">The prices it uses</a><a class="btn btn-chip" href="#cost-cite">Cite or link to it</a>`,
  }) }
  <section class="short-answer-section"><div class="wrap"><div class="short-answer" id="cost-cite"><p class="eyebrow">The short answer</p><p>It depends most on who builds it. Using illustrative fictional figures, a year on a builder plan plus your own domain for a site of up to 25 pages with no shop or bookings costs from R110 (Builder plan A (fictional) plus a domain at Local registrar (fictional)) to R3,797 (Builder plan B (fictional) plus a domain at Alternative registrar (fictional)), before email, VAT where it’s added. Illustrative fictional figures — not real vendor prices.</p></div></div></section>
  <section class="section band-paper cost-page" id="cost-calculator"><div class="wrap cost-layout">
    <form class="cost-form" id="cost-form" novalidate>
      <div class="form-card">
        <p class="eyebrow">Six questions</p><h2>What does your website need?</h2><p class="section-lede">The answer updates as you go. Nothing is saved to a server or included in a share link except these non-sensitive choices.</p>

        <fieldset class="cost-q"><legend><span>1</span> How many pages?</legend><div class="calc-options">${PAGES_OPTS.map(([v, l]) => optionLine('pages', v, l, initial.pages)).join('')}</div><p class="field-hint">${esc(PAGES_OPTS.find(([v]) => v === initial.pages)[2])}</p></fieldset>

        <fieldset class="cost-q"><legend><span>2</span> Does it need to do either of these?</legend><div class="calc-options">${optionLine('shop', '1', 'Sell products online (a shop)', initial.shop, 'checkbox')}${optionLine('book', '1', 'Take bookings online', initial.book, 'checkbox')}</div><p class="field-hint">Leave both empty for a site that shows what you do and how to reach you. A shop or booking system needs a custom quote.</p></fieldset>

        <fieldset class="cost-q"><legend><span>3</span> Domain</legend><div class="calc-options">${optionLine('domain', 'new', 'I need a new one', initial.domain)}${optionLine('domain', 'have', 'I already have one', initial.domain)}</div></fieldset>

        <fieldset class="cost-q"><legend><span>4</span> Business mailboxes</legend><div class="calc-options calc-options--compact">${[0, 1, 2, 3, 4, 5].map((n) => optionLine('mail', n, String(n), initial.mail)).join('')}</div><p class="field-hint">One mailbox for each person who needs an inbox like you@yourbusiness.example.</p></fieldset>

        <fieldset class="cost-q"><legend><span>5</span> Who builds it?</legend><div class="calc-options calc-options--stack">${optionLine('who', 'diy', 'Me, on a website builder', initial.who)}${optionLine('who', 'designer', 'A freelancer or a web agency, for a once-off price', initial.who)}${optionLine('who', 'package', 'Built for me, on a Position Xero demo monthly package', initial.who)}</div></fieldset>

        <fieldset class="cost-q"><legend><span>6</span> Your time and hourly value</legend>
          <div class="form-row three">
            <div class="field"><label for="cost-build">Hours to build it yourself</label><input id="cost-build" name="build" type="number" min="0" max="2000" step="1" value="${esc(initial.build)}"><p class="field-hint">Only counted on the DIY route. Starts at 10 hours so there is a number to look at.</p></div>
            <div class="field"><label for="cost-upkeep">Hours of changes a month</label><input id="cost-upkeep" name="upkeep" type="number" min="0" max="200" step="0.5" value="${esc(initial.upkeep)}"><p class="field-hint">After launch. Minimum includes 30 minutes; Standard 1 hour.</p></div>
            <div class="field"><label for="cost-rate">Your hourly value (R)</label><input id="cost-rate" name="rate" type="number" min="0" max="100000" step="1" value="${esc(initial.rate)}"><p class="field-hint">Starts at R300; use any hourly value you like.</p></div>
          </div>
          <div class="preset-row" role="group" aria-label="Hourly value presets">${RATE_PRESETS.map((p) => `<button type="button" class="rate-preset" data-rate="${p.value}"><strong>${p.label}</strong><small>${p.hint}</small></button>`).join('')}</div>
        </fieldset>
      </div>
    </form>
    <aside class="cost-output" aria-label="Calculator result">
      <div class="result-card" id="cost-output-inner">${resultHtml(result)}</div>
    </aside>
  </div></section>

  ${sectionBlock({ id: 'cost-how', label: 'How the calculator works', title: 'Three routes, one honest comparison', band: 'navy', className: 'cost-explain', body: `
    <div class="three-col"><article class="stack-card"><span class="promise-num">01</span><h3>Build it yourself</h3><p>Adds the cheapest and dearest fictional builder plan that fits your choices, a domain, mailboxes and the value of your own build and upkeep time. The default fictional demo table gives R7,490–R11,812 for the first year and R4,490–R8,812 after that.</p></article><article class="stack-card"><span class="promise-num">02</span><h3>A freelancer or agency</h3><p>Once-off quotes are hard to pin down. This route uses an <strong>explicit fictional demo approximation</strong> anchored to the demo default range; it is a budgeting prompt, not a quotation.</p></article><article class="stack-card"><span class="promise-num">03</span><h3>A monthly package</h3><p>Checks which of our four packages covers your mailboxes and change time for an eligible site of up to five pages. Yearly billing (11 months for 12) forms the low end; monthly billing over 12 months forms the high end.</p></article></div>` }) }

  ${sectionBlock({ id: 'cost-prices', label: 'The prices it uses', title: 'Assumptions you can inspect', className: 'cost-prices', body: `<div class="table-scroll" tabindex="0" role="region" aria-label="Calculator assumptions table"><table class="compare-table compare-table--plain"><thead><tr><th scope="col">Item</th><th scope="col">Demo assumption</th><th scope="col">Basis</th></tr></thead><tbody>
    <tr><th scope="row">Builder plan (per year)</th><td>R0–R3,600; R1,393–R7,200 with shop/bookings; up to R8,500 for 25+ pages</td><td>Fictional demo bounds</td></tr>
    <tr><th scope="row">Domain</th><td>R110–R197 first year if new; R0 if you already have one</td><td>Fictional demo table</td></tr>
    <tr><th scope="row">Email</th><td>R780–R1,415 per mailbox per year</td><td>Fictional demo table</td></tr>
    <tr><th scope="row">Freelancer / agency</th><td>Default R12,169–R33,069 including domain; scales by scope</td><td>Fictional demo approximation</td></tr>
    <tr><th scope="row">Our packages</th><td>Minimum R499; Standard R999; Growth R1,499; Full House R4,999 per month; yearly = 11× monthly</td><td>Fictional demo table, ${SNAPSHOT} snapshot</td></tr>
    <tr><th scope="row">Your time</th><td>Hours × your hourly value (default R300/hour)</td><td>User input</td></tr>
  </tbody></table></div><p class="micro-note">Illustrative fictional figures — not real vendor prices. Excludes VAT where applicable, ad spend, copywriting, photography, paid plugins/themes, transaction fees and optional integrations. Figures come from an illustrative demo table (fictional, ${SNAPSHOT} snapshot), not a live quote.</p>` }) }

  ${sectionBlock({ label: 'Questions', title: 'About this estimate', band: 'white', className: 'cost-faq', body: accordion(COST_FAQ, { id: 'cost-faq', openFirst: true }) }) }
  ${finalCta({ title: 'Rather not build it yourself?', text: 'The four monthly packages cover the build, hosting, care and a monthly change allowance. This demo will never charge you.' })}
  `;
  return { title: 'Website cost calculator South Africa (fictional demo)', description: 'Estimate first-year and ongoing website costs in rand with illustrative fictional figures — not real vendor prices.', body };
}

export function mountCostCalculator(root, ctx) {
  const form = root.querySelector('#cost-form');
  const output = root.querySelector('#cost-output-inner');
  const read = () => {
    const fd = new FormData(form);
    return normalizeCostInput({
      pages: fd.get('pages') || '5', shop: fd.get('shop') === '1', book: fd.get('book') === '1',
      domain: fd.get('domain') || 'new', mail: fd.get('mail') || 1, who: fd.get('who') || 'diy',
      build: fd.get('build'), upkeep: fd.get('upkeep'), rate: fd.get('rate'),
    });
  };
  const render = ({ updateUrl = true } = {}) => {
    const state = read(); const result = calculateWebsiteCost(state);
    output.innerHTML = resultHtml(result);
    if (updateUrl) {
      const target = `/website-cost-calculator-south-africa${buildCostQuery(state)}`;
      if (location.pathname + location.search !== target) history.replaceState({ demo: true }, '', target);
    }
    bindCopy(result);
  };
  const bindCopy = (result) => {
    const status = output.querySelector('#cost-copy-status');
    const setStatus = (text) => { if (status) status.textContent = text; };
    const copy = async (text, okMsg) => {
      try { await navigator.clipboard.writeText(text); setStatus(okMsg); }
      catch { setStatus('Clipboard unavailable in this browser. Select the address bar to copy the share link.'); }
    };
    output.querySelector('#copy-cost-link')?.addEventListener('click', () => copy(location.href, 'Share link copied — non-sensitive choices only.'));
    output.querySelector('#copy-cost-citation')?.addEventListener('click', () => copy(`${costCitation()} ${location.href}`, 'Citation copied.'));
  };
  form.addEventListener('input', (e) => {
    if (e.target.name === 'build' || e.target.name === 'upkeep' || e.target.name === 'rate') {
      const v = Number(e.target.value); if (!Number.isFinite(v)) return;
    }
    render();
  });
  form.addEventListener('change', render);
  form.querySelectorAll('[data-rate]').forEach((btn) => btn.addEventListener('click', () => { form.elements.rate.value = btn.dataset.rate; render(); }));
  render({ updateUrl: true });
}
