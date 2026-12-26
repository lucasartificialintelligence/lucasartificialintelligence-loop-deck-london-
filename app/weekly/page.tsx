/** The weekly check (26 Dec, #6): /weekly for the English course, /weekly?c=es for Spanish. */
import type { Metadata } from "next";
import WeeklyCheck from "@/components/WeeklyCheck";

export const metadata: Metadata = { title: "Can you now…? · Loop Deck", description: "A five-minute weekly check: six lines from your week and one goal." };

export default async function WeeklyPage({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const es = (await searchParams).c === "es";
  return <WeeklyCheck course={es ? "es" : "en"} />;
}
