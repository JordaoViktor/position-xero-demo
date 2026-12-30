import '@fontsource-variable/inter';
import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource/ibm-plex-mono/500.css';
import '@fontsource/ibm-plex-mono/600.css';
import './styles.css';
import { header, footer, esc, icon } from './ui.js';
import { getCurrency, setCurrency as persistCurrency, getTheme, setTheme as persistTheme } from './lib/prefs.js';
import { SERVICE_PAGES, LEGAL_PAGES, CAREERS } from './content-pages.js';
import { GUIDE_BY_PATH, ARTICLE_BY_PATH } from './content.js';
import { renderHome, mountHome } from './pages/home.js';
import { renderPackages, mountPackages } from './pages/packages.js';
import { renderSignup, mountSignup } from './pages/signup.js';
import { renderGetStarted, mountGetStarted } from './pages/get-started.js';
import { renderCostCalculator, mountCostCalculator } from './pages/cost-calculator.js';
import { renderContact, mountContact, renderCareers, renderCareerRole, mountCareerRole } from './pages/contact-careers.js';
import {
  renderWork, renderAbout, renderHowWeWork, renderFaq, mountFaq, renderBlogIndex, renderArticle, renderServicePage, renderCognexa, renderLegal, renderNotFound,
} from './pages/static.js';

const app = document.querySelector('#app');
const scrollMap = new Map();
let initialRender = true;

function normalizePath(pathname) {
  if (pathname === '/' || !pathname) return '/';
  if (pathname === '/home' || pathname === '/home/' || pathname === '/home.html') return '/home';
  if (pathname === '/blog' || pathname === '/blog/') return '/blog/';
  return pathname.replace(/\/+$/, '') || '/';
}

function resolve(pathname) {
  const p = normalizePath(pathname);
  switch (p) {
    case '/':
    case '/home': return { view: renderHome, mount: mountHome };
    case '/packages': return { view: renderPackages, mount: mountPackages };
    case '/sign-up': return { view: renderSignup, mount: mountSignup };
    case '/get-started': return { view: renderGetStarted, mount: mountGetStarted };
    case '/work': return { view: renderWork };
    case '/about': return { view: renderAbout };
    case '/how-we-work': return { view: renderHowWeWork };
    case '/faq': return { view: renderFaq, mount: mountFaq };
    case '/blog/': return { view: renderBlogIndex };
    case '/cognexa': return { view: renderCognexa };
    case '/careers': return { view: renderCareers };
    case '/contact': return { view: renderContact, mount: mountContact };
    case '/website-cost-calculator-south-africa': return { view: renderCostCalculator, mount: mountCostCalculator };
    case '/services': return { view: (ctx) => renderServicePage('/services', ctx) };
    default: break;
  }
  if (SERVICE_PAGES[p]) return { view: (ctx) => renderServicePage(p, ctx) };
  if (LEGAL_PAGES[p]) return { view: (ctx) => renderLegal(p, ctx) };
  if (CAREERS.roles.some((r) => r.path === p)) return { view: (ctx) => renderCareerRole(p, ctx), mount: mountCareerRole };
  if (GUIDE_BY_PATH[p] || ARTICLE_BY_PATH[p]) return { view: (ctx) => renderArticle(p, ctx) };
  return null;
}

function setMeta(title, description) {
  document.title = title;
  const desc = document.querySelector('meta[name="description"]');
  if (desc && description) desc.setAttribute('content', description);
}

function closeOverlays() {
  const menu = document.querySelector('#mobile-menu');
  const toggle = document.querySelector('.menu-toggle');
  if (menu && !menu.hidden) menu.hidden = true;
  if (toggle) { toggle.setAttribute('aria-expanded', 'false'); toggle.setAttribute('aria-label', 'Open menu'); }
  document.querySelectorAll('.nav-more[open]').forEach((d) => { d.open = false; });
}

function syncThemeButtons() {
  const dark = document.documentElement.dataset.theme === 'dark';
  document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(dark));
    btn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    const label = btn.querySelector('.theme-label');
    if (label) label.textContent = label.textContent.includes('mode') ? (dark ? 'Light mode' : 'Dark mode') : (dark ? 'Light' : 'Dark');
  });
}

function ensureHistoryKey() {
  if (!history.state || !history.state.scrollKey) {
    history.replaceState({ ...(history.state || {}), scrollKey: `${location.pathname}${location.search}|${Math.random().toString(36).slice(2, 8)}` }, '', location.href);
  }
}
function saveCurrentScroll() {
  if (history.state?.scrollKey) scrollMap.set(history.state.scrollKey, window.scrollY);
}

function getContext(path) {
  const query = location.search || '';
  const ctx = { path: normalizePath(path), query, currency: getCurrency() };
  Object.defineProperties(ctx, {
    homeBilling: { get: () => ctxHomeBilling, set: (v) => { ctxHomeBilling = v; }, enumerable: true },
    packagesBilling: { get: () => ctxPackagesBilling, set: (v) => { ctxPackagesBilling = v; }, enumerable: true },
  });
  ctx.setCurrency = (cur) => { persistCurrency(cur); ctx.currency = getCurrency(); };
  ctx.navigate = (href, opts = {}) => navigate(href, opts);
  ctx.rerenderPreserveScroll = () => { const y = window.scrollY; renderCurrent({ restoreY: y, keepHistory: true, skipHash: true }); };
  return ctx;
}
let ctxHomeBilling = 'monthly';
let ctxPackagesBilling = 'monthly';

function renderCurrent({ restoreY = null, skipHash = false, initial = false } = {}) {
  const path = location.pathname;
  const normalized = normalizePath(path);
  const matched = resolve(normalized);
  const ctx = getContext(path);
  ctx.homeBilling = ctxHomeBilling; ctx.packagesBilling = ctxPackagesBilling;
  const view = matched ? matched.view(ctx) : renderNotFound(ctx);
  if (!view) {
    setMeta('Page not found | Position Xero Demo', 'Useful 404 page for the local Position Xero demo.');
    app.innerHTML = `${header({})}<main id="main" tabindex="-1">${renderNotFound(ctx).body}</main>${footer()}`;
    closeOverlays(); syncThemeButtons(); return;
  }
  const fullTitle = /Position Xero Demo$/.test(view.title) ? view.title : `${view.title} | Position Xero Demo`;
  setMeta(fullTitle, view.description);
  document.body.dataset.route = normalized;
  app.innerHTML = `${header({ active: normalized, variant: normalized === '/home' ? 'home' : '' })}<main id="main" tabindex="-1">${view.body}</main>${footer()}`;
  closeOverlays();
  syncThemeButtons();
  try { matched?.mount?.(app, ctx); } catch (err) { console.error('[demo] page mount error', err); }
  ctxHomeBilling = ctx.homeBilling; ctxPackagesBilling = ctx.packagesBilling;
  // restore scroll / hash
  const hash = location.hash && !skipHash ? location.hash.slice(1) : '';
  requestAnimationFrame(() => {
    if (hash) {
      const target = document.getElementById(decodeURIComponent(hash));
      if (target) { target.scrollIntoView({ block: 'start' }); return; }
    }
    window.scrollTo(0, restoreY ?? 0);
  });
}

function navigate(href, { push = true } = {}) {
  let url;
  try { url = new URL(href, location.href); } catch { return; }
  if (url.origin !== location.origin) { location.href = url.href; return; }
  if (url.pathname === '/experience' || url.pathname.startsWith('/experience/')) { location.href = url.pathname + url.search + url.hash; return; }
  const target = normalizePath(url.pathname) + url.search + url.hash;
  if (push) {
    saveCurrentScroll();
    const key = `${url.pathname}${url.search}|${Math.random().toString(36).slice(2, 8)}`;
    history.pushState({ scrollKey: key }, '', target);
  }
  renderCurrent();
}

// ---------- global events ----------
document.addEventListener('click', (e) => {
  const themeBtn = e.target.closest('[data-theme-toggle]');
  if (themeBtn) {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    persistTheme(next);
    syncThemeButtons();
    return;
  }
  const menuToggle = e.target.closest('.menu-toggle');
  if (menuToggle) {
    const menu = document.querySelector('#mobile-menu');
    const willOpen = menu.hidden;
    menu.hidden = !willOpen;
    menuToggle.setAttribute('aria-expanded', String(willOpen));
    menuToggle.setAttribute('aria-label', willOpen ? 'Close menu' : 'Open menu');
    if (willOpen) menu.querySelector('a')?.focus();
    return;
  }
  const moreSummary = e.target.closest('.nav-more > summary');
  if (moreSummary) { setTimeout(() => moreSummary.parentElement?.querySelector('a')?.focus(), 30); return; }

  const a = e.target.closest('a[href]');
  if (!a) return;
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  if (a.dataset.external === 'true' || a.hasAttribute('download') || (a.target && a.target !== '_self')) return;
  const raw = a.getAttribute('href') || '';
  if (raw.startsWith('#') || raw.startsWith('mailto:') || raw.startsWith('tel:')) { if (raw.startsWith('#')) closeOverlays(); return; }
  let u; try { u = new URL(a.href, location.href); } catch { return; }
  if (u.origin !== location.origin) return; // demo-guards intercepts external links in capture phase
  if (u.pathname === '/experience' || u.pathname.startsWith('/experience/')) {
    try { sessionStorage.setItem(`px-demo:scroll:${location.pathname}${location.search}`, String(window.scrollY)); } catch {}
    return; // full navigation keeps the immersive page isolated
  }
  if (u.pathname === location.pathname && u.search === location.search && u.hash) { closeOverlays(); return; }
  e.preventDefault();
  closeOverlays();
  navigate(u.pathname + u.search + u.hash, { push: true });
});

document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  const menu = document.querySelector('#mobile-menu');
  const toggle = document.querySelector('.menu-toggle');
  if (menu && !menu.hidden) { menu.hidden = true; toggle?.setAttribute('aria-expanded', 'false'); toggle?.setAttribute('aria-label', 'Open menu'); toggle?.focus(); return; }
  const openMore = document.querySelector('.nav-more[open]');
  if (openMore) { openMore.open = false; openMore.querySelector('summary')?.focus(); }
});
document.addEventListener('click', (e) => {
  document.querySelectorAll('.nav-more[open]').forEach((d) => { if (!d.contains(e.target)) d.open = false; });
});

window.addEventListener('popstate', () => {
  closeOverlays();
  const key = history.state?.scrollKey;
  const restoreY = key && scrollMap.has(key) ? scrollMap.get(key) : 0;
  renderCurrent({ restoreY });
});

window.addEventListener('beforeunload', () => { saveCurrentScroll(); });

// ---------- boot ----------
document.documentElement.dataset.theme = getTheme();
syncThemeButtons();
ensureHistoryKey();
renderCurrent({ initial: true });
requestAnimationFrame(() => {
  const nav = performance.getEntriesByType('navigation')[0];
  if (nav && nav.type === 'back_forward') {
    try {
      const saved = sessionStorage.getItem(`px-demo:scroll:${location.pathname}${location.search}`);
      if (saved != null) window.scrollTo(0, Number(saved) || 0);
    } catch {}
  }
  if (location.hash) {
    const t = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (t) t.scrollIntoView({ block: 'start' });
  }
});
