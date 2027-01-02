/** Asking the teacher for help (2 Jan 2027, the twelfth set). /subjects/ask-teacher: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { LineSets } from "@/components/Tenth";
import { TEACHER_HELP } from "@/content/twelfth";
import "@/styles/feat-make.css";
import "@/styles/feat-ninth.css";

export const metadata: Metadata = { title: "Asking the teacher for help · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>🙋 {en ? "Asking the teacher for help" : "Pedir ayuda al profesor"}</h1>
      <p className="lead">{en ? "The right question for each subject." : "La pregunta adecuada en cada asignatura."}</p>
      <LineSets course={course} sets={TEACHER_HELP[course]} />
    </section>
  );
}
