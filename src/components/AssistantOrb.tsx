/** Upright assistant face — same vibe as the orb art, without the crooked SIM cut. */
export function AssistantOrb({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 128 128"
      className={className}
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="ao-face" x1="32" y1="18" x2="96" y2="110" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2563EB" />
          <stop offset="0.45" stopColor="#7C3AED" />
          <stop offset="1" stopColor="#E11D48" />
        </linearGradient>
        <linearGradient id="ao-ring" x1="12" y1="40" x2="116" y2="88" gradientUnits="userSpaceOnUse">
          <stop stopColor="#93C5FD" />
          <stop offset="0.5" stopColor="#E0E7FF" />
          <stop offset="1" stopColor="#F9A8D4" />
        </linearGradient>
      </defs>

      {/* Soft face — upright rounded square (not a SIM notch) */}
      <rect x="34" y="28" width="60" height="68" rx="18" fill="url(#ao-face)" />

      {/* Eyes */}
      <circle cx="52" cy="58" r="5.5" fill="#fff" />
      <circle cx="76" cy="58" r="5.5" fill="#fff" />

      {/* Soft smile */}
      <path
        d="M54 74c4 5 16 5 20 0"
        fill="none"
        stroke="#fff"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.9"
      />

      {/* Orbit ring (behind/front split via stroke) */}
      <ellipse
        cx="64"
        cy="64"
        rx="48"
        ry="18"
        fill="none"
        stroke="url(#ao-ring)"
        strokeWidth="4.5"
        transform="rotate(-28 64 64)"
        opacity="0.95"
      />
    </svg>
  );
}
