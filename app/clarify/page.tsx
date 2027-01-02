/** Clarify at work (2 Jan 2027, the twelfth set). /clarify: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { LineSets } from "@/components/Tenth";
import { CLARIFY } from "@/content/twelfth";
import "@/styles/feat-make.css";
import "@/styles/feat-ninth.css";

export const metadata: Metadata = { title: "Clarify at work · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>❓ {en ? "Clarify at work" : "Aclarar en el trabajo"}</h1>
      <p className="lead">{en ? "When instructions are vague, ask." : "Cuando las instrucciones no están claras, pregunta."}</p>
      <LineSets course={course} sets={CLARIFY[course]} />
    </section>
  );
}
