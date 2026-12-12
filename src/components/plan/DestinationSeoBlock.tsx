import type { DestinationSeoCopy } from "@/lib/catalog/destination-seo";

export function DestinationSeoBlock({ copy }: { copy: DestinationSeoCopy }) {
  return (
    <div className="mt-16 grid gap-10 lg:grid-cols-2">
      <section>
        <h2 className="font-display text-2xl font-semibold text-ink">{copy.tipsTitle}</h2>
        <ul className="mt-5 space-y-3">
          {copy.tips.map((tip) => (
            <li key={tip} className="flex gap-3 text-sm leading-relaxed text-ink/80">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#d10f3f"
                strokeWidth="2.4"
                className="mt-1 shrink-0"
                aria-hidden="true"
              >
                <path d="m5 12.5 4.5 4.5L19 7.5" />
              </svg>
              {tip}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="font-display text-2xl font-semibold text-ink">FAQ</h2>
        <div className="mt-5 divide-y divide-line border-y border-line">
          {copy.faq.map((item) => (
            <details key={item.q} className="group py-4">
              <summary className="cursor-pointer list-none font-medium text-ink marker:content-none [&::-webkit-details-marker]:hidden">
                <span className="flex items-start justify-between gap-4">
                  {item.q}
                  <span aria-hidden="true" className="text-mute transition group-open:rotate-45">
                    +
                  </span>
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-mute">{item.a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
