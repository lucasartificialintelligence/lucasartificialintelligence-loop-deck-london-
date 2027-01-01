/** Today (26 Dec, #29): /today for the English course, /today?c=es for Spanish. */
import LockedCount from "@/components/LockedCount";
import type { Metadata } from "next";
import TodayPlan from "@/components/TodayPlan";
import { NextBest } from "@/components/More4";

export const metadata: Metadata = { title: "Today · Loop Deck", description: "Your 15-minute plan: the next step, your review, something to hear and something to say." };

export default async function TodayPage({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const es = (await searchParams).c === "es";
  // 31 Dec, #1: one tap to the next best thing, above the day's plan.
  return (
    <>
      <div className="next-wrap">
        <LockedCount course={es ? "es" : "en"} />
        <NextBest course={es ? "es" : "en"} />
      </div>
      <TodayPlan course={es ? "es" : "en"} />
    </>
  );
}
