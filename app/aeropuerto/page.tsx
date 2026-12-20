import type { Metadata } from "next";
import Border from "@/components/Border";
import { BORDER } from "@/content/border";

export const metadata: Metadata = { title: "Passport control · Loop Deck" };

/**
 * Passport control (19 Dec): pick a trip, read your travel card, answer the officer. ?c=es: Bogotá, Medellín, Mexico
 * City (Spanish course); otherwise UK Border (English course). A practice conversation; nothing recorded.
 */
export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string; trip?: string }> }) {
  const q = await searchParams;
  const c = q.c === "es" ? "es" : "en";
  // The Spanish course also lists the English-speaking trips (20 Dec); they open here on the English course.
  return <Border c={c} title={BORDER[c].title} trips={BORDER[c].trips} other={c === "es" ? BORDER.en.trips : undefined} start={q.trip} />;
}
