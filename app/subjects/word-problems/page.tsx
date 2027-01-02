/** Maths word problems (2 Jan 2027, the eleventh set). /subjects/word-problems: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { WordProblems } from "@/components/Eleventh";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Maths word problems · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>➗ {en ? "Maths word problems" : "Problemas de matemáticas"}</h1>
      <p className="lead">{en ? "Hear the problem, say your working." : "Oye el problema y di cómo lo resuelves."}</p>
      <WordProblems course={course} />
    </section>
  );
}
