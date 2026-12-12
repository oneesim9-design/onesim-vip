export type RegionKey = "western" | "southern" | "northern" | "central" | "worldwide";
export type DestinationKind = "country" | "regional";

/** A purchasable data plan, already priced for retail (EUR cents). */
export interface Plan {
  /** Provider package code (eSIM Access `packageCode`). Used as the product id everywhere. */
  id: string;
  destinationSlug: string;
  dataGB: number;
  validityDays: number;
  /** Retail price in EUR cents (what the customer pays). */
  priceCents: number;
  /** Wholesale price in provider units (1/10 000 USD). Server-side only; never sent to the browser. */
  providerPrice: number;
  networks: string[];
  networkType: string;
  hotspot: boolean;
}

/** Client-safe view of a plan (no wholesale data). */
export type PublicPlan = Omit<Plan, "providerPrice">;

export interface Destination {
  slug: string;
  /** ISO 3166-1 alpha-2 for countries, "EU" / "GL" for regional bundles. */
  code: string;
  kind: DestinationKind;
  region: RegionKey;
  popular: boolean;
  /** ISO codes covered (regional bundles list their countries). */
  coverage: string[];
  plans: Plan[];
}

export interface PublicDestination extends Omit<Destination, "plans"> {
  plans: PublicPlan[];
  minPriceCents: number;
}

export function toPublicPlan(plan: Plan): PublicPlan {
  const { providerPrice: _wholesale, ...rest } = plan;
  void _wholesale;
  return rest;
}

export function toPublicDestination(d: Destination): PublicDestination {
  const plans = d.plans.map(toPublicPlan);
  return { ...d, plans, minPriceCents: Math.min(...plans.map((p) => p.priceCents)) };
}
