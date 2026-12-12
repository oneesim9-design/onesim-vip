import { Bricolage_Grotesque, Inter } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage", display: "swap" });

export default function RootNotFound() {
  return (
    <html lang="en" className={`${inter.variable} ${bricolage.variable}`}>
      <body className="min-h-dvh">
        <div className="wrap flex min-h-dvh flex-col items-center justify-center py-24 text-center">
          <p className="font-mono text-sm uppercase tracking-[0.25em] text-crimson">404</p>
          <h1 className="mt-4 font-display text-3xl font-semibold text-ink">Page not found</h1>
          <p className="mt-3 max-w-md text-mute">That page doesn&apos;t exist. Let&apos;s get you connected instead.</p>
          <Link
            href="/"
            className="mt-8 inline-flex items-center justify-center rounded-md bg-crimson px-5 py-3 text-sm font-semibold text-white"
          >
            Back to home
          </Link>
        </div>
      </body>
    </html>
  );
}
