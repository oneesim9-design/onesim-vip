import type { MetadataRoute } from "next";
import { locales, localePath } from "@/i18n/config";
import { DESTINATIONS } from "@/lib/catalog/destinations";
import { absoluteUrl, languageAlternates } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = [
    "/",
    "/destinations",
    "/legal",
    "/legal/terms",
    "/legal/privacy",
    "/legal/refund",
    "/legal/notices",
    ...DESTINATIONS.map((d) => `/esim/${d.slug}`),
  ];

  return pages.flatMap((path) =>
    locales.map((locale) => ({
      url: absoluteUrl(localePath(locale, path)),
      lastModified: now,
      changeFrequency: path === "/" ? ("weekly" as const) : ("daily" as const),
      priority:
        path === "/" ? 1 : path === "/destinations" ? 0.9 : path.startsWith("/esim/") ? 0.85 : 0.6,
      alternates: { languages: languageAlternates(path) },
    })),
  );
}
