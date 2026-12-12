"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { formatEur, localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { formatData, normalizeForSearch } from "@/lib/catalog/display";
import type { PublicDestination, RegionKey } from "@/lib/catalog/types";
import { CodeMark } from "../CodeMark";

type KindFilter = "all" | "country" | "regional";

interface Props {
  locale: Locale;
  dict: Dictionary;
  destinations: Array<PublicDestination & { name: string; keywords: string }>;
}

const REGIONS: RegionKey[] = ["western", "southern", "northern", "central", "worldwide"];

export function DestinationFilters({ locale, dict, destinations }: Props) {
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(() => searchParams.get("q") ?? "");
  const [kind, setKind] = useState<KindFilter>("all");
  const [region, setRegion] = useState<RegionKey | "all">("all");
  const t = dict.catalog;

  const filtered = useMemo(() => {
    const q = normalizeForSearch(query);
    return destinations.filter((d) => {
      if (kind === "country" && d.kind !== "country") return false;
      if (kind === "regional" && d.kind !== "regional") return false;
      if (region !== "all" && d.region !== region) return false;
      if (q && !d.keywords.includes(q)) return false;
      return true;
    });
  }, [destinations, query, kind, region]);

  const reset = () => {
    setQuery("");
    setKind("all");
    setRegion("all");
  };

  const chip = (active: boolean) =>
    `rounded-md border px-3.5 py-1.5 text-sm transition ${
      active ? "border-crimson/50 bg-crimson/10 text-ink" : "border-line bg-elevated text-mute hover:border-ink/25 hover:text-ink"
    }`;

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <label className="paper relative flex flex-1 items-center gap-2 rounded-lg px-3.5 py-2.5">
          <span className="sr-only">{t.searchPlaceholder}</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="text-mute" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="min-w-0 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-mute/70"
          />
        </label>
        <p className="font-mono text-xs text-mute" aria-live="polite">
          {t.results.replace("{n}", String(filtered.length))}
        </p>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {(
          [
            ["all", t.typeAll],
            ["country", t.typeCountry],
            ["regional", t.typeRegional],
          ] as const
        ).map(([value, label]) => (
          <button key={value} type="button" onClick={() => setKind(value)} className={chip(kind === value)}>
            {label}
          </button>
        ))}
        <span aria-hidden="true" className="mx-1 hidden h-8 w-px bg-line sm:block" />
        <button type="button" onClick={() => setRegion("all")} className={chip(region === "all")}>
          {t.regionAll}
        </button>
        {REGIONS.map((r) => (
          <button key={r} type="button" onClick={() => setRegion(r)} className={chip(region === r)}>
            {t.regions[r]}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="surface mt-10 rounded-xl px-6 py-14 text-center">
          <p className="text-mute">{t.empty}</p>
          <button type="button" onClick={reset} className="mt-4 text-sm text-sea underline-offset-4 hover:underline">
            {t.reset}
          </button>
        </div>
      ) : (
        <ul className="surface mt-8 divide-y divide-line overflow-hidden rounded-xl">
          {filtered.map((d) => {
            const maxGB = Math.max(...d.plans.map((p) => p.dataGB));
            return (
              <li key={d.slug}>
                <Link
                  href={localePath(locale, `/esim/${d.slug}`)}
                  className="group grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 px-5 py-4 transition hover:bg-canvas sm:grid-cols-[minmax(0,1.6fr)_1fr_1fr_auto_1.5rem] sm:px-6 sm:py-5"
                >
                  <span className="flex items-center gap-3.5">
                    <CodeMark code={d.code} />
                    <span>
                      <span className="block font-display text-lg font-medium text-ink">{d.name}</span>
                      <span className="mt-0.5 block font-mono text-[0.68rem] uppercase tracking-wider text-mute">
                        {d.kind === "regional"
                          ? d.coverage.length > 0
                            ? dict.common.countriesCount.replace("{n}", String(d.coverage.length))
                            : dict.common.regionalPlan
                          : dict.common.country}
                      </span>
                    </span>
                  </span>

                  <span className="hidden text-sm text-mute sm:block">{t.plans.replace("{n}", String(d.plans.length))}</span>
                  <span className="hidden text-sm text-mute sm:block">{t.maxData.replace("{gb}", String(maxGB))}</span>

                  <span className="text-right sm:text-left">
                    <span className="block font-mono text-[0.65rem] uppercase tracking-wider text-mute">{t.from}</span>
                    <span className="font-display text-xl font-semibold text-ink">{formatEur(d.minPriceCents, locale)}</span>
                  </span>

                  <span aria-hidden="true" className="hidden text-mute transition group-hover:translate-x-1 group-hover:text-crimson sm:block">
                    →
                  </span>

                  <span className="col-span-2 flex gap-3 text-xs text-mute sm:hidden">
                    <span>{formatData(maxGB)}</span>
                    <span>·</span>
                    <span>{t.plans.replace("{n}", String(d.plans.length))}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
