import Link from "next/link";
import { formatEur, localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { formatData } from "@/lib/catalog/display";
import type { PublicPlan } from "@/lib/catalog/types";
import { CodeMark } from "../CodeMark";
import { btnGhost, eyebrow, h2 } from "../ui";

export interface FeaturedRow {
  slug: string;
  code: string;
  name: string;
  plan: PublicPlan;
}

export function FeaturedPlans({ locale, dict, rows }: { locale: Locale; dict: Dictionary; rows: FeaturedRow[] }) {
  return (
    <section id="plans" className="wrap pt-28">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-xl">
          <p className={eyebrow}>{dict.featured.eyebrow}</p>
          <h2 className={`${h2} mt-3`}>{dict.featured.title}</h2>
          <p className="mt-4 text-mute">{dict.featured.sub}</p>
        </div>
        <Link href={localePath(locale, "/destinations")} className={btnGhost}>
          {dict.featured.viewAll}
          <span aria-hidden="true">→</span>
        </Link>
      </div>

      <ul className="surface mt-10 divide-y divide-line overflow-hidden rounded-xl">
        {rows.map(({ slug, code, name, plan }) => (
          <li key={slug}>
            <Link
              href={`${localePath(locale, `/esim/${slug}`)}?plan=${encodeURIComponent(plan.id)}`}
              aria-label={`${name}: ${formatData(plan.dataGB)}, ${plan.validityDays} ${dict.common.days}, ${formatEur(plan.priceCents, locale)}`}
              className="group grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 px-5 py-4 transition hover:bg-canvas sm:grid-cols-[minmax(0,1.5fr)_1fr_1fr_auto_1.5rem] sm:px-6 sm:py-5"
            >
              <span className="flex items-center gap-3.5">
                <CodeMark code={code} />
                <span className="font-display text-lg font-medium text-ink">{name}</span>
              </span>

              <span className="col-span-2 order-3 flex items-baseline gap-2 sm:order-none sm:col-span-1">
                <span className="font-display text-2xl font-semibold text-ink">{formatData(plan.dataGB)}</span>
                <span className="font-mono text-xs text-mute">
                  {plan.validityDays} {dict.common.days}
                </span>
              </span>

              <span className="hidden truncate text-sm text-mute sm:block">
                {plan.networks.length > 0 ? plan.networks.slice(0, 2).join(" · ") : dict.plan.networkFallback}
              </span>

              <span className="text-right font-display text-xl font-semibold text-ink sm:text-left">
                {formatEur(plan.priceCents, locale)}
              </span>

              <span aria-hidden="true" className="hidden text-mute transition group-hover:translate-x-1 group-hover:text-crimson sm:block">
                →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
