export const locales = [
  { code: 'en', direction: 'ltr', hreflang: 'en', label: 'EN', nativeLabel: 'English' },
  { code: 'ar', direction: 'rtl', hreflang: 'ar', label: 'عربي', nativeLabel: 'العربية' },
  { code: 'fr', direction: 'ltr', hreflang: 'fr', label: 'FR', nativeLabel: 'Français' },
  { code: 'de', direction: 'ltr', hreflang: 'de', label: 'DE', nativeLabel: 'Deutsch' },
] as const;

export type Locale = (typeof locales)[number];
export type LocaleCode = Locale['code'];

export function getLocale(code: string): Locale {
  const locale = locales.find((item) => item.code === code);
  if (!locale) throw new Error(`Unsupported locale: ${code}`);
  return locale;
}

export function localizedPath(target: LocaleCode, pathname: string): string {
  const segments = pathname.split('/').filter(Boolean);
  if (locales.some((locale) => locale.code === segments[0])) segments.shift();
  return `/${target}/${segments.length > 0 ? `${segments.join('/')}/` : ''}`;
}
