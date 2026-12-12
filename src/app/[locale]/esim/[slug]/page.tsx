import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CodeMark } from "@/components/CodeMark";
import { JsonLd } from "@/components/JsonLd";
import { DestinationSeoBlock } from "@/components/plan/DestinationSeoBlock";
import { PlanPicker } from "@/components/plan/PlanPicker";
import { countryName, formatEur, isLocale, localePath, type Locale } from "@/i18n/config";
import { format, getDictionary } from "@/i18n/dictionaries";
import { getCatalogSource, getDestination, getDestinations } from "@/lib/catalog";
import { DESTINATION_BY_SLUG } from "@/lib/catalog/destinations";
import { getDestinationSeo } from "@/lib/catalog/destination-seo";
import { destinationName, formatData } from "@/lib/catalog/display";
import { breadcrumbJsonLd, organizationJsonLd } from "@/lib/seo";
import { absoluteUrl, pageAlternates, SITE_NAME } from "@/lib/site";

export const revalidate = 3600;
export const dynamicParams = true;

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  return [...DESTINATION_BY_SLUG.keys()].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  const destination = await getDestination(slug);
  if (!destination) return {};
  const name = destinationName(destination.code, locale, dict);
  const price = formatEur(destination.minPriceCents, locale);
  const seo = getDestinationSeo(slug, locale);
  const title = seo ? format(seo.metaTitle, { price }) : format(dict.meta.planTitle, { name, price });
  const description = seo
    ? format(seo.metaDescription, { price })
    : format(dict.meta.planDescription, { name, price });
  return {
    title,
    description,
    alternates: pageAlternates(locale, `/esim/${slug}`),
    openGraph: { title, description, url: absoluteUrl(localePath(locale, `/esim/${slug}`)) },
  };
}

export default async function EsimPage({ params }: Props) {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const dict = getDictionary(locale);
  const destination = await getDestination(slug);
  if (!destination) notFound();
  const demo = (await getCatalogSource()) === "mock";

  const name = destinationName(destination.code, locale, dict);
  const seo = getDestinationSeo(slug, locale);
  const coverageNames =
    destination.coverage.length > 0
      ? destination.coverage.map((c) => countryName(c, locale)).sort((a, b) => a.localeCompare(b, locale))
      : [];

  const related = (await getDestinations())
    .filter((d) => d.slug !== slug && (d.region === destination.region || d.kind === "regional"))
    .slice(0, 4);

  return (
    <section className="wrap pb-20 pt-10 sm:pt-14">
      <Link
        href={localePath(locale, "/destinations")}
        className="inline-flex items-center gap-2 text-sm text-mute transition hover:text-ink"
      >
        <span aria-hidden="true">←</span> {dict.plan.back}
      </Link>

      <header className="mt-8 flex flex-wrap items-start gap-5">
        <CodeMark code={destination.code} size="xl" />
        <div className="min-w-0 flex-1">
          <h1 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            {format(dict.plan.heading, { name })}
          </h1>
          <p className="mt-3 max-w-2xl text-mute">{format(dict.plan.sub, { name })}</p>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink/70">{format(dict.plan.seoBody, { name })}</p>
        </div>
      </header>

      {coverageNames.length > 0 && (
        <div className="surface mt-10 rounded-xl p-5 sm:p-6">
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-mute">
            {dict.plan.coverage}
            {destination.kind === "regional" && (
              <span className="ml-2 text-sea">{dict.common.countriesCount.replace("{n}", String(coverageNames.length))}</span>
            )}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-ink/75">{coverageNames.join(" · ")}</p>
        </div>
      )}

      <h2 className="mt-14 font-display text-2xl font-semibold text-ink">{dict.plan.choose}</h2>
      <div className="mt-6">
        <Suspense fallback={<div className="surface h-64 animate-pulse rounded-xl" />}>
          <PlanPicker
            plans={destination.plans}
            locale={locale}
            dict={dict}
            demo={demo}
            destinationName={name}
          />
        </Suspense>
      </div>

      {seo && <DestinationSeoBlock copy={seo} />}

      {related.length > 0 && (
        <div className="mt-20">
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-mute">{dict.plan.otherLabel}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {related.map((d) => (
              <li key={d.slug}>
                <Link
                  href={localePath(locale, `/esim/${d.slug}`)}
                  className="inline-flex items-center gap-2 rounded-md border border-line bg-elevated py-1.5 pl-2 pr-3.5 text-sm text-ink/80 transition hover:border-sea/50 hover:text-ink"
                >
                  <CodeMark code={d.code} size="sm" />
                  {destinationName(d.code, locale, dict)}
                  <span className="font-mono text-[0.65rem] text-mute">
                    {dict.common.from} {formatEur(d.minPriceCents, locale)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            organizationJsonLd(),
            breadcrumbJsonLd(locale, [
              { name: SITE_NAME, path: "/" },
              { name: dict.nav.destinations, path: "/destinations" },
              { name: format(dict.plan.heading, { name }), path: `/esim/${slug}` },
            ]),
            {
              "@type": "Product",
              "@id": absoluteUrl(localePath(locale, `/esim/${slug}`)) + "#product",
              name: format(dict.plan.heading, { name }),
              description: seo
                ? format(seo.metaDescription, { price: formatEur(destination.minPriceCents, locale) })
                : format(dict.plan.sub, { name }),
              image: [
                absoluteUrl("/images/hero-commercial.jpg"),
                absoluteUrl("/images/logo-onesim-vip.png"),
              ],
              sku: destination.plans[0]?.id,
              brand: { "@type": "Brand", name: SITE_NAME },
              category: "Travel eSIM",
              offers: {
                "@type": "AggregateOffer",
                priceCurrency: "EUR",
                lowPrice: (destination.minPriceCents / 100).toFixed(2),
                highPrice: (Math.max(...destination.plans.map((p) => p.priceCents)) / 100).toFixed(2),
                offerCount: destination.plans.length,
                availability: "https://schema.org/InStock",
                url: absoluteUrl(localePath(locale, `/esim/${slug}`)),
                seller: { "@id": absoluteUrl("/#organization") },
              },
              additionalProperty: destination.plans.slice(0, 3).map((p) => ({
                "@type": "PropertyValue",
                name: `${formatData(p.dataGB)} / ${p.validityDays}d`,
                value: formatEur(p.priceCents, locale),
              })),
            },
            ...(seo
              ? [
                  {
                    "@type": "FAQPage",
                    "@id": absoluteUrl(localePath(locale, `/esim/${slug}`)) + "#faq",
                    mainEntity: seo.faq.map((item) => ({
                      "@type": "Question",
                      name: item.q,
                      acceptedAnswer: { "@type": "Answer", text: item.a },
                    })),
                  },
                ]
              : []),
          ],
        }}
      />
    </section>
  );
}
