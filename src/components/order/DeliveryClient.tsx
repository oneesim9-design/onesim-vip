"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { AnimatedTicket } from "@/components/ui/ticket-confirmation-card";
import { localeMeta, localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { formatData } from "@/lib/catalog/display";
import type { Delivery as DeliveryPayload } from "@/lib/orders/types";
import { CodeMark } from "../CodeMark";
import { QrCode } from "../QrCode";
import { btnGhost, btnPrimary } from "../ui";
import { CopyField } from "./CopyField";
import { InstallGuide } from "./InstallGuide";

type Delivery = DeliveryPayload | { status: "error" };

interface Props {
  sessionId: string;
  locale: Locale;
  dict: Dictionary;
  destinationName: string;
}

export function DeliveryClient({ sessionId, locale, dict, destinationName }: Props) {
  const [delivery, setDelivery] = useState<Delivery | null>(null);

  const load = useCallback(async () => {
    try {
      const res = await fetch(`/api/orders/${encodeURIComponent(sessionId)}`, { cache: "no-store" });
      const data = (await res.json()) as Delivery;
      setDelivery(data);
    } catch {
      setDelivery({ status: "error" });
    }
  }, [sessionId]);

  useEffect(() => {
    void load();
  }, [load]);

  useEffect(() => {
    if (!delivery || delivery.status !== "processing") return;
    const id = setInterval(() => void load(), 2500);
    return () => clearInterval(id);
  }, [delivery, load]);

  if (!delivery) {
    return (
      <div className="wrap flex min-h-[50vh] flex-col items-center justify-center py-20 text-center">
        <span className="size-8 animate-spin rounded-full border-2 border-line border-t-sea" aria-hidden="true" />
        <h1 className="mt-6 font-display text-2xl font-semibold text-ink">{dict.success.processingTitle}</h1>
        <p className="mt-2 text-sm text-mute">{dict.success.processingBody}</p>
      </div>
    );
  }

  if (delivery.status === "invalid" || delivery.status === "unpaid" || delivery.status === "error") {
    const message =
      delivery.status === "unpaid" ? dict.success.unpaid : delivery.status === "error" ? dict.success.error : dict.success.invalid;
    return (
      <div className="wrap flex min-h-[50vh] flex-col items-center justify-center py-20 text-center">
        <h1 className="font-display text-2xl font-semibold text-ink">{message}</h1>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {delivery.status === "error" && (
            <button type="button" onClick={() => void load()} className={btnPrimary}>
              {dict.success.refresh}
            </button>
          )}
          <Link href={localePath(locale, "/")} className={btnGhost}>
            {dict.success.backToStore}
          </Link>
        </div>
      </div>
    );
  }

  const { summary } = delivery;
  const planLabel = `${destinationName} · ${formatData(summary.dataGB)} · ${summary.validityDays} ${dict.common.days}`;

  if (delivery.status === "processing") {
    return (
      <div className="wrap flex min-h-[50vh] flex-col items-center justify-center py-20 text-center">
        <span className="size-8 animate-spin rounded-full border-2 border-line border-t-sea" aria-hidden="true" />
        <h1 className="mt-6 font-display text-2xl font-semibold text-ink">{dict.success.processingTitle}</h1>
        <p className="mt-2 text-sm text-mute">{dict.success.processingBody}</p>
        <p className="mt-6 font-mono text-xs text-mute">{planLabel}</p>
      </div>
    );
  }

  const { profile } = delivery;
  const ticketId = sessionId.replace(/^mock\./, "").slice(0, 16).toUpperCase();
  const barcodeValue = profile.activationCode.replace(/[^A-Za-z0-9]/g, "").slice(0, 14) || ticketId;

  return (
    <section className="wrap pb-20 pt-12 sm:pt-16">
      <div className="mx-auto mb-14 flex max-w-sm flex-col items-center">
        {delivery.demo && (
          <span className="mb-4 rounded border border-sea/35 bg-sea/8 px-3 py-1 font-mono text-[0.68rem] uppercase tracking-wider text-sea">
            {dict.success.demoBadge}
          </span>
        )}
        <AnimatedTicket
          ticketId={ticketId}
          amount={summary.priceCents / 100}
          date={new Date(summary.paidAt)}
          cardHolder={delivery.demo ? "OneSIM VIP Demo" : "Card payment"}
          last4Digits={delivery.demo ? "0000" : "****"}
          barcodeValue={barcodeValue}
          currency="EUR"
          locale={localeMeta[locale].intl}
          title={dict.success.readyTitle}
          subtitle={planLabel}
        />
      </div>

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            {dict.success.scanTitle}
          </h2>
          <p className="mt-3 flex items-center gap-2.5 text-mute">
            <CodeMark code={summary.destinationCode || "EU"} size="sm" />
            {planLabel}
          </p>
        </div>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        <div className="surface rounded-xl p-6 sm:p-8">
          <h2 className="font-display text-xl font-medium text-ink">{dict.success.scanTitle}</h2>
          <p className="mt-2 text-sm text-mute">{dict.success.scanBody}</p>
          <QrCode value={profile.lpa} label={dict.success.scanTitle} className="mx-auto mt-6 w-full max-w-[16rem] border border-line" />
          <a href={profile.iosInstallUrl} className={`${btnPrimary} mt-6 w-full`}>
            {dict.success.iosLink}
          </a>
        </div>

        <div>
          <h2 className="font-display text-xl font-medium text-ink">{dict.success.manualTitle}</h2>
          <div className="mt-5 space-y-4">
            <CopyField label={dict.success.smdp} value={profile.smdpAddress} copyLabel={dict.success.copy} copiedLabel={dict.success.copied} />
            <CopyField label={dict.success.code} value={profile.activationCode} copyLabel={dict.success.copy} copiedLabel={dict.success.copied} />
            <CopyField label={dict.success.lpa} value={profile.lpa} copyLabel={dict.success.copy} copiedLabel={dict.success.copied} />
          </div>
          <p className="mt-6 rounded-md border border-amber-500/25 bg-amber-50 px-4 py-3 text-sm text-amber-950/80">
            {dict.success.keepNote}
          </p>
        </div>
      </div>

      <div className="surface mt-14 rounded-xl p-6 sm:p-8">
        <InstallGuide dict={dict} />
      </div>
    </section>
  );
}
