/** Natural conversations (26 Dec, #22): /natural for the English course, /natural?c=es for Spanish. */
import type { Metadata } from "next";
import NaturalTalk from "@/components/NaturalTalk";

export const metadata: Metadata = { title: "Natural conversations · Loop Deck", description: "Longer, faster, less predictable conversations at B1 and up, answered in your own words." };

export default async function NaturalPage({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const es = (await searchParams).c === "es";
  return <NaturalTalk course={es ? "es" : "en"} />;
}
