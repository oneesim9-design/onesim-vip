import Link from "next/link";
import { localeMeta, localePath, locales, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { LEGAL_NAV } from "@/lib/legal/docs";
import { Logo } from "./Logo";

export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const explore = [
    { href: localePath(locale, "/destinations"), label: dict.nav.destinations },
    { href: `${localePath(locale, "/")}#how`, label: dict.nav.how },
    { href: `${localePath(locale, "/")}#pricing`, label: dict.nav.pricing },
    { href: `${localePath(locale, "/")}#faq`, label: dict.nav.faq },
  ];

  return (
    <footer className="mt-28 border-t border-line bg-elevated">
      <div className="wrap grid gap-12 py-14 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div className="max-w-xs">
          <Logo />
          <p className="mt-4 text-sm leading-relaxed text-mute">{dict.footer.tagline}</p>
        </div>

        <nav aria-label={dict.footer.explore}>
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-mute">{dict.footer.explore}</p>
          <ul className="mt-4 space-y-2.5">
            {explore.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-sm text-ink/80 transition hover:text-crimson">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={dict.footer.legal}>
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-mute">{dict.footer.legal}</p>
          <ul className="mt-4 space-y-2.5">
            <li>
              <Link href={localePath(locale, "/legal")} className="text-sm text-ink/80 transition hover:text-crimson">
                {dict.legal.hubTitle}
              </Link>
            </li>
            {LEGAL_NAV.map((item) => (
              <li key={item.id}>
                <Link href={localePath(locale, item.href)} className="text-sm text-ink/80 transition hover:text-crimson">
                  {dict.legal.docs[item.id]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={dict.footer.language}>
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-mute">{dict.footer.language}</p>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5">
            {locales.map((l) => (
              <li key={l}>
                <Link href={localePath(l, "/")} hrefLang={l} lang={l} className="text-sm text-ink/80 transition hover:text-crimson">
                  {localeMeta[l].native}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-line">
        <p className="wrap py-5 text-xs text-mute">
          © {new Date().getFullYear()} OneSIM VIP · onesim.vip · {dict.footer.rights}
        </p>
      </div>
    </footer>
  );
}
