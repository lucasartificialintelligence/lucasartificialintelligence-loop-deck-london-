/** Match a scheme of work (26 Dec, #38): /scheme?c=es for Spanish, /scheme for English. */
import type { Metadata } from "next";
import SchemeMatch from "@/components/SchemeMatch";

export const metadata: Metadata = { title: "Match your scheme of work · Loop Deck", robots: { index: false } };
export default async function SchemePage({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  return <SchemeMatch course={(await searchParams).c === "es" ? "es" : "en"} />;
}
