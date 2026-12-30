const hasWindow = typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';

function storeGet(storeName, key, fallback = null) {
  try {
    if (typeof window === 'undefined') return fallback;
    const store = storeName === 'session' ? window.sessionStorage : window.localStorage;
    const raw = store.getItem(key);
    return raw == null ? fallback : JSON.parse(raw);
  } catch { return fallback; }
}
function storeSet(storeName, key, value) {
  try {
    if (typeof window === 'undefined') return;
    const store = storeName === 'session' ? window.sessionStorage : window.localStorage;
    if (value == null) store.removeItem(key); else store.setItem(key, JSON.stringify(value));
  } catch { /* storage can be blocked; demo continues in memory */ }
}

export const PREF_KEYS = {
  currency: 'px-demo:currency', theme: 'px-demo:theme', signupDraft: 'px-demo:draft:signup',
  onboardingDraft: 'px-demo:draft:onboarding', lastOrder: 'px-demo:last-order', careerDraft: 'px-demo:draft:career',
};

export function getCurrency() {
  const v = storeGet('local', PREF_KEYS.currency, null);
  return v === 'USD' ? 'USD' : 'ZAR';
}
export function setCurrency(currency) { storeSet('local', PREF_KEYS.currency, currency === 'USD' ? 'USD' : 'ZAR'); }
export function getTheme() { return storeGet('local', PREF_KEYS.theme, null) === 'dark' ? 'dark' : 'light'; }
export function setTheme(theme) { storeSet('local', PREF_KEYS.theme, theme === 'dark' ? 'dark' : 'light'); }

export function loadSession(key, fallback = null) { return storeGet('session', key, fallback); }
export function saveSession(key, value) { storeSet('session', key, value); }
export function clearSession(key) { storeSet('session', key, null); }

export function saveSignupDraft(data) { saveSession(PREF_KEYS.signupDraft, data); }
export function loadSignupDraft() { return loadSession(PREF_KEYS.signupDraft, null); }
export function clearSignupDraft() { clearSession(PREF_KEYS.signupDraft); }
export function saveOnboardingDraft(data) { saveSession(PREF_KEYS.onboardingDraft, data); }
export function loadOnboardingDraft() { return loadSession(PREF_KEYS.onboardingDraft, null); }
export function clearOnboardingDraft() { clearSession(PREF_KEYS.onboardingDraft); }
export function saveLastOrder(order) { saveSession(PREF_KEYS.lastOrder, order); }
export function loadLastOrder() { return loadSession(PREF_KEYS.lastOrder, null); }
export function clearLastOrder() { clearSession(PREF_KEYS.lastOrder); }
