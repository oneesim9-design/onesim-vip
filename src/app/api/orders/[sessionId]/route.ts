import { NextResponse } from "next/server";
import { getDelivery } from "@/lib/orders/fulfillment";

export const dynamic = "force-dynamic";

/**
 * GET /api/orders/:sessionId — polled by the success page.
 * Verifies payment with Stripe, makes sure the wholesale order exists, and returns the
 * eSIM profile once the provider has allocated it. The unguessable Checkout Session id
 * acts as the access token.
 */
export async function GET(_request: Request, ctx: { params: Promise<{ sessionId: string }> }) {
  const { sessionId } = await ctx.params;
  const headers = { "Cache-Control": "no-store" };

  try {
    const delivery = await getDelivery(sessionId);
    const status = delivery.status === "invalid" ? 404 : delivery.status === "unpaid" ? 402 : 200;
    return NextResponse.json(delivery, { status, headers });
  } catch (error) {
    console.error("[orders] delivery lookup failed", error);
    return NextResponse.json({ status: "error" }, { status: 502, headers });
  }
}
