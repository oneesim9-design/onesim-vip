import "server-only";
import { getProvider } from "@/lib/esim";
import { DESTINATIONS, EUROPE_COVERAGE } from "./destinations";
import { toPublicDestination, type Destination, type Plan, type PublicDestination } from "./types";

const TTL_MS = 10 * 60 * 1000;

interface Catalog {
  destinations: Destination[];
  plans: Map<string, Plan>;
  source: "esimaccess" | "mock";
}

let cache: { at: number; value: Promise<Catalog> } | null = null;

async function catalogFromPlans(plans: Plan[], source: Catalog["source"]): Promise<Catalog> {
  const bySlug = new Map<string, Plan[]>();
  for (const plan of plans) {
    const list = bySlug.get(plan.destinationSlug) ?? [];
    list.push(plan);
    bySlug.set(plan.destinationSlug, list);
  }

  const destinations: Destination[] = [];
  for (const meta of DESTINATIONS) {
    const list = (bySlug.get(meta.slug) ?? []).sort((a, b) => a.priceCents - b.priceCents);
    if (list.length === 0) continue; // never merchandise a destination with nothing to sell
    destinations.push({
      slug: meta.slug,
      code: meta.code,
      kind: meta.kind,
      region: meta.region,
      popular: Boolean(meta.popular),
      coverage: meta.slug === "europe" ? EUROPE_COVERAGE : meta.kind === "country" ? [meta.code] : [],
      plans: list,
    });
  }

  return { destinations, plans: new Map(plans.map((p) => [p.id, p])), source };
}

async function build(): Promise<Catalog> {
  const provider = getProvider();
  try {
    return await catalogFromPlans(await provider.listPlans(), provider.name);
  } catch (error) {
    // Live provider can be unreachable from Vercel build machines; never fail the whole site.
    if (provider.name === "mock") throw error;
    console.error("[catalog] eSIM Access unavailable, falling back to mock catalogue", error);
    const { mockProvider } = await import("@/lib/esim/mock");
    return catalogFromPlans(await mockProvider.listPlans(), "mock");
  }
}

/** 10-minute in-memory cache with in-flight de-duplication. Failed builds are not cached. */
function getCatalog(): Promise<Catalog> {
  if (cache && Date.now() - cache.at < TTL_MS) return cache.value;
  const value = build();
  cache = { at: Date.now(), value };
  value.catch(() => {
    if (cache?.value === value) cache = null;
  });
  return value;
}

export async function getDestinations(): Promise<PublicDestination[]> {
  return (await getCatalog()).destinations.map(toPublicDestination);
}

export async function getDestination(slug: string): Promise<PublicDestination | null> {
  const d = (await getCatalog()).destinations.find((x) => x.slug === slug);
  return d ? toPublicDestination(d) : null;
}

/** Full server-side plan (includes wholesale price). Never return this to the browser. */
export async function getPlan(id: string): Promise<Plan | null> {
  return (await getCatalog()).plans.get(id) ?? null;
}

export async function getCatalogSource(): Promise<"esimaccess" | "mock"> {
  return (await getCatalog()).source;
}
