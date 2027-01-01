/** Asking, not answering (1 Jan, the seventh set). /ask: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { AskDrill } from "@/components/Drills7";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Asking, not answering · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>
        ❓ {en ? "Asking, not answering" : "Preguntar, no contestar"}
      </h1>
      <p className="lead">{en ? "You hear the answer; you ask the question that gets it." : "Oyes la respuesta; haces la pregunta."}</p>
      <AskDrill course={course} />
    </section>
  );
}
