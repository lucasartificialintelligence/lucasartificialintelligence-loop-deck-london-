import type { Metadata } from "next";
import Border from "@/components/Border";
import { BORDER } from "@/content/border";

export const metadata: Metadata = { title: "Passport control · Loop Deck" };

/**
 * Passport control (19 Dec): pick a trip, read your travel card, answer the officer. ?c=es: Bogotá, Medellín, Mexico
 * City (Spanish course); otherwise UK Border (English course). A practice conversation; nothing recorded.
 */
export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const c = (await searchParams).c === "es" ? "es" : "en";
  return <Border c={c} title={BORDER[c].title} trips={BORDER[c].trips} />;
}
