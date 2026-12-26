/** The 5-minute placement (26 Dec, #2): /placement for the English course, /placement?c=es for Spanish. */
import type { Metadata } from "next";
import PlacementCheck from "@/components/PlacementCheck";

export const metadata: Metadata = { title: "Where should you start? · Loop Deck", description: "A five-minute hear-and-say check that suggests where your path begins." };

export default async function PlacementPage({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const es = (await searchParams).c === "es";
  return <PlacementCheck course={es ? "es" : "en"} />;
}
