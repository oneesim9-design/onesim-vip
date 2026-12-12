import "server-only";
import { getDestination, getPlan } from "@/lib/catalog";
import { getProvider } from "@/lib/esim";
import { retrieveCheckoutSession, stripeConfigured } from "@/lib/payments/stripe";
import { orderStore, type OrderRecord } from "./store";
import type { Delivery, DeliverySummary } from "./types";

export type { Delivery, DeliverySummary } from "./types";

const SESSION_ID_PATTERN = /^[A-Za-z0-9_.\-]{8,200}$/;
export const DEMO_PREFIX = "mock.";

interface PaymentCheck {
  paid: boolean;
  planId: string | null;
  demo: boolean;
}

/** Demo sessions are only honoured when NOTHING real can be spent (no Stripe key, no live provider). */
export function demoCheckoutAllowed(): boolean {
  return !stripeConfigured() && !getProvider().live;
}

export function createDemoSessionId(planId: string): string {
  return `${DEMO_PREFIX}${planId}.${crypto.randomUUID().slice(0, 8)}`;
}

async function checkPayment(sessionId: string): Promise<PaymentCheck | null> {
  if (sessionId.startsWith(DEMO_PREFIX)) {
    if (!demoCheckoutAllowed()) return null;
    const planId = sessionId.slice(DEMO_PREFIX.length, sessionId.lastIndexOf("."));
    return { paid: true, planId, demo: true };
  }
  if (!stripeConfigured()) return null;
  const session = await retrieveCheckoutSession(sessionId);
  return { paid: session.payment_status === "paid", planId: session.metadata?.planId ?? null, demo: false };
}

const inflight = new Map<string, Promise<OrderRecord>>();

/**
 * Idempotently creates the wholesale order for a paid session.
 * Called by both the Stripe webhook and the success-page poller; whichever arrives first wins.
 */
export function ensureOrder(sessionId: string, planId: string): Promise<OrderRecord> {
  const pending = inflight.get(sessionId);
  if (pending) return pending;

  const job = (async () => {
    const existing = await orderStore.get(sessionId);
    if (existing) return existing;

    const plan = await getPlan(planId);
    if (!plan) throw new Error(`Unknown plan ${planId} for session ${sessionId}`);

    const { orderNo } = await getProvider().createOrder({ transactionId: sessionId, plan });
    const record: OrderRecord = { sessionId, planId, orderNo, createdAt: Date.now() };
    await orderStore.put(record);
    return record;
  })().finally(() => inflight.delete(sessionId));

  inflight.set(sessionId, job);
  return job;
}

export async function getDelivery(sessionId: string): Promise<Delivery> {
  if (!SESSION_ID_PATTERN.test(sessionId)) return { status: "invalid" };

  const payment = await checkPayment(sessionId);
  if (!payment || !payment.planId) return { status: "invalid" };
  if (!payment.paid) return { status: "unpaid" };

  const plan = await getPlan(payment.planId);
  if (!plan) return { status: "invalid" };
  const destination = await getDestination(plan.destinationSlug);
  const order = await ensureOrder(sessionId, plan.id);
  const summary: DeliverySummary = {
    destinationSlug: plan.destinationSlug,
    destinationCode: destination?.code ?? "",
    dataGB: plan.dataGB,
    validityDays: plan.validityDays,
    priceCents: plan.priceCents,
    paidAt: order.createdAt,
  };

  const profile = await getProvider().getProfile(order.orderNo);
  if (!profile) return { status: "processing", summary };
  return { status: "ready", summary, profile, demo: payment.demo };
}
