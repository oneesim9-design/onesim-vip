"use client";

import { useMemo } from "react";
import { localeMeta, type Locale } from "@/i18n/config";
import { formatData } from "@/lib/catalog/display";
import { SITE_NAME } from "@/lib/site";
import { ReceiptCheckout, type ReceiptOrder } from "@/components/ui/receipt-checkout";

interface Props {
  planId: string;
  locale: Locale;
  planName: string;
  dataGB: number;
  validityDays: number;
  priceCents: number;
  successMessage: string;
  errorLabel: string;
  demoNote?: string;
}

function orderNumberFromPlan(planId: string): string {
  let hash = 0;
  for (let i = 0; i < planId.length; i++) hash = (hash * 31 + planId.charCodeAt(i)) >>> 0;
  return String(100000 + (hash % 900000));
}

export function BuyButton({
  planId,
  locale,
  planName,
  dataGB,
  validityDays,
  priceCents,
  successMessage,
  errorLabel,
  demoNote,
}: Props) {
  const items = useMemo(
    () => [
      {
        id: planId,
        name: `${planName} eSIM`,
        description: `${formatData(dataGB)} · ${validityDays} days`,
        quantity: 1,
        price: priceCents,
      },
    ],
    [planId, planName, dataGB, validityDays, priceCents],
  );

  async function onPay(_order: ReceiptOrder) {
    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ planId, locale }),
    });
    const data = (await res.json()) as { url?: string; error?: string };
    if (!res.ok || !data.url) throw new Error(data.error || errorLabel);
    window.location.assign(data.url);
  }

  return (
    <div className="flex flex-col items-center">
      <ReceiptCheckout
        items={items}
        storeName={SITE_NAME}
        logoSrc="/images/logo-onesim-vip.webp"
        logoAlt="OneSIM VIP — Instant Global eSIM"
        orderNumber={orderNumberFromPlan(planId)}
        currency="EUR"
        locale={localeMeta[locale].intl}
        shipping={0}
        tax={0}
        onPay={onPay}
        successMessage={successMessage}
        className="mx-auto [--rt-pay-ink:#8f0a2e]"
      />
      {demoNote && <p className="mt-2 text-center font-mono text-[0.68rem] text-sea">{demoNote}</p>}
    </div>
  );
}
