import Image from "next/image";

export function Logo({ className = "", priority = false }: { className?: string; priority?: boolean }) {
  return (
    <span className={`inline-flex items-center ${className}`}>
      <Image
        src="/images/logo-onesim-vip.webp"
        alt="OneSIM VIP — Instant Global eSIM"
        width={640}
        height={640}
        priority={priority}
        className="h-11 w-auto object-contain object-left sm:h-12"
      />
    </span>
  );
}
