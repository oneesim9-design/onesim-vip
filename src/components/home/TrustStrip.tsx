import type { Dictionary } from "@/i18n/dictionaries";

const ICONS = [
  <path key="bolt" d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" />,
  <path key="signal" d="M5 19h.01M9 19v-4M13 19V10M17 19V5" />,
  <path key="shield" d="M12 3 5 6v6c0 4.2 2.8 7.4 7 9 4.2-1.6 7-4.8 7-9V6l-7-3Zm-3 9 2.2 2.2L15 10.5" />,
  <path key="route" d="M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm12-10a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM8 17h6a3 3 0 0 0 0-6h-4a3 3 0 0 1 0-6h6" />,
];

export function TrustStrip({ dict }: { dict: Dictionary }) {
  return (
    <section className="wrap pt-28">
      <ul className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {dict.trust.items.map((item, i) => (
          <li key={item.title} className="bg-elevated p-6">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0b6e7a" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {ICONS[i]}
            </svg>
            <h3 className="mt-5 font-display text-lg font-medium text-ink">{item.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-mute">{item.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
