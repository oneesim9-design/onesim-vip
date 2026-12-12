import { countryName, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

/** Localised destination name. Regional bundles come from the dictionary, countries from Intl. */
export function destinationName(code: string, locale: Locale, dict: Dictionary): string {
  if (code === "EU") return dict.common.europe;
  if (code === "GL") return dict.common.global;
  return countryName(code, locale);
}

/** English name (used for search keywords, Stripe product names and llms.txt). */
export function destinationNameEn(code: string): string {
  if (code === "EU") return "Europe";
  if (code === "GL") return "Worldwide";
  return countryName(code, "en");
}

export function formatData(gb: number): string {
  return `${Number.isInteger(gb) ? gb : gb.toFixed(1)} GB`;
}

/** The plan whose data allowance is closest to `targetGB` (ties go to the cheaper one). */
export function closestPlan<T extends { dataGB: number; priceCents: number }>(plans: T[], targetGB: number): T | null {
  return (
    [...plans].sort(
      (a, b) => Math.abs(a.dataGB - targetGB) - Math.abs(b.dataGB - targetGB) || a.priceCents - b.priceCents,
    )[0] ?? null
  );
}

/** Lowercase, accent-free string for forgiving search. */
export function normalizeForSearch(value: string): string {
  return value.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().trim();
}
