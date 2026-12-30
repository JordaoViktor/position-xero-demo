/**
 * In-memory demo adapter. No network, storage of card data, analytics, or real
 * payment/contact providers are involved. Outcomes are deterministic for e2e.
 */
let sequence = 0;
const paidTransactions = new Map();
const submissions = new Map();
const onboardingRuns = new Map();

export function resetDemoService() {
  sequence = 0;
  paidTransactions.clear();
  submissions.clear();
  onboardingRuns.clear();
}

function nextRef(prefix) {
  sequence += 1;
  return `${prefix}-${new Date().getFullYear()}-${String(sequence).padStart(4, '0')}`;
}

export async function processMockPayment({ idempotencyKey, planId, billing, currency, amountMinor, outcome = 'success' }) {
  await Promise.resolve();
  if (!idempotencyKey) throw new Error('An idempotency key is required.');
  if (outcome === 'cancel') return { ok: false, status: 'cancelled', retryable: true, message: 'Demo payment cancelled. Nothing was charged.' };
  if (outcome === 'failure') return { ok: false, status: 'failed', retryable: true, message: 'Simulated payment failure. No money moved — choose retry to try again.' };
  if (paidTransactions.has(idempotencyKey)) {
    return { ...paidTransactions.get(idempotencyKey), duplicate: true };
  }
  const receipt = {
    ok: true, status: 'paid', reference: nextRef('DEMO-PAY'), idempotencyKey,
    planId, billing, currency, amountMinor, paidAt: new Date().toISOString(), demo: true,
    message: 'Demo payment complete — no charge was made and no receipt was emailed.',
  };
  paidTransactions.set(idempotencyKey, receipt);
  return { ...receipt, duplicate: false };
}

export async function submitMockForm({ kind = 'contact', idempotencyKey, payload = {}, outcome = 'success' }) {
  await Promise.resolve();
  if (!idempotencyKey) throw new Error('An idempotency key is required.');
  if (outcome === 'cancel') return { ok: false, status: 'cancelled', retryable: true, message: 'Demo submission cancelled. Nothing was sent.' };
  if (outcome === 'failure') return { ok: false, status: 'failed', retryable: true, message: 'Simulated failure. Nothing was sent — you can retry.' };
  if (submissions.has(idempotencyKey)) return { ...submissions.get(idempotencyKey), duplicate: true };
  const prefix = kind === 'career' ? 'DEMO-APP' : 'DEMO-MSG';
  const receipt = {
    ok: true, status: 'submitted', reference: nextRef(prefix), idempotencyKey, kind,
    payload, submittedAt: new Date().toISOString(), demo: true,
    message: kind === 'career' ? 'Demo application completed locally — no CV or personal data was uploaded or sent.' : 'Demo message completed locally — no email, SMS, WhatsApp or contact request was sent.',
  };
  submissions.set(idempotencyKey, receipt);
  return { ...receipt, duplicate: false };
}

export async function completeMockOnboarding({ idempotencyKey, payload = {}, outcome = 'success' }) {
  await Promise.resolve();
  if (!idempotencyKey) throw new Error('An idempotency key is required.');
  if (outcome === 'failure') return { ok: false, status: 'failed', retryable: true, message: 'Simulated failure while saving the demo questionnaire. Nothing was sent — retry is safe.' };
  if (onboardingRuns.has(idempotencyKey)) return { ...onboardingRuns.get(idempotencyKey), duplicate: true };
  const receipt = {
    ok: true, status: 'completed', reference: nextRef('DEMO-ONB'), idempotencyKey, payload,
    submittedAt: new Date().toISOString(), demo: true,
    message: 'Demo onboarding complete. Your answers stayed in this browser and were not sent to Position Xero.',
  };
  onboardingRuns.set(idempotencyKey, receipt);
  return { ...receipt, duplicate: false };
}

export function makeIdempotencyKey(prefix = 'demo') {
  const rand = Math.random().toString(36).slice(2, 8);
  return `${prefix}-${Date.now()}-${rand}`;
}
