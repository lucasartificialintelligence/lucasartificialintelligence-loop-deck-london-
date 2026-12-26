/** The listening room (26 Dec, #14, #15): /listen for the English course, /listen?c=es for Spanish. */
import type { Metadata } from "next";
import ListeningRoom from "@/components/ListeningRoom";

export const metadata: Metadata = { title: "Listening room · Loop Deck", description: "Lines from the films at three speeds, with gaps to fill, and Spanish accents from your device." };

export default async function ListenPage({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const es = (await searchParams).c === "es";
  return <ListeningRoom course={es ? "es" : "en"} />;
}
