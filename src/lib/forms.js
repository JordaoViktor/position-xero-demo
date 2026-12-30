export function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(value || '').trim());
}

export function digitsOnly(value) {
  return String(value || '').replace(/\D/g, '');
}

export function isPhone(value) {
  const digits = digitsOnly(value);
  return digits.length >= 7 && digits.length <= 15;
}

export function isHttpUrl(value) {
  if (!String(value || '').trim()) return true;
  try {
    const u = new URL(String(value).trim());
    return u.protocol === 'http:' || u.protocol === 'https:';
  } catch { return false; }
}

export function validateSignup(data = {}) {
  const e = {};
  if (!String(data.business || '').trim()) e.business = 'Enter your business name.';
  if (!String(data.name || '').trim()) e.name = 'Enter your full name.';
  if (!String(data.cell || '').trim()) e.cell = 'Enter a cell or WhatsApp number.';
  else if (!isPhone(data.cell)) e.cell = 'Enter a phone number with 7 to 15 digits (a demo placeholder is fine).';
  if (!String(data.email || '').trim()) e.email = 'Enter your email address.';
  else if (!isEmail(data.email)) e.email = 'Enter a valid email address, such as alex@example.test.';
  if (!data.agree) e.agree = 'Please confirm that you agree to the demo agreement, terms, and privacy summary.';
  return e;
}

export function validateContact(data = {}) {
  const e = {};
  if (!String(data.firstName || '').trim()) e.firstName = 'Enter your first name.';
  if (!String(data.lastName || '').trim()) e.lastName = 'Enter your last name.';
  if (!String(data.email || '').trim()) e.email = 'Enter your email address.';
  else if (!isEmail(data.email)) e.email = 'Enter a valid email address.';
  if (!String(data.phone || '').trim()) e.phone = 'Enter a contact number.';
  else if (!isPhone(data.phone)) e.phone = 'Enter a phone number with 7 to 15 digits.';
  if (!String(data.business || '').trim()) e.business = 'Enter your business name.';
  if (data.website && !isHttpUrl(data.website)) e.website = 'Enter a full URL beginning with http:// or https://.';
  if (!String(data.interest || '').trim()) e.interest = 'Choose the service you are interested in.';
  if (!String(data.budget || '').trim()) e.budget = 'Choose an approximate monthly marketing budget.';
  if (String(data.message || '').length > 2000) e.message = 'Keep the message under 2,000 characters.';
  return e;
}

export function validateCareer(data = {}) {
  const e = {};
  if (!String(data.name || '').trim()) e.name = 'Enter your full name.';
  if (!String(data.email || '').trim()) e.email = 'Enter your email address.';
  else if (!isEmail(data.email)) e.email = 'Enter a valid email address.';
  if (!String(data.phone || '').trim()) e.phone = 'Enter a contact number.';
  else if (!isPhone(data.phone)) e.phone = 'Enter a phone number with 7 to 15 digits.';
  if (!String(data.message || '').trim()) e.message = 'Tell us briefly why this role fits you.';
  if (String(data.message || '').length > 3000) e.message = 'Keep your note under 3,000 characters.';
  if (data.link && !isHttpUrl(data.link)) e.link = 'Enter a full URL beginning with http:// or https://.';
  if (data.resume && (data.resume.size > 2 * 1024 * 1024 || !/\.(pdf|txt|md)$/i.test(data.resume.name || ''))) e.resume = 'Use a PDF, TXT or MD file up to 2MB. No file is uploaded.';
  if (!data.consent) e.consent = 'Confirm that this is a demo application and no real submission is made.';
  return e;
}

export function validateOnboarding(data = {}) {
  const e = {};
  if (!data.package) e.package = 'Choose a package.';
  if (!data.billing) e.billing = 'Choose monthly or yearly billing.';
  if (!String(data.business || '').trim()) e.business = 'Enter the business name.';
  if (!String(data.contact || '').trim()) e.contact = 'Enter your name.';
  if (!String(data.cell || '').trim()) e.cell = 'Enter a cell or WhatsApp number.';
  else if (!isPhone(data.cell)) e.cell = 'Enter a phone number with 7 to 15 digits.';
  if (!String(data.email || '').trim()) e.email = 'Enter an email address.';
  else if (!isEmail(data.email)) e.email = 'Enter a valid email address.';
  if (!String(data.about || '').trim()) e.about = 'Tell us what the business does.';
  if (!data.agree) e.agree = 'Confirm the demo terms and privacy summary.';
  return e;
}

export function fileIsPreviewableImage(file) {
  return !!file && /^image\/(png|jpe?g|webp|gif)$/i.test(file.type) && file.size <= 3 * 1024 * 1024;
}

export function formatBytes(bytes) {
  const n = Number(bytes) || 0;
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / (1024 * 1024)).toFixed(1)} MB`;
}
