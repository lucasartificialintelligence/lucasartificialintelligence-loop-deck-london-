import type { Metadata } from "next";
import StarLibrary from "@/components/StarLibrary";
import CanDoPanel from "@/components/CanDoPanel";

export const metadata: Metadata = { title: "My stars · Loop Deck" };

/** Stars and the achievements library (19 Dec). ?c=es for the Spanish course. */
export default async function StarsPage({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  return (
    <div className="stars-page">
      {/* 26 Dec (#33): what you can do comes before the counts */}
      <CanDoPanel course={course} />
      <StarLibrary course={course} />
    </div>
  );
}
