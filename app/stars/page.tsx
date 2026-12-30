import type { Metadata } from "next";
import StarLibrary from "@/components/StarLibrary";
import CanDoPanel from "@/components/CanDoPanel";
import CourseGoal from "@/components/CourseGoal";
import { Milestones, MinutesSpoken } from "@/components/More3";

export const metadata: Metadata = { title: "My stars · Loop Deck" };

/** Stars and the achievements library (19 Dec). ?c=es for the Spanish course. */
export default async function StarsPage({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  return (
    <div className="stars-page">
      {/* 27 Dec: the course badges and trophy come first: what you're working towards, and what you've earned */}
      <CourseGoal course={course} />
      {/* 26 Dec (#33): what you can do comes before the counts */}
      <CanDoPanel course={course} />
      {/* 30 Dec, the third 30 (#13, #17): minutes actually spoken, and milestones */}
      <MinutesSpoken course={course} />
      <Milestones course={course} />
      <StarLibrary course={course} />
    </div>
  );
}
