import { encodeQr } from "@/lib/qr";

/** Crisp SVG QR code, black on white with a 4-module quiet zone (required for reliable scanning). */
export function QrCode({ value, label, className = "" }: { value: string; label: string; className?: string }) {
  const modules = encodeQr(value);
  const quiet = 4;
  const size = modules.length + quiet * 2;

  let path = "";
  modules.forEach((row, y) =>
    row.forEach((dark, x) => {
      if (dark) path += `M${x + quiet} ${y + quiet}h1v1h-1z`;
    }),
  );

  return (
    <svg
      role="img"
      aria-label={label}
      viewBox={`0 0 ${size} ${size}`}
      shapeRendering="crispEdges"
      className={`rounded-lg bg-white ${className}`}
    >
      <path d={path} fill="#12141a" />
    </svg>
  );
}
