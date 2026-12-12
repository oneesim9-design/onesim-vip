import type { Dictionary } from "@/i18n/dictionaries";
import { CompatChecker } from "../CompatChecker";
import { eyebrow, h2 } from "../ui";

export function InstallSection({ dict }: { dict: Dictionary }) {
  const t = dict.install;
  return (
    <section id="install" className="wrap pt-28">
      <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className={eyebrow}>{t.eyebrow}</p>
          <h2 className={`${h2} mt-3`}>{t.title}</h2>
          <p className="mt-5 max-w-lg leading-relaxed text-mute">{t.body}</p>

          <ul className="mt-8 space-y-4">
            {t.points.map((point) => (
              <li key={point} className="flex gap-3.5 text-sm text-ink/85">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border border-crimson/40 bg-crimson/10">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#d10f3f" strokeWidth="3" aria-hidden="true">
                    <path d="m5 12.5 4.5 4.5L19 7.5" />
                  </svg>
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-display text-xl font-medium text-ink">{t.compatTitle}</h3>
          <CompatChecker
            labels={{
              ios: dict.success.ios,
              android: dict.success.android,
              pick: t.pick,
              placeholder: t.placeholder,
              yes: t.yes,
              no: t.no,
              maybe: t.maybe,
              testTitle: t.testTitle,
              testBody: t.testBody,
            }}
          />
        </div>
      </div>
    </section>
  );
}
