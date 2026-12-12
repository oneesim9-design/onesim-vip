import { formatEur, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { formatData } from "@/lib/catalog/display";
import type { PublicPlan } from "@/lib/catalog/types";
import { eyebrow, h2 } from "../ui";

interface Props {
  locale: Locale;
  dict: Dictionary;
  receipt: { name: string; plan: PublicPlan } | null;
}

export function PricingSection({ locale, dict, receipt }: Props) {
  const t = dict.pricing;
  const zero = formatEur(0, locale);

  return (
    <section id="pricing" className="wrap pt-28">
      <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <p className={eyebrow}>{t.eyebrow}</p>
          <h2 className={`${h2} mt-3`}>{t.title}</h2>
          <p className="mt-5 max-w-lg text-mute">{t.sub}</p>

          <ol className="mt-9 divide-y divide-line border-y border-line">
            {t.points.map((p, i) => (
              <li key={p.title} className="flex gap-5 py-5">
                <span className="pt-0.5 font-mono text-xs text-sea">0{i + 1}</span>
                <div>
                  <h3 className="font-display text-lg font-medium text-ink">{p.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-mute">{p.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {receipt && (
          <div className="mx-auto w-full max-w-sm lg:justify-self-end">
            <div className="surface rounded-t-xl border-b-0 px-6 pb-6 pt-7 font-mono text-[0.8rem] text-mute">
              <p className="text-center text-[0.68rem] uppercase tracking-[0.22em] text-mute">{t.receiptTitle}</p>
              <div className="mt-6 flex items-start justify-between gap-4 text-ink">
                <span>
                  {receipt.name}
                  <span className="mt-1 block text-mute">
                    {formatData(receipt.plan.dataGB)} · {receipt.plan.validityDays} {dict.common.days}
                  </span>
                </span>
                <span>{formatEur(receipt.plan.priceCents, locale)}</span>
              </div>
              <dl className="mt-5 space-y-2 border-t border-dashed border-line pt-5">
                {[t.receiptActivation, t.receiptRoaming, t.receiptDelivery].map((label) => (
                  <div key={label} className="flex justify-between">
                    <dt>{label}</dt>
                    <dd>{zero}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-5 flex items-baseline justify-between border-t border-dashed border-line pt-5">
                <span className="uppercase tracking-widest text-mute">{t.receiptTotal}</span>
                <span className="font-display text-3xl font-semibold text-crimson">{formatEur(receipt.plan.priceCents, locale)}</span>
              </div>
              <p className="mt-5 text-center text-[0.68rem] text-mute/80">{t.receiptNote}</p>
            </div>
            <div
              aria-hidden="true"
              className="h-3"
              style={{
                background:
                  "linear-gradient(135deg, var(--color-elevated) 25%, transparent 25%) -6px 0, linear-gradient(225deg, var(--color-elevated) 25%, transparent 25%) -6px 0",
                backgroundSize: "12px 12px",
              }}
            />
          </div>
        )}
      </div>
    </section>
  );
}
