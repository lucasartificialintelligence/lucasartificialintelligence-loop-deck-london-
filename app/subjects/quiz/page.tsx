/** Subject word quiz (2 Jan 2027, the eleventh set). /subjects/quiz: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { SubjectQuiz } from "@/components/Eleventh";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Subject word quiz · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>🎯 {en ? "Subject word quiz" : "Concurso de palabras"}</h1>
      <p className="lead">{en ? "Hear the meaning, say the word." : "Oye el significado y di la palabra."}</p>
      <SubjectQuiz course={course} />
    </section>
  );
}
