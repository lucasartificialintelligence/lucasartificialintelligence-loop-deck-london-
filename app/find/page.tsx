/** Phrase finder (31 Dec, the fifth set). */
import type { Metadata } from "next";
import { PhraseFinder } from "@/components/More5";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Phrase finder · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk">
      <h1>
        🔎 {en ? "Phrase finder" : "Buscador de frases"}
      </h1>
      <p className="lead">{en ? "Type a situation and get every line in Loop Deck that fits, with where to practise it." : "Escribe una situación y te salen todas las frases de Loop Deck que encajan, con dónde practicarlas."}</p>
      <PhraseFinder course={course} />
    </section>
  );
}
