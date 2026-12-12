import type { Metadata } from "next";
import type { ReactNode } from "react";
import { siteUrl } from "@/lib/site";

/**
 * Required root shell. The real `<html>` / `<body>` live in `app/[locale]/layout.tsx`
 * so every page can set `lang` correctly. Locale routing via `src/proxy.ts` ensures
 * every UI request lands under `/[locale]/…`.
 */
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
