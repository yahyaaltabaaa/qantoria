import type { LocaleCode } from '../i18n/locales';

export interface InquiryPayload {
  type: string;
  lang: LocaleCode;
  name: string;
  email: string;
  phone: string;
  dates: string;
  travelers: string;
  selectedPackageOrService: string;
  cities: string[];
  budget: string;
  notes: string;
}

export interface SubmitOptions {
  turnstileToken?: string;
  honeypot?: string;
  page?: string;
}

export type InquiryResult =
  | { status: 'sent'; referenceCode: string }
  | { status: 'captcha_failed' }
  /** Network or server problem. The visitor's details stay in the form (and in the local draft) so they can retry. */
  | { status: 'error'; reason: string };

const DRAFT_KEY = 'qantoria.latest-inquiry.v2';
const LEGACY_DRAFT_KEY = 'qantoria.latest-inquiry.v1';
const REQUEST_TIMEOUT_MS = 15_000;

export function saveInquiryDraft(payload: InquiryPayload): void {
  if (typeof localStorage === 'undefined') {
    throw new Error('Inquiry drafts are unavailable in this browser.');
  }
  localStorage.setItem(DRAFT_KEY, JSON.stringify(payload));
}

export function clearInquiryDraft(): void {
  try {
    localStorage.removeItem(DRAFT_KEY);
    localStorage.removeItem(LEGACY_DRAFT_KEY);
  } catch {
    /* storage unavailable: nothing to clear */
  }
}

export function loadInquiryDraft(): InquiryPayload | null {
  if (typeof localStorage === 'undefined') {
    throw new Error('Inquiry drafts are unavailable in this browser.');
  }

  const serialized = localStorage.getItem(DRAFT_KEY);
  if (!serialized) return null;

  let draft: unknown;
  try {
    draft = JSON.parse(serialized);
  } catch {
    localStorage.removeItem(DRAFT_KEY);
    return null;
  }
  if (
    typeof draft !== 'object' ||
    draft === null ||
    !('lang' in draft) ||
    !('type' in draft) ||
    !('name' in draft) ||
    !('email' in draft) ||
    !('dates' in draft) ||
    !('travelers' in draft) ||
    !('selectedPackageOrService' in draft) ||
    !('cities' in draft) ||
    !('budget' in draft) ||
    !('notes' in draft)
  ) {
    localStorage.removeItem(DRAFT_KEY);
    return null;
  }

  const candidate = draft as Partial<InquiryPayload>;
  return { ...(candidate as InquiryPayload), phone: typeof candidate.phone === 'string' ? candidate.phone : '' };
}

/** Sends the inquiry to the site's own endpoint (/api/inquiry). The visitor never has to open an e-mail client. */
export async function submitInquiry(payload: InquiryPayload, options: SubmitOptions = {}): Promise<InquiryResult> {
  try {
    saveInquiryDraft(payload);
  } catch {
    /* drafts are a convenience only */
  }

  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    const response = await fetch('/api/inquiry', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        ...payload,
        cities: payload.cities.join(', '),
        page: options.page ?? location.pathname,
        turnstileToken: options.turnstileToken ?? '',
        company_website: options.honeypot ?? '',
      }),
      signal: controller.signal,
    });
    const data = (await response.json().catch(() => null)) as {
      ok?: boolean;
      reference?: string;
      error?: string;
    } | null;

    if (response.ok && data?.ok === true && typeof data.reference === 'string') {
      clearInquiryDraft();
      return { status: 'sent', referenceCode: data.reference };
    }
    if (data?.error === 'captcha_failed') return { status: 'captcha_failed' };
    return { status: 'error', reason: data?.error ?? `http_${response.status}` };
  } catch {
    return { status: 'error', reason: 'network' };
  } finally {
    window.clearTimeout(timer);
  }
}
