import type { Dictionary } from "@/i18n/dictionaries";
import { eyebrow, h2 } from "../ui";

export function Faq({ dict }: { dict: Dictionary }) {
  return (
    <section id="faq" className="wrap pt-28 pb-8">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.4fr] lg:gap-16">
        <div>
          <p className={eyebrow}>{dict.faq.eyebrow}</p>
          <h2 className={`${h2} mt-3`}>{dict.faq.title}</h2>
        </div>

        <div className="divide-y divide-line border-y border-line">
          {dict.faq.items.map((item) => (
            <details key={item.q} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left font-display text-lg font-medium text-ink transition hover:text-sea [&::-webkit-details-marker]:hidden">
                {item.q}
                <svg
                  className="shrink-0 text-mute transition-transform duration-300 group-open:rotate-45 group-open:text-crimson"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </summary>
              <p className="max-w-2xl pb-6 text-sm leading-relaxed text-mute">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
