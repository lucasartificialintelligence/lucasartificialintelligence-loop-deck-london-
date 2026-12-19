import type { Metadata } from "next";
import StarLibrary from "@/components/StarLibrary";

export const metadata: Metadata = { title: "My stars · Loop Deck" };

/** Stars and the achievements library (19 Dec). ?c=es for the Spanish course. */
export default async function StarsPage({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  return (
    <main className="wrap stars-page">
      <StarLibrary course={course} />
    </main>
  );
}
