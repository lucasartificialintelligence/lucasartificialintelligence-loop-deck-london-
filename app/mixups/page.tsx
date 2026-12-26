/** Sound mix-ups (26 Dec, #11): /mixups for the English course, /mixups?c=es for Spanish. */
import type { Metadata } from "next";
import MixupTable from "@/components/MixupTable";

export const metadata: Metadata = { title: "Sound mix-ups · Loop Deck", description: "Pairs of words that change meaning with one sound, with tips, an ear test and a say-it check." };

export default async function MixupsPage({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const es = (await searchParams).c === "es";
  return <MixupTable course={es ? "es" : "en"} />;
}
