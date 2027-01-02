/** Sports commentary (2 Jan 2027, the twelfth set). /sports: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { ListenQuiz } from "@/components/Tenth";
import { SPORTS } from "@/content/twelfth";
import "@/styles/feat-make.css";
import "@/styles/feat-ninth.css";

export const metadata: Metadata = { title: "Sports commentary · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>⚽ {en ? "Sports commentary" : "Comentarios deportivos"}</h1>
      <p className="lead">{en ? "Listen, then say what happened." : "Escucha y di qué ha pasado."}</p>
      <ListenQuiz course={course} items={SPORTS[course]} />
    </section>
  );
}
