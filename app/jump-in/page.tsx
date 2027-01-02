/** Interrupt politely (1 Jan 2027, the tenth set). /jump-in: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { LineSets } from "@/components/Tenth";
import { INTERRUPT } from "@/content/tenth";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Interrupt politely · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>✋ {en ? "Interrupt politely" : "Interrumpir con educación"}</h1>
      <p className="lead">{en ? "Getting a word in, and getting back on track." : "Meter baza y volver al tema."}</p>
      <LineSets course={course} sets={INTERRUPT[course]} />
    </section>
  );
}
