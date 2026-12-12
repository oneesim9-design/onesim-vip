"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { isLocale, localeMeta, localePath, locales, type Locale } from "@/i18n/config";

export function LanguageSwitcher({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname() || "/";
  const search = useSearchParams().toString();

  const segments = pathname.split("/");
  const rest = isLocale(segments[1] ?? "") ? `/${segments.slice(2).join("/")}` : pathname;
  const suffix = search ? `?${search}` : "";

  return (
    <details className="group relative">
      <summary
        aria-label={label}
        className="flex cursor-pointer list-none items-center gap-1.5 rounded-md border border-line bg-elevated px-2.5 py-2 font-mono text-xs uppercase tracking-wider text-mute transition hover:border-ink/30 hover:text-ink [&::-webkit-details-marker]:hidden"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3Z" />
        </svg>
        {locale}
      </summary>
      <ul className="paper absolute right-0 top-full z-50 mt-2 min-w-40 rounded-lg p-1.5 shadow-lg shadow-ink/10">
        {locales.map((l) => (
          <li key={l}>
            <Link
              href={`${localePath(l, rest || "/")}${suffix}`}
              hrefLang={l}
              lang={l}
              aria-current={l === locale ? "true" : undefined}
              className={`flex items-center justify-between rounded-md px-3 py-2 text-sm transition hover:bg-canvas ${
                l === locale ? "text-ink font-medium" : "text-mute"
              }`}
            >
              {localeMeta[l].native}
              <span className="font-mono text-[0.65rem] uppercase text-mute/70">{l}</span>
            </Link>
          </li>
        ))}
      </ul>
    </details>
  );
}
