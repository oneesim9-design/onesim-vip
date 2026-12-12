import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { localePath, type Locale } from "@/i18n/config";
import type { Plan } from "@/lib/catalog/types";

/**
 * Thin Stripe client over the REST API (no SDK dependency):
 * Checkout Session creation/retrieval and webhook signature verification.
 */

const API = "https://api.stripe.com/v1";

export function stripeConfigured(): boolean {
  return Boolean(process.env.STRIPE_SECRET_KEY);
}

export interface StripeCheckoutSession {
  id: string;
  url: string | null;
  status: "open" | "complete" | "expired" | null;
  payment_status: "paid" | "unpaid" | "no_payment_required";
  amount_total: number | null;
  currency: string | null;
  metadata: Record<string, string> | null;
}

export interface StripeEvent {
  id: string;
  type: string;
  data: { object: StripeCheckoutSession };
}

async function stripeRequest<T>(method: "GET" | "POST", path: string, body?: URLSearchParams): Promise<T> {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error("STRIPE_SECRET_KEY is not set");
  const res = await fetch(`${API}${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${key}`,
      ...(body ? { "Content-Type": "application/x-www-form-urlencoded" } : {}),
    },
    body,
    cache: "no-store",
    signal: AbortSignal.timeout(15_000),
  });
  const json = (await res.json()) as T & { error?: { message?: string } };
  if (!res.ok) throw new Error(json.error?.message || `Stripe HTTP ${res.status}`);
  return json;
}

export async function createCheckoutSession(input: {
  plan: Plan;
  productName: string;
  locale: Locale;
  origin: string;
}): Promise<StripeCheckoutSession> {
  const { plan, productName, locale, origin } = input;
  const params = new URLSearchParams({
    mode: "payment",
    locale,
    success_url: `${origin}${localePath(locale, "/order/success")}?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}${localePath(locale, `/esim/${plan.destinationSlug}`)}`,
    "line_items[0][quantity]": "1",
    "line_items[0][price_data][currency]": "eur",
    "line_items[0][price_data][unit_amount]": String(plan.priceCents),
    "line_items[0][price_data][product_data][name]": productName,
    "line_items[0][price_data][product_data][description]": "Digital eSIM, delivered instantly by QR code.",
    "metadata[planId]": plan.id,
    "metadata[locale]": locale,
    "payment_intent_data[metadata][planId]": plan.id,
  });
  return stripeRequest<StripeCheckoutSession>("POST", "/checkout/sessions", params);
}

export function retrieveCheckoutSession(id: string): Promise<StripeCheckoutSession> {
  return stripeRequest<StripeCheckoutSession>("GET", `/checkout/sessions/${encodeURIComponent(id)}`);
}

/**
 * Verifies the `Stripe-Signature` header (`t=…,v1=…`) against the raw request body.
 * Throws when the signature is missing, stale (>5 min) or invalid.
 */
export function constructWebhookEvent(rawBody: string, header: string | null, secret: string): StripeEvent {
  if (!header) throw new Error("Missing Stripe-Signature header");
  let timestamp = "";
  const signatures: string[] = [];
  for (const part of header.split(",")) {
    const [k, v] = part.split("=");
    if (k === "t") timestamp = v;
    if (k === "v1" && v) signatures.push(v);
  }
  if (!timestamp || signatures.length === 0) throw new Error("Malformed Stripe-Signature header");

  const expected = createHmac("sha256", secret).update(`${timestamp}.${rawBody}`).digest("hex");
  const expectedBuf = Buffer.from(expected);
  const valid = signatures.some((sig) => {
    const buf = Buffer.from(sig);
    return buf.length === expectedBuf.length && timingSafeEqual(buf, expectedBuf);
  });
  if (!valid) throw new Error("Invalid Stripe signature");
  if (Math.abs(Date.now() / 1000 - Number(timestamp)) > 300) throw new Error("Stripe signature timestamp outside tolerance");

  return JSON.parse(rawBody) as StripeEvent;
}
