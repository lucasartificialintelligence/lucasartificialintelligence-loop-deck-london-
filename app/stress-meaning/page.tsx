/** Stress changes meaning (2 Jan 2027, the thirteenth set). /stress-meaning: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { StressMeaning } from "@/components/Thirteenth";
import "@/styles/feat-make.css";
import "@/styles/feat-ninth.css";

export const metadata: Metadata = { title: "Stress changes meaning · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>💥 {en ? "Stress changes meaning" : "El énfasis cambia el sentido"}</h1>
      <p className="lead">{en ? "The same sentence, a different word leaned on." : "La misma frase, con el peso en otra palabra."}</p>
      <StressMeaning course={course} />
    </section>
  );
}
