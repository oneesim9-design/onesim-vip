import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { destinationName, destinationNameEn, normalizeForSearch } from "./display";
import { QUICK_PICKS } from "./destinations";
import type { PublicDestination } from "./types";

export interface SearchItemData {
  slug: string;
  code: string;
  name: string;
  keywords: string;
  minPriceCents: number;
}

/** Quick picks first (in curated order), then everything else alphabetically by localised name. */
export function buildSearchItems(destinations: PublicDestination[], locale: Locale, dict: Dictionary): SearchItemData[] {
  const rank = (slug: string) => {
    const i = QUICK_PICKS.indexOf(slug);
    return i === -1 ? 999 : i;
  };
  return destinations
    .map((d) => {
      const name = destinationName(d.code, locale, dict);
      return {
        slug: d.slug,
        code: d.code,
        name,
        keywords: normalizeForSearch(`${name} ${destinationNameEn(d.code)} ${d.code}`),
        minPriceCents: d.minPriceCents,
      };
    })
    .sort((a, b) => rank(a.slug) - rank(b.slug) || a.name.localeCompare(b.name, locale));
}
