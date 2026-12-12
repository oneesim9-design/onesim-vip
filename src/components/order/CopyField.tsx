"use client";

import { useState } from "react";

export function CopyField({
  label,
  value,
  copyLabel,
  copiedLabel,
  mono = true,
}: {
  label: string;
  value: string;
  copyLabel: string;
  copiedLabel: string;
  mono?: boolean;
}) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* ignore */
    }
  }

  return (
    <div>
      <p className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-mute">{label}</p>
      <div className="mt-1.5 flex items-stretch gap-2">
        <code
          className={`min-w-0 flex-1 overflow-x-auto rounded-md border border-line bg-canvas px-3 py-2.5 text-sm text-ink ${
            mono ? "font-mono" : ""
          }`}
        >
          {value}
        </code>
        <button
          type="button"
          onClick={copy}
          className="shrink-0 rounded-md border border-line px-3 text-xs text-mute transition hover:border-ink/30 hover:text-ink"
        >
          {copied ? copiedLabel : copyLabel}
        </button>
      </div>
    </div>
  );
}
