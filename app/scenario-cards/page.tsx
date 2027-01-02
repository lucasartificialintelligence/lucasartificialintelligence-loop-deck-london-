/** Scenario cards (2 Jan 2027, the thirteenth set). /scenario-cards: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { ScenarioCards } from "@/components/Thirteenth";
import "@/styles/feat-make.css";
import "@/styles/feat-ninth.css";

export const metadata: Metadata = { title: "Scenario cards · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>🎲 {en ? "Scenario cards" : "Tarjetas de situación"}</h1>
      <p className="lead">{en ? "A place, a problem and a person. Talk your way through it." : "Un sitio, un problema y una persona. Resuélvelo hablando."}</p>
      <ScenarioCards course={course} />
    </section>
  );
}
