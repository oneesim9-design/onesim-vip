import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { DestinationFilters } from "@/components/catalog/DestinationFilters";
import { JsonLd } from "@/components/JsonLd";
import { eyebrow, h2 } from "@/components/ui";
import { formatEur, isLocale, localePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getDestinations } from "@/lib/catalog";
import { destinationName, destinationNameEn, normalizeForSearch } from "@/lib/catalog/display";
import { breadcrumbJsonLd, organizationJsonLd } from "@/lib/seo";
import { absoluteUrl, pageAlternates, SITE_NAME } from "@/lib/site";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return {
    title: dict.meta.destinationsTitle,
    description: dict.meta.destinationsDescription,
    alternates: pageAlternates(locale, "/destinations"),
    openGraph: {
      title: dict.meta.destinationsTitle,
      description: dict.meta.destinationsDescription,
      url: absoluteUrl(localePath(locale, "/destinations")),
    },
  };
}

export default async function DestinationsPage({ params }: Props) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const dict = getDictionary(locale);
  const destinations = await getDestinations();

  const items = destinations
    .map((d) => {
      const name = destinationName(d.code, locale, dict);
      return {
        ...d,
        name,
        keywords: normalizeForSearch(`${name} ${destinationNameEn(d.code)} ${d.code}`),
      };
    })
    .sort((a, b) => Number(b.popular) - Number(a.popular) || a.name.localeCompare(b.name, locale));

  return (
    <section className="wrap pb-20 pt-14 sm:pt-20">
      <p className={eyebrow}>{dict.nav.destinations}</p>
      <h1 className={`${h2} mt-3 max-w-2xl`}>{dict.catalog.title}</h1>
      <p className="mt-4 max-w-xl text-mute">{dict.catalog.sub}</p>
      <div className="mt-10">
        <Suspense fallback={<div className="surface h-40 animate-pulse rounded-2xl" />}>
          <DestinationFilters locale={locale} dict={dict} destinations={items} />
        </Suspense>
      </div>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            organizationJsonLd(),
            breadcrumbJsonLd(locale, [
              { name: SITE_NAME, path: "/" },
              { name: dict.nav.destinations, path: "/destinations" },
            ]),
            {
              "@type": "CollectionPage",
              "@id": absoluteUrl(localePath(locale, "/destinations")) + "#collection",
              name: dict.catalog.title,
              description: dict.catalog.sub,
              url: absoluteUrl(localePath(locale, "/destinations")),
              isPartOf: { "@id": absoluteUrl("/#website") },
              mainEntity: {
                "@type": "ItemList",
                numberOfItems: items.length,
                itemListElement: items.slice(0, 40).map((d, i) => ({
                  "@type": "ListItem",
                  position: i + 1,
                  url: absoluteUrl(localePath(locale, `/esim/${d.slug}`)),
                  name: `${d.name} eSIM`,
                  description: `${dict.common.from} ${formatEur(d.minPriceCents, locale)}`,
                })),
              },
            },
          ],
        }}
      />
    </section>
  );
}
