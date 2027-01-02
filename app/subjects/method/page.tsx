/** Your experiment, spoken (2 Jan 2027, the thirteenth set). /subjects/method: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { ScienceMethod } from "@/components/Thirteenth";
import "@/styles/feat-make.css";
import "@/styles/feat-ninth.css";

export const metadata: Metadata = { title: "Your experiment, spoken · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>🔬 {en ? "Your experiment, spoken" : "Tu experimento, en voz alta"}</h1>
      <p className="lead">{en ? "Hypothesis, method, results, conclusion." : "Hipótesis, método, resultados y conclusión."}</p>
      <ScienceMethod course={course} />
    </section>
  );
}
