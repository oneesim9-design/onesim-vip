import { localePath, type Locale } from "@/i18n/config";
import { absoluteUrl, SITE_NAME } from "@/lib/site";

/** Shared Organization node for JSON-LD graphs. */
export function organizationJsonLd(description?: string) {
  return {
    "@type": "Organization" as const,
    "@id": absoluteUrl("/#organization"),
    name: SITE_NAME,
    url: absoluteUrl("/"),
    logo: {
      "@type": "ImageObject" as const,
      url: absoluteUrl("/images/logo-onesim-vip.png"),
    },
    ...(description ? { description } : {}),
    contactPoint: {
      "@type": "ContactPoint" as const,
      email: "partners@onesim.vip",
      contactType: "customer support",
      availableLanguage: ["en", "fr", "es", "it", "de", "nl"],
    },
  };
}

export function breadcrumbJsonLd(
  locale: Locale,
  crumbs: Array<{ name: string; path: string }>,
) {
  return {
    "@type": "BreadcrumbList" as const,
    "@id": absoluteUrl(localePath(locale, crumbs[crumbs.length - 1]?.path ?? "/")) + "#breadcrumb",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem" as const,
      position: i + 1,
      name: c.name,
      item: absoluteUrl(localePath(locale, c.path)),
    })),
  };
}

/** Google-recommended SearchAction shape. */
export function searchActionJsonLd(locale: Locale) {
  return {
    "@type": "SearchAction" as const,
    target: {
      "@type": "EntryPoint" as const,
      urlTemplate: `${absoluteUrl(localePath(locale, "/destinations"))}?q={search_term_string}`,
    },
    "query-input": "required name=search_term_string",
  };
}
