/** Today (26 Dec, #29): /today for the English course, /today?c=es for Spanish. */
import type { Metadata } from "next";
import TodayPlan from "@/components/TodayPlan";

export const metadata: Metadata = { title: "Today · Loop Deck", description: "Your 15-minute plan: the next step, your review, something to hear and something to say." };

export default async function TodayPage({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const es = (await searchParams).c === "es";
  return <TodayPlan course={es ? "es" : "en"} />;
}
