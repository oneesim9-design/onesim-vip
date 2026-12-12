import Image from "next/image";
import Link from "next/link";
import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { CodeMark } from "../CodeMark";
import { DestinationSearch, type SearchItem } from "../DestinationSearch";

export interface Pill {
  slug: string;
  code: string;
  name: string;
}

interface Props {
  locale: Locale;
  dict: Dictionary;
  searchItems: SearchItem[];
  pills: Pill[];
}

export function Hero({ locale, dict, searchItems, pills }: Props) {
  const h = dict.hero;
  return (
    <section className="relative isolate overflow-x-clip bg-white">
      <div className="wrap grid items-center gap-10 pb-10 pt-12 sm:pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:pt-20">
        <div className="animate-rise">
          <p className="font-display text-lg font-semibold tracking-tight text-ink sm:text-xl">{h.eyebrow}</p>

          <h1 className="mt-4 font-display text-[2.75rem] font-semibold leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-[4.25rem]">
            {h.titleLead} <span className="text-crimson">{h.titleAccent}</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-mute sm:text-lg">{h.sub}</p>

          <div className="mt-8 max-w-xl">
            <DestinationSearch
              items={searchItems}
              locale={locale}
              label={h.searchLabel}
              placeholder={h.searchPlaceholder}
              button={h.searchButton}
              noResults={h.noResults}
              fromLabel={dict.common.from}
            />
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="mr-1 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-mute">{h.popular}</span>
            {pills.map((p) => {
              const regional = p.code === "EU";
              return (
                <Link
                  key={p.slug}
                  href={localePath(locale, `/esim/${p.slug}`)}
                  className={`inline-flex items-center gap-2 rounded-md border py-1.5 pl-1.5 pr-3 text-sm transition ${
                    regional
                      ? "border-sea/35 bg-sea/8 text-ink hover:border-sea"
                      : "border-line bg-elevated text-ink/80 hover:border-ink/30 hover:text-ink"
                  }`}
                >
                  <CodeMark code={p.code} size="sm" />
                  {p.name}
                </Link>
              );
            })}
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-mute">
            {h.perks.map((perk) => (
              <li key={perk} className="flex items-center gap-2">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#d10f3f" strokeWidth="2.4" aria-hidden="true">
                  <path d="m5 12.5 4.5 4.5L19 7.5" />
                </svg>
                {perk}
              </li>
            ))}
          </ul>
        </div>

        <div className="animate-rise relative mx-auto w-full max-w-xl lg:max-w-none" style={{ animationDelay: "0.1s" }}>
          <Image
            src="/images/hero-commercial.jpg"
            alt="Travel eSIM — plane, globe, suitcases and phone showing eSIM connected"
            width={1920}
            height={1080}
            priority
            className="h-auto w-full select-none"
            sizes="(max-width: 1024px) 100vw, 48vw"
          />
        </div>
      </div>
    </section>
  );
}
