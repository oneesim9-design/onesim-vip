import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Faq } from "@/components/home/Faq";
import { FeaturedPlans, type FeaturedRow } from "@/components/home/FeaturedPlans";
import { FinalCta } from "@/components/home/FinalCta";
import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { InstallSection } from "@/components/home/InstallSection";
import { PricingSection } from "@/components/home/PricingSection";
import { TrustStrip } from "@/components/home/TrustStrip";
import { JsonLd } from "@/components/JsonLd";
import { isLocale, localePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getDestinations } from "@/lib/catalog";
import { QUICK_PICKS } from "@/lib/catalog/destinations";
import { closestPlan, destinationName } from "@/lib/catalog/display";
import { buildSearchItems } from "@/lib/catalog/search-items";
import { organizationJsonLd, searchActionJsonLd } from "@/lib/seo";
import { absoluteUrl, pageAlternates, SITE_NAME } from "@/lib/site";

/** Live catalogue must not be frozen at build time (eSIM Access is often unreachable from build IPs). */
export const dynamic = "force-dynamic";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return {
    title: { absolute: dict.meta.homeTitle },
    description: dict.meta.homeDescription,
    alternates: pageAlternates(locale, "/"),
    openGraph: {
      title: dict.meta.homeTitle,
      description: dict.meta.homeDescription,
      url: absoluteUrl(localePath(locale, "/")),
    },
  };
}

export default async function HomePage({ params }: Props) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const dict = getDictionary(locale);
  const destinations = await getDestinations();

  const searchItems = buildSearchItems(destinations, locale, dict);

  const picks = QUICK_PICKS.map((slug) => destinations.find((d) => d.slug === slug)).filter(
    (d): d is NonNullable<typeof d> => Boolean(d),
  );
  const pills = picks.map((d) => ({ slug: d.slug, code: d.code, name: destinationName(d.code, locale, dict) }));

  const featuredRows: FeaturedRow[] = picks.flatMap((d) => {
    const plan = closestPlan(d.plans, 5);
    return plan ? [{ slug: d.slug, code: d.code, name: destinationName(d.code, locale, dict), plan }] : [];
  });

  const morocco = destinations.find((d) => d.slug === "morocco");
  const receiptPlan = morocco ? closestPlan(morocco.plans, 5) : null;

  return (
    <>
      {/* Landing funnel: promise → how → proof → plans → price → install → CTA → FAQ */}
      <Hero locale={locale} dict={dict} searchItems={searchItems} pills={pills} />
      <HowItWorks dict={dict} />
      <TrustStrip dict={dict} />
      <FeaturedPlans locale={locale} dict={dict} rows={featuredRows} />
      <PricingSection
        locale={locale}
        dict={dict}
        receipt={
          morocco && receiptPlan ? { name: destinationName(morocco.code, locale, dict), plan: receiptPlan } : null
        }
      />
      <InstallSection dict={dict} />
      <FinalCta locale={locale} dict={dict} />
      <Faq dict={dict} />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            organizationJsonLd(dict.meta.homeDescription),
            {
              "@type": "WebSite",
              "@id": absoluteUrl("/#website"),
              url: absoluteUrl("/"),
              name: SITE_NAME,
              inLanguage: locale,
              publisher: { "@id": absoluteUrl("/#organization") },
              potentialAction: searchActionJsonLd(locale),
            },
            {
              "@type": "FAQPage",
              "@id": absoluteUrl(localePath(locale, "/")) + "#faq",
              mainEntity: dict.faq.items.map((item) => ({
                "@type": "Question",
                name: item.q,
                acceptedAnswer: { "@type": "Answer", text: item.a },
              })),
            },
          ],
        }}
      />
    </>
  );
}
