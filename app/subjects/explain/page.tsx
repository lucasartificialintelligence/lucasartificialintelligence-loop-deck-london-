/** Explain it to a friend (2 Jan 2027, the thirteenth set). /subjects/explain: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { ExplainIt } from "@/components/Thirteenth";
import "@/styles/feat-make.css";
import "@/styles/feat-ninth.css";

export const metadata: Metadata = { title: "Explain it to a friend · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>💬 {en ? "Explain it to a friend" : "Explícaselo a un amigo"}</h1>
      <p className="lead">{en ? "One idea, thirty seconds, three prompt words." : "Una idea, treinta segundos, tres palabras de ayuda."}</p>
      <ExplainIt course={course} />
    </section>
  );
}
