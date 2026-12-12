import { NextResponse } from "next/server";
import { getCatalogSource, getDestinations } from "@/lib/catalog";

export const revalidate = 600;

/**
 * GET /api/plans?destination=france&kind=country|regional&minGB=5&maxPrice=1500&maxDays=30
 * Public, wholesale-free view of the catalogue (prices in EUR cents).
 */
export async function GET(request: Request) {
  const q = new URL(request.url).searchParams;
  const destination = q.get("destination")?.toLowerCase();
  const kind = q.get("kind");
  const minGB = Number(q.get("minGB") ?? 0);
  const maxPrice = Number(q.get("maxPrice") ?? Infinity);
  const maxDays = Number(q.get("maxDays") ?? Infinity);

  try {
    const destinations = (await getDestinations())
      .filter((d) => (!destination || d.slug === destination) && (!kind || d.kind === kind))
      .map((d) => ({
        ...d,
        plans: d.plans.filter((p) => p.dataGB >= minGB && p.priceCents <= maxPrice && p.validityDays <= maxDays),
      }))
      .filter((d) => d.plans.length > 0);

    return NextResponse.json({ source: await getCatalogSource(), currency: "EUR", destinations });
  } catch (error) {
    console.error("[api/plans]", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Catalogue unavailable" },
      { status: 502 },
    );
  }
}
