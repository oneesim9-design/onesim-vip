"use client";

import { useId, useState } from "react";

type Platform = "ios" | "android";
type Verdict = "yes" | "no" | "maybe";

const MODELS: Record<Platform, Array<{ label: string; verdict: Verdict }>> = {
  ios: [
    { label: "iPhone 15, 16 and 17 series", verdict: "yes" },
    { label: "iPhone 13 and 14 series", verdict: "yes" },
    { label: "iPhone 11 and 12 series", verdict: "yes" },
    { label: "iPhone XS, XS Max, XR", verdict: "yes" },
    { label: "iPhone SE (2nd and 3rd generation)", verdict: "yes" },
    { label: "iPhone bought in mainland China", verdict: "maybe" },
    { label: "iPhone X, 8 and older", verdict: "no" },
  ],
  android: [
    { label: "Google Pixel 4 and newer", verdict: "yes" },
    { label: "Samsung Galaxy S20 to S25 series", verdict: "yes" },
    { label: "Samsung Galaxy Z Flip / Z Fold", verdict: "yes" },
    { label: "Google Pixel 3 / 3a", verdict: "maybe" },
    { label: "Samsung Galaxy A-series", verdict: "maybe" },
    { label: "Motorola, Xiaomi, OnePlus, Oppo, other brands", verdict: "maybe" },
    { label: "Samsung Galaxy S10 and older", verdict: "no" },
  ],
};

interface Props {
  labels: {
    ios: string;
    android: string;
    pick: string;
    placeholder: string;
    yes: string;
    no: string;
    maybe: string;
    testTitle: string;
    testBody: string;
  };
}

const verdictStyle: Record<Verdict, string> = {
  yes: "border-emerald-600/30 bg-emerald-50 text-emerald-900",
  no: "border-crimson/30 bg-crimson/5 text-crimson",
  maybe: "border-amber-500/30 bg-amber-50 text-amber-950",
};

export function CompatChecker({ labels }: Props) {
  const id = useId();
  const [platform, setPlatform] = useState<Platform>("ios");
  const [selected, setSelected] = useState<number | null>(null);
  const model = selected === null ? null : MODELS[platform][selected];

  return (
    <div className="surface rounded-xl p-5 sm:p-7">
      <div role="tablist" aria-label="Platform" className="inline-flex rounded-md border border-line bg-canvas p-1">
        {(["ios", "android"] as const).map((p) => (
          <button
            key={p}
            role="tab"
            type="button"
            aria-selected={platform === p}
            onClick={() => {
              setPlatform(p);
              setSelected(null);
            }}
            className={`rounded px-4 py-1.5 text-sm font-medium transition ${
              platform === p ? "bg-elevated text-ink shadow-sm" : "text-mute hover:text-ink"
            }`}
          >
            {labels[p]}
          </button>
        ))}
      </div>

      <label htmlFor={`${id}-model`} className="mt-6 block text-sm font-medium text-ink">
        {labels.pick}
      </label>
      <select
        id={`${id}-model`}
        value={selected ?? ""}
        onChange={(e) => setSelected(e.target.value === "" ? null : Number(e.target.value))}
        className="mt-2 w-full rounded-md border border-line bg-elevated px-3.5 py-3 text-sm text-ink outline-none transition focus:border-sea"
      >
        <option value="">{labels.placeholder}</option>
        {MODELS[platform].map((m, i) => (
          <option key={m.label} value={i}>
            {m.label}
          </option>
        ))}
      </select>

      <div aria-live="polite" className="mt-4 min-h-[3.5rem]">
        {model && (
          <p className={`rounded-md border px-4 py-3 text-sm ${verdictStyle[model.verdict]}`}>{labels[model.verdict]}</p>
        )}
      </div>

      <div className="mt-5 border-t border-line pt-5">
        <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-sea">{labels.testTitle}</p>
        <p className="mt-2 text-sm leading-relaxed text-mute">{labels.testBody}</p>
      </div>
    </div>
  );
}
