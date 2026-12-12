import Link from "next/link";
import { Suspense } from "react";
import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Logo } from "./Logo";
import { btnPrimary } from "./ui";

export function Header({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const links = [
    { href: localePath(locale, "/destinations"), label: dict.nav.destinations },
    { href: `${localePath(locale, "/")}#how`, label: dict.nav.how },
    { href: `${localePath(locale, "/")}#pricing`, label: dict.nav.pricing },
    { href: `${localePath(locale, "/")}#faq`, label: dict.nav.faq },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-elevated/90 backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between gap-3 sm:h-[4.25rem]">
        <Link href={localePath(locale, "/")} aria-label="OneSIM VIP">
          <Logo priority />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-sm text-mute transition hover:text-ink">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <Suspense fallback={<span className="h-9 w-14" />}>
            <LanguageSwitcher locale={locale} label="Language" />
          </Suspense>
          <Link href={localePath(locale, "/destinations")} className={`${btnPrimary} hidden !py-2 sm:inline-flex`}>
            {dict.nav.cta}
          </Link>

          <details className="group relative md:hidden">
            <summary
              aria-label={dict.nav.menu}
              className="flex size-9 cursor-pointer list-none items-center justify-center rounded-md border border-line text-ink [&::-webkit-details-marker]:hidden"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </summary>
            <nav className="paper absolute right-0 top-full mt-2 w-56 rounded-lg p-1.5 shadow-lg shadow-ink/10">
              {links.map((l) => (
                <Link key={l.href} href={l.href} className="block rounded-md px-3 py-2.5 text-sm text-ink hover:bg-canvas">
                  {l.label}
                </Link>
              ))}
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
