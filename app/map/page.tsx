/** The course map (26 Dec, #1): /map is the English course (Spanish UI), /map?c=es the Spanish course. */
import type { Metadata } from "next";
import CourseMap from "@/components/CourseMap";
import CourseGoal from "@/components/CourseGoal";

export const metadata: Metadata = { title: "Course map · Loop Deck", description: "Five stages from A1 to C1, what you'll be able to do at each, and the activities that teach it." };

export default async function MapPage({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const es = (await searchParams).c === "es";
  return (
    <>
      <CourseGoal course={es ? "es" : "en"} />
      <CourseMap course={es ? "es" : "en"} />
    </>
  );
}
