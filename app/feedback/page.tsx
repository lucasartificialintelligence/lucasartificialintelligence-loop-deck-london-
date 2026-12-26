/** Beta feedback (26 Dec, #50): /feedback for the English course, /feedback?c=es for Spanish. Off until the beta starts. */
import type { Metadata } from "next";
import BetaFeedback from "@/components/BetaFeedback";

export const metadata: Metadata = { title: "Feedback · Loop Deck", robots: { index: false } };
export default async function FeedbackPage({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  return <BetaFeedback course={(await searchParams).c === "es" ? "es" : "en"} />;
}
