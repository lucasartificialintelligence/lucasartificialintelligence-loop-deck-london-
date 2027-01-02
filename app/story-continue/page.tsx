/** What happens next? (2 Jan 2027, the thirteenth set). /story-continue: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { StoryContinue } from "@/components/Thirteenth";
import "@/styles/feat-make.css";
import "@/styles/feat-ninth.css";

export const metadata: Metadata = { title: "What happens next? · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>✍️ {en ? "What happens next?" : "¿Qué pasa después?"}</h1>
      <p className="lead">{en ? "Hear how a story starts, then add the next line out loud." : "Oye cómo empieza una historia y añade la siguiente frase en voz alta."}</p>
      <StoryContinue course={course} />
    </section>
  );
}
