import Link from "next/link";
import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { btnPrimary, h2 } from "../ui";

export function FinalCta({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.finalCta;
  return (
    <section className="wrap pt-28 pb-8">
      <div className="relative overflow-hidden rounded-2xl bg-[#271635] px-6 py-12 text-center sm:px-10 sm:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            background:
              "radial-gradient(ellipse 70% 60% at 50% 0%, #8f0a2e55, transparent 70%), radial-gradient(ellipse 50% 40% at 80% 100%, #0b6e7a44, transparent 65%)",
          }}
        />
        <div className="relative mx-auto max-w-2xl">
          <p className="font-mono text-[0.72rem] uppercase tracking-[0.18em] text-white/55">{t.eyebrow}</p>
          <h2 className={`${h2} mt-4 text-white`}>{t.title}</h2>
          <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-white/70">{t.sub}</p>
          <Link
            href={localePath(locale, "/destinations")}
            className={`${btnPrimary} mt-8 !bg-crimson !px-7 !py-3.5 text-base hover:!bg-crimson-hi`}
          >
            {t.cta}
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
