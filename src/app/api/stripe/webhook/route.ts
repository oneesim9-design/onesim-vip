import { NextResponse } from "next/server";
import { ensureOrder } from "@/lib/orders/fulfillment";
import { constructWebhookEvent } from "@/lib/payments/stripe";

export const dynamic = "force-dynamic";

const FULFILL_EVENTS = new Set(["checkout.session.completed", "checkout.session.async_payment_succeeded"]);

/**
 * Stripe webhook. Configure in the Stripe dashboard (or `stripe listen`) with:
 *   checkout.session.completed, checkout.session.async_payment_succeeded
 * Returns 5xx on fulfilment failure so Stripe retries; `ensureOrder` is idempotent.
 */
export async function POST(request: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) return NextResponse.json({ error: "Webhook not configured" }, { status: 503 });

  const rawBody = await request.text(); // must be the untouched body for signature verification
  let event;
  try {
    event = constructWebhookEvent(rawBody, request.headers.get("stripe-signature"), secret);
  } catch (error) {
    console.warn("[stripe-webhook] rejected:", (error as Error).message);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  if (!FULFILL_EVENTS.has(event.type)) return NextResponse.json({ received: true });

  const session = event.data.object;
  const planId = session.metadata?.planId;
  if (session.payment_status !== "paid" || !planId) return NextResponse.json({ received: true });

  try {
    await ensureOrder(session.id, planId);
    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("[stripe-webhook] fulfilment failed", session.id, error);
    return NextResponse.json({ error: "Fulfilment failed" }, { status: 500 });
  }
}
