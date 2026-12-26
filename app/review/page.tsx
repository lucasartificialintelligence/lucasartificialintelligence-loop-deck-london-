/** The review queue (26 Dec, #5): /review for the English course, /review?c=es for Spanish. */
import type { Metadata } from "next";
import ReviewQueue from "@/components/ReviewQueue";

export const metadata: Metadata = { title: "Your review · Loop Deck", description: "Lines you missed, film phrases and radar replies, back on a widening schedule." };

export default async function ReviewPage({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const es = (await searchParams).c === "es";
  return <ReviewQueue course={es ? "es" : "en"} />;
}
