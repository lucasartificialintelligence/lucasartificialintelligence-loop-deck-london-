/** Grammar, in plain words (31 Dec, the sixth set). /grammar: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { GrammarRef } from "@/components/More6";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Grammar, in plain words · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>
        📐 {en ? "Grammar, in plain words" : "Gramática, en palabras sencillas"}
      </h1>
      <p className="lead">{en ? "Every rule the course uses, with examples you can hear, and the lines that use it." : "Cada regla que usa el curso, con ejemplos que puedes oír y las frases que la usan."}</p>
      <GrammarRef course={course} />
    </section>
  );
}
