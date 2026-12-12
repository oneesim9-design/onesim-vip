import type { Dictionary } from "@/i18n/dictionaries";
import { eyebrow, h2 } from "../ui";

function StepVisual({ step }: { step: 0 | 1 | 2 }) {
  return (
    <div aria-hidden="true" className="surface mt-6 flex h-24 items-center justify-center rounded-xl px-5">
      {step === 0 && (
        <div className="flex w-full items-center gap-2.5 rounded-md border border-line bg-canvas px-3 py-2.5">
          <span className="size-3 rounded-full border-2 border-mute/50" />
          <span className="font-mono text-xs text-ink">FR</span>
          <span className="h-4 w-px bg-crimson" />
          <span className="ml-auto h-1.5 w-10 rounded-full bg-line" />
        </div>
      )}
      {step === 1 && (
        <div className="flex w-full items-center justify-between gap-3">
          <div className="space-y-1.5">
            <span className="block h-1.5 w-16 rounded-full bg-line" />
            <span className="block font-display text-xl font-semibold text-ink">€4.99</span>
          </div>
          <span className="rounded-md bg-crimson px-3.5 py-2">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2">
              <rect x="5" y="11" width="14" height="9" rx="2" />
              <path d="M8 11V8a4 4 0 0 1 8 0v3" />
            </svg>
          </span>
        </div>
      )}
      {step === 2 && (
        <div className="flex items-center gap-5">
          <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="#0b6e7a" strokeWidth="1.6">
            <path d="M3 8V5a2 2 0 0 1 2-2h3M16 3h3a2 2 0 0 1 2 2v3M21 16v3a2 2 0 0 1-2 2h-3M8 21H5a2 2 0 0 1-2-2v-3" />
            <path d="M8 8h3v3H8zM13 8h3v3h-3zM8 13h3v3H8zM14 14h2v2h-2z" />
          </svg>
          <div className="flex items-end gap-1">
            {[8, 14, 20, 26].map((height, i) => (
              <span key={height} className={`w-1.5 rounded-sm ${i < 3 ? "bg-crimson" : "bg-line"}`} style={{ height }} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function HowItWorks({ dict }: { dict: Dictionary }) {
  return (
    <section id="how" className="wrap pt-28">
      <p className={eyebrow}>{dict.how.eyebrow}</p>
      <h2 className={`${h2} mt-3 max-w-xl`}>{dict.how.title}</h2>

      <ol className="relative mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
        <span aria-hidden="true" className="absolute inset-x-0 top-[1.1rem] hidden h-px bg-line md:block" />
        {dict.how.steps.map((step, i) => (
          <li key={step.title} className="relative">
            <span className="relative z-10 flex size-9 items-center justify-center rounded-full border border-line bg-elevated font-mono text-xs text-sea">
              0{i + 1}
            </span>
            <StepVisual step={i as 0 | 1 | 2} />
            <h3 className="mt-5 font-display text-xl font-medium text-ink">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-mute">{step.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
