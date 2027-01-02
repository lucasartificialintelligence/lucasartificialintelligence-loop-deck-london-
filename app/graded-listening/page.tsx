/** One story, three levels (2 Jan 2027, the thirteenth set). /graded-listening: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { GradedLadder } from "@/components/Thirteenth";
import "@/styles/feat-make.css";
import "@/styles/feat-ninth.css";

export const metadata: Metadata = { title: "One story, three levels · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>🪜 {en ? "One story, three levels" : "Una historia, tres niveles"}</h1>
      <p className="lead">{en ? "The same story at A1, A2 and B1." : "La misma historia en A1, A2 y B1."}</p>
      <GradedLadder course={course} />
    </section>
  );
}
