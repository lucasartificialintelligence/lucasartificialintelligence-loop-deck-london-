/** A 30-second opinion (1 Jan, the seventh set). /opinion: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { Opinion30 } from "@/components/Drills7";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "A 30-second opinion · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>
        💬 {en ? "A 30-second opinion" : "Tu opinión en 30 segundos"}
      </h1>
      <p className="lead">{en ? "One question, one view, one reason." : "Una pregunta, una opinión, una razón."}</p>
      <Opinion30 course={course} />
    </section>
  );
}
