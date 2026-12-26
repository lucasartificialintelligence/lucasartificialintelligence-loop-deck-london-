/** The pattern index (26 Dec, #7): /patterns is the English course (Spanish UI), /patterns?c=es the Spanish course. */
import type { Metadata } from "next";
import PatternIndex from "@/components/PatternIndex";

export const metadata: Metadata = { title: "Pattern index · Loop Deck", description: "Every pattern on the course, searchable, with where it's taught." };

export default async function PatternsPage({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const es = (await searchParams).c === "es";
  return <PatternIndex course={es ? "es" : "en"} />;
}
