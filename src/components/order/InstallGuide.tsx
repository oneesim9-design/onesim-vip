"use client";

import { useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries";

export function InstallGuide({ dict }: { dict: Dictionary }) {
  const [tab, setTab] = useState<"ios" | "android">("ios");
  const steps = tab === "ios" ? dict.success.iosSteps : dict.success.androidSteps;

  return (
    <div>
      <h2 className="font-display text-2xl font-semibold text-ink">{dict.success.guideTitle}</h2>
      <div role="tablist" className="mt-5 inline-flex rounded-md border border-line bg-canvas p-1">
        {(["ios", "android"] as const).map((t) => (
          <button
            key={t}
            role="tab"
            type="button"
            aria-selected={tab === t}
            onClick={() => setTab(t)}
            className={`rounded px-4 py-1.5 text-sm font-medium transition ${
              tab === t ? "bg-elevated text-ink shadow-sm" : "text-mute hover:text-ink"
            }`}
          >
            {dict.success[t]}
          </button>
        ))}
      </div>
      <ol className="mt-6 space-y-4">
        {steps.map((step, i) => (
          <li key={step} className="flex gap-4">
            <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-line font-mono text-xs text-sea">
              {i + 1}
            </span>
            <p className="pt-0.5 text-sm leading-relaxed text-mute">{step}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
