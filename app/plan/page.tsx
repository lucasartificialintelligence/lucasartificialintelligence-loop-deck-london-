/** My week, planned (31 Dec, the sixth set #3): a goal and minutes a day; lighter after missed days. */
import type { Metadata } from "next";
import { WeeklyPlan } from "@/components/More6";
import { courseLessons } from "@/lib/course-lines";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "My weekly plan · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  const lessons = courseLessons(course).map((l) => ({ href: l.href, label: l.label }));
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>🗓️ {en ? "My weekly plan" : "Mi plan semanal"}</h1>
      <p className="lead">{en ? "Pick a goal and how long you have. Miss a day and the plan gets lighter, never guilt-tripping." : "Elige un objetivo y cuánto tiempo tienes. Si te saltas un día, el plan se aligera, sin reproches."}</p>
      <WeeklyPlan course={course} lessons={lessons} />
    </section>
  );
}
