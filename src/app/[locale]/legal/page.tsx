import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { eyebrow, h2 } from "@/components/ui";
import { isLocale, localePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { LEGAL_DOCS, LEGAL_NAV } from "@/lib/legal/docs";
import { breadcrumbJsonLd, organizationJsonLd } from "@/lib/seo";
import { absoluteUrl, pageAlternates, SITE_NAME } from "@/lib/site";

export const revalidate = 86400;

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return {
    title: dict.legal.hubTitle,
    description: dict.legal.hubSub,
    alternates: pageAlternates(locale, "/legal"),
    openGraph: { title: dict.legal.hubTitle, description: dict.legal.hubSub, url: absoluteUrl(localePath(locale, "/legal")) },
  };
}

export default async function LegalHubPage({ params }: Props) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const dict = getDictionary(locale);

  return (
    <section className="wrap pb-20 pt-12 sm:pt-16">
      <p className={eyebrow}>{dict.legal.hub}</p>
      <h1 className={`${h2} mt-3 max-w-2xl`}>{dict.legal.hubTitle}</h1>
      <p className="mt-4 max-w-2xl text-mute">{dict.legal.hubSub}</p>

      <ul className="mt-12 grid gap-4 sm:grid-cols-2">
        {LEGAL_NAV.map((item) => {
          const doc = LEGAL_DOCS[item.id];
          return (
            <li key={item.id}>
              <Link
                href={localePath(locale, item.href)}
                className="surface block h-full rounded-xl p-6 transition hover:border-ink/25"
              >
                <h2 className="font-display text-xl font-semibold text-ink">{dict.legal.docs[item.id]}</h2>
                <p className="mt-2 text-sm leading-relaxed text-mute">{doc.summary}</p>
                <span className="mt-4 inline-block text-sm text-crimson">{dict.legal.read} →</span>
              </Link>
            </li>
          );
        })}
      </ul>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            organizationJsonLd(),
            breadcrumbJsonLd(locale, [
              { name: SITE_NAME, path: "/" },
              { name: dict.legal.hubTitle, path: "/legal" },
            ]),
            {
              "@type": "WebPage",
              "@id": absoluteUrl(localePath(locale, "/legal")) + "#webpage",
              name: dict.legal.hubTitle,
              description: dict.legal.hubSub,
              url: absoluteUrl(localePath(locale, "/legal")),
              isPartOf: { "@id": absoluteUrl("/#website") },
            },
          ],
        }}
      />
    </section>
  );
}
