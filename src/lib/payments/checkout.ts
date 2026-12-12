import "server-only";
import { isLocale, localePath, type Locale } from "@/i18n/config";
import { getPlan } from "@/lib/catalog";
import { createDemoSessionId, demoCheckoutAllowed } from "@/lib/orders/fulfillment";
import { runtimeOrigin } from "@/lib/site";
import { createCheckoutSession, stripeConfigured } from "./stripe";

export class CheckoutError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
  }
}

/** Production site URL when set; otherwise the request origin (local Stripe redirects). */
function redirectOrigin(requestUrl: string): string {
  return runtimeOrigin(requestUrl);
}

/**
 * Creates a payment for a plan. The client only ever sends a plan id:
 * price, currency and product name are resolved on the server.
 */
export async function startCheckout(input: {
  planId: unknown;
  locale: unknown;
  requestUrl: string;
}): Promise<{ url: string; mode: "stripe" | "demo" }> {
  const planId = typeof input.planId === "string" ? input.planId : "";
  const locale: Locale = typeof input.locale === "string" && isLocale(input.locale) ? input.locale : "en";
  if (!/^[A-Za-z0-9_\-]{3,80}$/.test(planId)) throw new CheckoutError("Invalid plan", 400);

  const plan = await getPlan(planId);
  if (!plan) throw new CheckoutError("Plan not found", 404);
  const origin = redirectOrigin(input.requestUrl);

  if (stripeConfigured()) {
    const label = plan.destinationSlug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
    const session = await createCheckoutSession({
      plan,
      locale,
      origin,
      productName: `${label} eSIM · ${plan.dataGB} GB · ${plan.validityDays} days`,
    });
    if (!session.url) throw new CheckoutError("Stripe did not return a checkout URL", 502);
    return { url: session.url, mode: "stripe" };
  }

  // No Stripe key. Only simulate payment when no real money/stock is at stake.
  if (!demoCheckoutAllowed()) {
    throw new CheckoutError("Payments are not configured. Set STRIPE_SECRET_KEY.", 503);
  }
  const sessionId = createDemoSessionId(plan.id);
  return {
    url: `${origin}${localePath(locale, "/order/success")}?session_id=${encodeURIComponent(sessionId)}`,
    mode: "demo",
  };
}
