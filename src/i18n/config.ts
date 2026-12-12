export const locales = ["en", "fr", "es", "it", "de", "nl"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const localeMeta: Record<Locale, { native: string; intl: string; og: string }> = {
  en: { native: "English", intl: "en-IE", og: "en_GB" },
  fr: { native: "Français", intl: "fr-FR", og: "fr_FR" },
  es: { native: "Español", intl: "es-ES", og: "es_ES" },
  it: { native: "Italiano", intl: "it-IT", og: "it_IT" },
  de: { native: "Deutsch", intl: "de-DE", og: "de_DE" },
  nl: { native: "Nederlands", intl: "nl-NL", og: "nl_NL" },
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** English lives at the root (`/destinations`), other languages are prefixed (`/fr/destinations`). */
export function localePath(locale: Locale, path = "/"): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (locale === defaultLocale) return clean;
  return clean === "/" ? `/${locale}` : `/${locale}${clean}`;
}

/** Formats a euro amount expressed in cents. */
export function formatEur(cents: number, locale: Locale): string {
  const whole = cents % 100 === 0;
  return new Intl.NumberFormat(localeMeta[locale].intl, {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: whole ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(cents / 100);
}

/** Localised country name from an ISO 3166-1 alpha-2 code (no translation tables needed). */
export function countryName(code: string, locale: Locale): string {
  try {
    return new Intl.DisplayNames([localeMeta[locale].intl], { type: "region" }).of(code) ?? code;
  } catch {
    return code;
  }
}
