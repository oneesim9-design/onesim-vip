import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DeliveryClient } from "@/components/order/DeliveryClient";
import { btnGhost } from "@/components/ui";
import { isLocale, localePath, type Locale } from "@/i18n/config";
import { getDictionary, type Dictionary } from "@/i18n/dictionaries";
import { getDestination } from "@/lib/catalog";
import { DESTINATION_BY_SLUG } from "@/lib/catalog/destinations";
import { destinationName } from "@/lib/catalog/display";
import { DEMO_PREFIX } from "@/lib/orders/fulfillment";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ session_id?: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return {
    title: getDictionary(locale).meta.successTitle,
    robots: { index: false, follow: false },
  };
}

/** Best-effort destination name for the loading state (demo session embeds the plan id). */
async function guessName(sessionId: string, locale: Locale, dict: Dictionary): Promise<string> {
  if (!sessionId.startsWith(DEMO_PREFIX)) return dict.common.europe;
  const planId = sessionId.slice(DEMO_PREFIX.length, sessionId.lastIndexOf("."));
  const match = /^mock_([a-z]{2})_/.exec(planId);
  if (!match) return dict.common.europe;
  const code = match[1].toUpperCase();
  const meta = [...DESTINATION_BY_SLUG.values()].find((d) => d.code === code);
  if (!meta) return dict.common.europe;
  const destination = await getDestination(meta.slug);
  return destination ? destinationName(destination.code, locale, dict) : dict.common.europe;
}

export default async function OrderSuccessPage({ params, searchParams }: Props) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const dict = getDictionary(locale);
  const { session_id: sessionId } = await searchParams;

  if (!sessionId || !/^[A-Za-z0-9_.\-]{8,200}$/.test(sessionId)) {
    return (
      <div className="wrap flex min-h-[50vh] flex-col items-center justify-center py-20 text-center">
        <h1 className="font-display text-2xl font-semibold text-ink">{dict.success.invalid}</h1>
        <Link href={localePath(locale, "/")} className={`${btnGhost} mt-8`}>
          {dict.success.backToStore}
        </Link>
      </div>
    );
  }

  const name = await guessName(sessionId, locale, dict);
  return <DeliveryClient sessionId={sessionId} locale={locale} dict={dict} destinationName={name} />;
}
