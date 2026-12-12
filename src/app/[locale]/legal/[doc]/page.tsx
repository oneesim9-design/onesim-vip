import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalDocView } from "@/components/legal/LegalDocView";
import { isLocale, localePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { LEGAL_DOCS, type LegalDocId } from "@/lib/legal/docs";
import { absoluteUrl, pageAlternates } from "@/lib/site";

export const revalidate = 86400;

const DOC_IDS = Object.keys(LEGAL_DOCS) as LegalDocId[];

type Props = { params: Promise<{ locale: string; doc: string }> };

function isDocId(value: string): value is LegalDocId {
  return DOC_IDS.includes(value as LegalDocId);
}

export function generateStaticParams() {
  return DOC_IDS.flatMap((doc) =>
    (["en", "fr", "es", "it", "de", "nl"] as const).map((locale) => ({ locale, doc })),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, doc: docId } = await params;
  if (!isLocale(locale) || !isDocId(docId)) return {};
  const dict = getDictionary(locale);
  const doc = LEGAL_DOCS[docId];
  const title = dict.legal.docs[docId];
  return {
    title,
    description: doc.summary,
    alternates: pageAlternates(locale, `/legal/${docId}`),
    openGraph: {
      title,
      description: doc.summary,
      url: absoluteUrl(localePath(locale, `/legal/${docId}`)),
    },
  };
}

export default async function LegalDocPage({ params }: Props) {
  const { locale: raw, doc: docId } = await params;
  if (!isLocale(raw) || !isDocId(docId)) notFound();
  const locale: Locale = raw;
  const dict = getDictionary(locale);
  return <LegalDocView locale={locale} dict={dict} doc={LEGAL_DOCS[docId]} />;
}
