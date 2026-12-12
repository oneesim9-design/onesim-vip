import Link from "next/link";
import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { LEGAL_NAV, type LegalDoc } from "@/lib/legal/docs";
import { eyebrow } from "../ui";

export function LegalDocView({
  locale,
  dict,
  doc,
}: {
  locale: Locale;
  dict: Dictionary;
  doc: LegalDoc;
}) {
  return (
    <article className="wrap pb-20 pt-12 sm:pt-16">
      <p className={eyebrow}>{dict.legal.hub}</p>
      <h1 className="mt-3 max-w-3xl font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">{doc.title}</h1>
      <p className="mt-4 max-w-2xl text-mute">{doc.summary}</p>
      <p className="mt-2 font-mono text-xs text-mute">
        {dict.legal.updated}: {doc.updated}
      </p>

      <nav aria-label={dict.legal.hub} className="mt-8 flex flex-wrap gap-2 border-y border-line py-4">
        {LEGAL_NAV.map((item) => {
          const active = item.id === doc.id;
          return (
            <Link
              key={item.id}
              href={localePath(locale, item.href)}
              className={`rounded-md border px-3 py-1.5 text-sm transition ${
                active ? "border-crimson/40 bg-crimson/10 text-ink" : "border-line bg-elevated text-mute hover:text-ink"
              }`}
            >
              {dict.legal.docs[item.id]}
            </Link>
          );
        })}
      </nav>

      <div className="mx-auto mt-12 max-w-3xl space-y-10">
        {doc.sections.map((section) => (
          <section key={section.title}>
            <h2 className="font-display text-xl font-semibold text-ink">{section.title}</h2>
            <div className="mt-3 space-y-3 text-sm leading-relaxed text-mute">
              {section.body.map((paragraph) => (
                <p key={paragraph.slice(0, 48)}>{paragraph}</p>
              ))}
            </div>
          </section>
        ))}
      </div>

      <p className="mx-auto mt-14 max-w-3xl rounded-md border border-amber-500/25 bg-amber-50 px-4 py-3 text-sm text-amber-950/80">
        {dict.legal.draftNotice}
      </p>
    </article>
  );
}
