export type LocaleCode = 'en' | 'ar' | 'fr' | 'de';

export interface LocaleConfig {
  code: LocaleCode;
  label: string;
  nativeLabel: string;
  hreflang: string;
  direction: 'ltr' | 'rtl';
}

export const locales: LocaleConfig[] = [
  { code: 'en', label: 'EN', nativeLabel: 'English', hreflang: 'en', direction: 'ltr' },
  { code: 'ar', label: 'AR', nativeLabel: 'العربية', hreflang: 'ar', direction: 'rtl' },
  { code: 'fr', label: 'FR', nativeLabel: 'Français', hreflang: 'fr', direction: 'ltr' },
  { code: 'de', label: 'DE', nativeLabel: 'Deutsch', hreflang: 'de', direction: 'ltr' },
];

export const defaultLocale: LocaleCode = 'en';

export function getLocale(code: string): LocaleConfig {
  return locales.find((l) => l.code === code) ?? locales[0];
}

export function isValidLocale(code: string): code is LocaleCode {
  return locales.some((l) => l.code === code);
}

export function localizedPath(targetLang: LocaleCode, pathname: string): string {
  const clean = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const segments = clean.split('/').filter(Boolean);
  if (segments.length > 0 && isValidLocale(segments[0])) {
    segments[0] = targetLang;
    return `/${segments.join('/')}/`;
  }
  return `/${targetLang}${clean === '/' ? '/' : clean}`;
}

export function getLocaleStaticPaths() {
  return locales.map((l) => ({ params: { lang: l.code } }));
}
