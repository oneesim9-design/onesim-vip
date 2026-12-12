import type { DestinationKind, RegionKey } from "./types";

/**
 * Curated storefront destinations. The provider decides which plans exist;
 * this list decides what we merchandise, group and link to.
 */
export interface DestinationMeta {
  slug: string;
  /** ISO alpha-2, or "EU" / "GL" for regional bundles. */
  code: string;
  kind: DestinationKind;
  region: RegionKey;
  popular?: boolean;
  /** Mock catalogue only: wholesale USD for 1 GB. */
  mockBaseUsd: number;
  /** Mock catalogue only: representative operators. */
  mockNetworks?: string[];
}

const c = (
  slug: string,
  code: string,
  region: RegionKey,
  mockBaseUsd: number,
  mockNetworks?: string[],
  popular = false,
): DestinationMeta => ({ slug, code, kind: "country", region, popular, mockBaseUsd, mockNetworks });

export const EUROPE_COVERAGE = [
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IS", "IE", "IT",
  "LV", "LI", "LT", "LU", "MT", "NL", "NO", "PL", "PT", "RO", "SK", "SI", "ES", "SE", "CH", "GB",
];

export const DESTINATIONS: DestinationMeta[] = [
  {
    slug: "europe",
    code: "EU",
    kind: "regional",
    region: "worldwide",
    popular: true,
    mockBaseUsd: 1.5,
    mockNetworks: ["Orange", "Vodafone", "Telekom"],
  },
  {
    slug: "global",
    code: "GL",
    kind: "regional",
    region: "worldwide",
    mockBaseUsd: 3.4,
    mockNetworks: ["Multiple tier-1 networks"],
  },
  c("france", "FR", "western", 1.0, ["Orange", "SFR"], true),
  c("spain", "ES", "southern", 0.9, ["Movistar", "Vodafone"], true),
  c("italy", "IT", "southern", 1.0, ["TIM", "WindTre"], true),
  c("germany", "DE", "western", 1.0, ["Telekom", "Vodafone", "O2"], true),
  c("belgium", "BE", "western", 1.0, ["Proximus", "Orange Belgium"], true),
  c("netherlands", "NL", "western", 1.0, ["KPN", "Vodafone"], true),
  c("portugal", "PT", "southern", 0.9),
  c("united-kingdom", "GB", "western", 1.0, ["EE", "Vodafone", "O2"]),
  c("ireland", "IE", "western", 1.0),
  c("switzerland", "CH", "central", 1.4),
  c("austria", "AT", "central", 1.0),
  c("poland", "PL", "central", 0.8),
  c("czechia", "CZ", "central", 0.9),
  c("hungary", "HU", "central", 0.9),
  c("greece", "GR", "southern", 1.0),
  c("croatia", "HR", "southern", 1.0),
  c("malta", "MT", "southern", 1.2),
  c("turkey", "TR", "southern", 1.4),
  c("sweden", "SE", "northern", 0.9),
  c("norway", "NO", "northern", 1.1),
  c("denmark", "DK", "northern", 0.9),
  c("finland", "FI", "northern", 0.9),
  c("iceland", "IS", "northern", 1.3),
  c("united-states", "US", "worldwide", 1.0),
  c("canada", "CA", "worldwide", 1.1),
  c("morocco", "MA", "worldwide", 1.6, ["Orange Maroc", "Maroc Telecom", "Inwi"], true),
  c("united-arab-emirates", "AE", "worldwide", 1.6),
  c("thailand", "TH", "worldwide", 0.9),
  c("japan", "JP", "worldwide", 1.0),
];

export const DESTINATION_BY_SLUG = new Map(DESTINATIONS.map((d) => [d.slug, d]));

/** Quick-pick pills on the home page (Europe + worldwide), in display order. */
export const QUICK_PICKS = ["morocco", "france", "spain", "united-states", "japan", "thailand", "europe", "global"];
