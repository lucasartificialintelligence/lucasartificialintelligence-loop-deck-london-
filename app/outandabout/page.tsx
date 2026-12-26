/** Out and about (26 Dec, #30): /outandabout for the English course, /outandabout?c=es for Spanish. */
import type { Metadata } from "next";
import OutAbout from "@/components/OutAbout";

export const metadata: Metadata = { title: "Out and about · Loop Deck", description: "Arrive, find your way, get things done: one module with a final challenge per unit." };

export default async function OutPage({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const es = (await searchParams).c === "es";
  return <OutAbout course={es ? "es" : "en"} />;
}
