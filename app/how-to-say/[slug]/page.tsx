import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PhrasePage from "@/components/PhrasePage";
import { findPhrase, phrasesFor } from "@/lib/phrase-pages";

export const dynamicParams = false;
export function generateStaticParams() {
  return phrasesFor("es").map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = findPhrase("es", (await params).slug);
  if (!p) return {};
  const from = p.from.replace(/[.]$/, "");
  return {
    title: `How to say "${from}" in Spanish · Loop Deck`,
    description: `${p.to} Hear it and practise saying it out loud, free.`,
    alternates: { canonical: `/how-to-say/${p.slug}` },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const p = findPhrase("es", (await params).slug);
  if (!p) notFound();
  return <PhrasePage p={p} />;
}
