/** Label the diagram by voice (2 Jan 2027, the twelfth set). /subjects/label: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { LabelDiagram } from "@/components/Twelfth";
import "@/styles/feat-make.css";
import "@/styles/feat-ninth.css";

export const metadata: Metadata = { title: "Label the diagram by voice · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>🏷️ {en ? "Label the diagram by voice" : "Etiqueta el dibujo hablando"}</h1>
      <p className="lead">{en ? "A cell, a volcano and a circuit." : "Una célula, un volcán y un circuito."}</p>
      <LabelDiagram course={course} />
    </section>
  );
}
