import { NextResponse } from "next/server";
import { CheckoutError, startCheckout } from "@/lib/payments/checkout";

export const dynamic = "force-dynamic";

/** POST /api/checkout  { planId, locale }  →  { url, mode } */
export async function POST(request: Request) {
  let body: { planId?: unknown; locale?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  try {
    const result = await startCheckout({ planId: body.planId, locale: body.locale, requestUrl: request.url });
    return NextResponse.json(result);
  } catch (error) {
    if (error instanceof CheckoutError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    console.error("[checkout] failed", error);
    return NextResponse.json({ error: "Could not start checkout" }, { status: 502 });
  }
}
