import { locales, localePath, type Locale } from "@/i18n/config";

export const SITE_NAME = "OneSIM VIP";
export const SITE_DOMAIN = "onesim.vip";

function isLocalUrl(url: string): boolean {
  return /localhost|127\.0\.0\.1/i.test(url);
}

/**
 * Canonical public URL for SEO (sitemap, robots, JSON-LD, canonical, OG).
 * Never returns localhost — local `.env` values are ignored so crawlers
 * never see http://localhost in production-bound metadata.
 */
export function siteUrl(): string {
  const env = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (env && !isLocalUrl(env)) return env;
  return `https://${SITE_DOMAIN}`;
}

/**
 * Origin used for Stripe success/cancel redirects.
 * Prefers a non-local NEXT_PUBLIC_SITE_URL; otherwise the incoming request origin
 * (so local checkout still returns to localhost).
 */
export function runtimeOrigin(requestUrl: string): string {
  const env = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (env && !isLocalUrl(env)) return env;
  return new URL(requestUrl).origin;
}

export function absoluteUrl(path: string): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${siteUrl()}${clean}`;
}

/** hreflang map for a locale-agnostic path, e.g. "/destinations". */
export function languageAlternates(path: string): Record<string, string> {
  const map: Record<string, string> = {};
  for (const l of locales) map[l] = absoluteUrl(localePath(l, path));
  map["x-default"] = absoluteUrl(localePath("en", path));
  return map;
}

/** Canonical + hreflang block for Next's Metadata API. */
export function pageAlternates(locale: Locale, path: string) {
  return {
    canonical: absoluteUrl(localePath(locale, path)),
    languages: languageAlternates(path),
  };
}
