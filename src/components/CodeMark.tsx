/**
 * Official country / region flag.
 * - ISO 3166-1 alpha-2 via flagcdn (correct national flags)
 * - EU → European Union flag
 * - GL → globe (no single national flag)
 * Shown at 4:3 with object-contain so nothing is cropped (CH etc. stay correct).
 */

const FLAG_CDN = "https://flagcdn.com";

const SIZES = {
  sm: "h-4 w-[1.375rem]", // 16×22
  md: "h-6 w-8", // 24×32
  lg: "h-8 w-[2.75rem]", // 32×44
  xl: "h-10 w-[3.35rem]", // 40×53.6
} as const;

export type FlagSize = keyof typeof SIZES;

function flagSrc(code: string): string | null {
  const c = code.toUpperCase();
  if (c === "GL") return null;
  return `${FLAG_CDN}/w160/${c.toLowerCase()}.png`;
}

function GlobeMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.4 2.6 3.6 5.6 3.6 9s-1.2 6.4-3.6 9c-2.4-2.6-3.6-5.6-3.6-9S9.6 5.6 12 3Z" />
    </svg>
  );
}

export function CodeMark({
  code,
  size = "md",
  className = "",
}: {
  code: string;
  size?: FlagSize;
  className?: string;
}) {
  const src = flagSrc(code);
  const regional = code === "EU" || code === "GL";

  return (
    <span
      aria-hidden="true"
      title={code}
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-sm border ${SIZES[size]} ${
        regional ? "border-sea/35 bg-sea/8 text-sea" : "border-line bg-canvas"
      } ${className}`}
    >
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt=""
          width={160}
          height={120}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-contain"
        />
      ) : (
        <GlobeMark className="size-[60%]" />
      )}
    </span>
  );
}
