/** Job interview practice (1 Jan 2027, the tenth set). /interview: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { Interview } from "@/components/Tenth2";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Job interview practice · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>🤝 {en ? "Job interview practice" : "Practica la entrevista de trabajo"}</h1>
      <p className="lead">{en ? "An interview for every job, that follows your answers." : "Una entrevista para cada trabajo, que sigue tus respuestas."}</p>
      <Interview course={course} />
    </section>
  );
}
