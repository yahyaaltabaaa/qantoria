import type { LocaleCode } from '../i18n/locales';

export interface InquiryPayload {
  type: string;
  lang: LocaleCode;
  name: string;
  email: string;
  dates: string;
  travelers: string;
  selectedPackageOrService: string;
  cities: string[];
  budget: string;
  notes: string;
}

export interface PreparedInquiry {
  payload: InquiryPayload;
  referenceCode: string;
  brief: string;
  subject: string;
  draftSaved: boolean;
}

const DRAFT_KEY = 'qantoria.latest-inquiry.v1';
const REFERENCE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

function createReferenceCode(): string {
  const values = new Uint8Array(4);
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    crypto.getRandomValues(values);
  } else {
    for (let index = 0; index < values.length; index += 1) {
      values[index] = Math.floor(Math.random() * 256);
    }
  }

  const code = Array.from(values, (value) => REFERENCE_ALPHABET[value % REFERENCE_ALPHABET.length]).join('');
  return `QNT-2026-${code}`;
}

export function saveInquiryDraft(payload: InquiryPayload): void {
  if (typeof localStorage === 'undefined') {
    throw new Error('Inquiry drafts are unavailable in this browser.');
  }
  localStorage.setItem(DRAFT_KEY, JSON.stringify(payload));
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

  return draft as InquiryPayload;
}

export async function submitInquiry(payload: InquiryPayload): Promise<PreparedInquiry> {
  let draftSaved = true;
  try {
    saveInquiryDraft(payload);
  } catch {
    draftSaved = false;
  }

  const referenceCode = createReferenceCode();
  const brief = [
    'Qantoria travel inquiry',
    `Reference: ${referenceCode}`,
    `Inquiry type: ${payload.type}`,
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    `Dates: ${payload.dates || 'Not specified'}`,
    `Travelers: ${payload.travelers || 'Not specified'}`,
    `Selected package or service: ${payload.selectedPackageOrService || 'Not specified'}`,
    `Cities: ${payload.cities.length ? payload.cities.join(', ') : 'Not specified'}`,
    `Estimated budget: ${payload.budget || 'Not specified'}`,
    '',
    'Notes:',
    payload.notes || 'None',
  ].join('\n');

  return {
    payload,
    referenceCode,
    brief,
    subject: `[Qantoria ${referenceCode}] ${payload.selectedPackageOrService || payload.type}`,
    draftSaved,
  };
}
