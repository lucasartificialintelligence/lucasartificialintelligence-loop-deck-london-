/** Question or statement? (26 Dec, #16): /tune for the English course, /tune?c=es for Spanish. */
import type { Metadata } from "next";
import TuneDrill from "@/components/TuneDrill";

export const metadata: Metadata = { title: "Question or statement? · Loop Deck", description: "Hear and say the rise of a question and the fall of a statement." };

export default async function TunePage({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const es = (await searchParams).c === "es";
  return <TuneDrill course={es ? "es" : "en"} />;
}
