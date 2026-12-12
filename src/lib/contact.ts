import { SITE_URL } from '../data/syria-2026';

/** Digits only, international format (e.g. 963XXXXXXXXX). Empty string hides every WhatsApp entry point. */
export const WHATSAPP_NUMBER: string = String(import.meta.env.PUBLIC_WHATSAPP_NUMBER ?? '').replace(/\D/g, '');

export const hasWhatsApp: boolean = WHATSAPP_NUMBER.length >= 8;

export const TURNSTILE_SITE_KEY: string = String(import.meta.env.PUBLIC_TURNSTILE_SITE_KEY ?? '').trim();

/** Build a wa.me link, or null when no number is configured. */
export function whatsappUrl(text: string): string | null {
  if (!hasWhatsApp) return null;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

/** Absolute public URL for a site path. */
export function absoluteUrl(pathname: string): string {
  return new URL(pathname, SITE_URL).href;
}
