import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PhrasePage from "@/components/PhrasePage";
import { findPhrase, phrasesFor } from "@/lib/phrase-pages";

export const dynamicParams = false;
export function generateStaticParams() {
  return phrasesFor("en").map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = findPhrase("en", (await params).slug);
  if (!p) return {};
  const from = p.from.replace(/[.]$/, "");
  return {
    title: `Cómo se dice "${from}" en inglés · Loop Deck`,
    description: `${p.to} Escúchalo y practica decirlo en voz alta, gratis.`,
    alternates: { canonical: `/como-se-dice/${p.slug}` },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const p = findPhrase("en", (await params).slug);
  if (!p) notFound();
  return <PhrasePage p={p} />;
}
