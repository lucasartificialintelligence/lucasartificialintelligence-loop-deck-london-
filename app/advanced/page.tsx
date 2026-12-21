import type { Metadata } from "next";
import AdvancedModule from "@/components/AdvancedModule";

export const metadata: Metadata = { title: "Advanced speaking · Loop Deck" };

/** The Advanced speaking module (21 Dec). ?c=es: the Spanish course's. */
export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  return <AdvancedModule course={course} />;
}
