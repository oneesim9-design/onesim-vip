"use client";

import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { formatEur, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { formatData } from "@/lib/catalog/display";
import type { PublicPlan } from "@/lib/catalog/types";
import { BuyButton } from "./BuyButton";

interface Props {
  plans: PublicPlan[];
  locale: Locale;
  dict: Dictionary;
  demo: boolean;
  destinationName: string;
}

function valueScore(plan: PublicPlan): number {
  return plan.priceCents / (plan.dataGB * plan.validityDays);
}

export function PlanPicker({ plans, locale, dict, demo, destinationName }: Props) {
  const searchParams = useSearchParams();
  const sorted = useMemo(
    () => [...plans].sort((a, b) => a.priceCents - b.priceCents || a.dataGB - b.dataGB),
    [plans],
  );
  const bestId = useMemo(() => {
    return [...sorted].sort((a, b) => valueScore(a) - valueScore(b))[0]?.id ?? sorted[0]?.id;
  }, [sorted]);

  const [selectedId, setSelectedId] = useState(() => {
    const fromUrl = searchParams.get("plan");
    return (fromUrl && sorted.some((p) => p.id === fromUrl) ? fromUrl : bestId) ?? sorted[0]?.id;
  });
  const selected = sorted.find((p) => p.id === selectedId) ?? sorted[0];
  if (!selected) return null;

  const t = dict.plan;

  return (
    <div className="grid gap-8 lg:grid-cols-[1.4fr_0.9fr] lg:items-start">
      <div className="surface overflow-hidden rounded-xl">
        <div className="hidden grid-cols-[1.2fr_1fr_1.4fr_1fr] gap-3 border-b border-line px-5 py-3 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-mute sm:grid">
          <span>{t.colData}</span>
          <span>{t.colValidity}</span>
          <span>{t.colNetwork}</span>
          <span className="text-right">{t.colPrice}</span>
        </div>

        <ul role="radiogroup" aria-label={t.choose} className="divide-y divide-line">
          {sorted.map((plan) => {
            const active = plan.id === selected.id;
            const isBest = plan.id === bestId && sorted.length > 1;
            return (
              <li key={plan.id}>
                <button
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setSelectedId(plan.id)}
                  className={`relative grid w-full grid-cols-2 items-center gap-x-3 gap-y-1 px-5 py-4 text-left transition sm:grid-cols-[1.2fr_1fr_1.4fr_1fr] ${
                    active ? "bg-crimson/[0.06]" : "hover:bg-canvas"
                  }`}
                >
                  {active && <span aria-hidden="true" className="absolute inset-y-0 left-0 w-0.5 bg-crimson" />}
                  <span className="font-display text-xl font-semibold text-ink">{formatData(plan.dataGB)}</span>
                  <span className="text-sm text-mute">
                    {plan.validityDays} {dict.common.days}
                  </span>
                  <span className="col-span-2 truncate text-sm text-mute sm:col-span-1">
                    {plan.networks.length > 0 ? plan.networks.slice(0, 2).join(" · ") : t.networkFallback}
                    {plan.networkType ? ` · ${plan.networkType}` : ""}
                  </span>
                  <span className="text-right">
                    <span className="font-display text-xl font-semibold text-ink">{formatEur(plan.priceCents, locale)}</span>
                    {isBest && (
                      <span className="mt-1 block font-mono text-[0.6rem] uppercase tracking-wider text-sea">{t.bestValue}</span>
                    )}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <aside className="sticky top-24">
        <div className="rounded-xl bg-[#271635] px-3 pb-2 pt-5 sm:px-4">
          <p className="mb-3 text-center font-mono text-[0.68rem] uppercase tracking-[0.18em] text-white/55">
            {t.summary}
          </p>
          <BuyButton
            planId={selected.id}
            locale={locale}
            planName={destinationName}
            dataGB={selected.dataGB}
            validityDays={selected.validityDays}
            priceCents={selected.priceCents}
            successMessage={t.redirecting}
            errorLabel={t.error}
            demoNote={demo ? t.demo : undefined}
          />
          <p className="pb-4 text-center text-xs text-white/50">{t.secure}</p>
        </div>

        <div className="surface mt-5 rounded-xl p-6">
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-mute">{t.includesTitle}</p>
          <ul className="mt-3 space-y-2.5">
            {t.includes.map((item) => (
              <li key={item} className="flex gap-2.5 text-sm text-ink/80">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#d10f3f" strokeWidth="2.4" className="mt-0.5 shrink-0" aria-hidden="true">
                  <path d="m5 12.5 4.5 4.5L19 7.5" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-xs leading-relaxed text-mute">{t.requirement}</p>
        </div>
      </aside>
    </div>
  );
}
