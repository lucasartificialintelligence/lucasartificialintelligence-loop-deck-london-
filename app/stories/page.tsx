/** Graded stories (31 Dec, the sixth set). /stories: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { GradedStories } from "@/components/More6";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Graded stories · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>
        📚 {en ? "Graded stories" : "Historias por niveles"}
      </h1>
      <p className="lead">{en ? "One original story per level, A1 to B2, to read and hear line by line." : "Una historia original por nivel, de A1 a B2, para leer y oír frase a frase."}</p>
      <GradedStories course={course} />
    </section>
  );
}
