"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { AssistantOrb } from "./AssistantOrb";
import { btnPrimary } from "./ui";

type Msg = { role: "user" | "assistant"; text: string };

export function SiteAssistant({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.assistant;
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([{ role: "assistant", text: t.welcome }]);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  async function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || busy) return;
    setMessages((prev) => [...prev, { role: "user", text: trimmed }]);
    setInput("");
    setBusy(true);
    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          locale,
          history: messages.map((m) => ({ role: m.role, text: m.text })),
        }),
      });
      const data = (await res.json()) as { reply?: string };
      setMessages((prev) => [...prev, { role: "assistant", text: data.reply || t.error }]);
    } catch {
      setMessages((prev) => [...prev, { role: "assistant", text: t.error }]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="pointer-events-none fixed bottom-5 right-5 z-[60] flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {open && (
        <section
          className="pointer-events-auto flex h-[min(70vh,520px)] w-[min(100vw-1.5rem,380px)] flex-col overflow-hidden rounded-2xl border border-line bg-elevated shadow-[0_16px_48px_rgba(18,20,26,0.16)] animate-rise"
          aria-label={t.title}
        >
          <header className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
            <div className="flex items-center gap-3">
              <span className="relative flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#2f6fed]/35 bg-white">
                <AssistantOrb className="size-9" />
              </span>
              <div>
                <p className="font-display text-base font-semibold text-ink">{t.title}</p>
                <p className="text-xs text-mute">{t.subtitle}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-md px-2 py-1 text-sm text-mute transition hover:bg-canvas hover:text-ink"
              aria-label={t.close}
            >
              ✕
            </button>
          </header>

          <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
            {messages.map((m, i) => (
              <div
                key={`${m.role}-${i}`}
                className={`max-w-[90%] rounded-xl px-3.5 py-2.5 text-sm leading-relaxed ${
                  m.role === "user"
                    ? "ml-auto bg-crimson text-white"
                    : "border border-line bg-canvas text-ink"
                }`}
              >
                {m.text}
              </div>
            ))}
            {busy && (
              <p className="text-xs text-mute" aria-live="polite">
                {t.thinking}
              </p>
            )}
            <div ref={bottomRef} />
          </div>

          <div className="border-t border-line p-3">
            <div className="mb-2 flex flex-wrap gap-1.5">
              {t.suggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  disabled={busy}
                  onClick={() => void send(s)}
                  className="rounded-md border border-line bg-canvas px-2.5 py-1 text-[0.7rem] text-mute transition hover:border-crimson/40 hover:text-ink disabled:opacity-50"
                >
                  {s}
                </button>
              ))}
            </div>
            <form
              className="flex gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                void send(input);
              }}
            >
              <label className="sr-only" htmlFor="assistant-input">
                {t.placeholder}
              </label>
              <input
                id="assistant-input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t.placeholder}
                disabled={busy}
                maxLength={1000}
                className="min-w-0 flex-1 rounded-md border border-line bg-canvas px-3 py-2.5 text-sm text-ink outline-none placeholder:text-mute/70 focus:border-sea"
              />
              <button type="submit" disabled={busy || !input.trim()} className={`${btnPrimary} !px-3.5 !py-2.5`}>
                {t.send}
              </button>
            </form>
            <p className="mt-2 text-center text-[0.65rem] text-mute">
              {t.footer}{" "}
              <a href="mailto:partners@onesim.vip" className="text-sea hover:underline">
                partners@onesim.vip
              </a>
            </p>
          </div>
        </section>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="animate-assistant-float pointer-events-auto group relative flex size-[72px] items-center justify-center rounded-full border-[3px] border-[#2f6fed] bg-white p-1 transition hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sea sm:size-[80px]"
        aria-expanded={open}
        aria-label={open ? t.close : t.launcher}
      >
        <span className="absolute inset-[5px] rounded-full border border-[#c9d3e8]" aria-hidden="true" />
        <span className="animate-assistant-wiggle relative flex size-[85%] items-center justify-center">
          <AssistantOrb className="size-full" />
        </span>
        {!open && (
          <span className="absolute -left-1 -top-1 rounded-full bg-crimson px-2 py-0.5 text-[0.62rem] font-semibold uppercase tracking-wide text-white shadow-sm">
            {t.launcher}
          </span>
        )}
      </button>
    </div>
  );
}
