import Link from "next/link";
import { btnPrimary } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="wrap flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="font-mono text-sm uppercase tracking-[0.25em] text-crimson">404</p>
      <h1 className="mt-4 font-display text-3xl font-semibold text-ink">Page not found</h1>
      <p className="mt-3 max-w-md text-mute">That page doesn&apos;t exist. Let&apos;s get you connected instead.</p>
      <Link href="/" className={`${btnPrimary} mt-8`}>
        Back to home
      </Link>
    </div>
  );
}
