/** The politeness ladder (1 Jan, the seventh set). /polite: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { PoliteLadder } from "@/components/Drills7";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "The politeness ladder · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>
        🎩 {en ? "The politeness ladder" : "La escalera de la cortesía"}
      </h1>
      <p className="lead">{en ? "Direct, polite, very polite: choose the step that fits." : "Directo, educado, muy educado: elige el escalón."}</p>
      <PoliteLadder course={course} />
    </section>
  );
}
