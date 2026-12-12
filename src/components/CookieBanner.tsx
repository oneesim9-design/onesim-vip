"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { btnGhost, btnPrimary } from "./ui";

const STORAGE_KEY = "onesim-cookie-consent";

type Consent = "accepted" | "essential";

export function CookieBanner({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const [visible, setVisible] = useState(false);
  const t = dict.cookies;

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored !== "accepted" && stored !== "essential") setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  function choose(value: Consent) {
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch {
      /* ignore private mode */
    }
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-labelledby="cookie-banner-title"
      aria-describedby="cookie-banner-desc"
      className="fixed inset-x-0 bottom-0 z-50 p-3 sm:p-5"
    >
      <div className="wrap mx-auto max-w-3xl animate-rise rounded-xl border border-line bg-elevated p-5 shadow-[0_12px_40px_rgba(18,20,26,0.12)] sm:p-6">
        <p id="cookie-banner-title" className="font-display text-lg font-semibold text-ink">
          {t.title}
        </p>
        <p id="cookie-banner-desc" className="mt-2 text-sm leading-relaxed text-mute">
          {t.body}{" "}
          <Link
            href={localePath(locale, "/legal/privacy")}
            className="font-medium text-sea underline-offset-2 transition hover:text-sea-hi hover:underline"
          >
            {t.privacy}
          </Link>
          .
        </p>
        <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end sm:gap-3">
          <button type="button" onClick={() => choose("essential")} className={`${btnGhost} !py-2.5`}>
            {t.essential}
          </button>
          <button type="button" onClick={() => choose("accepted")} className={`${btnPrimary} !py-2.5`}>
            {t.accept}
          </button>
        </div>
      </div>
    </div>
  );
}
