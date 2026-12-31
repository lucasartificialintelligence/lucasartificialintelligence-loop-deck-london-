/** Phrase of the day (31 Dec, the sixth set). /phrase-of-the-day: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { PhraseOfDay } from "@/components/More6";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Phrase of the day · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>
        🌅 {en ? "Phrase of the day" : "La frase del día"}
      </h1>
      <p className="lead">{en ? "One phrase a day, to hear and say." : "Una frase al día, para oírla y decirla."}</p>
      <PhraseOfDay course={course} />
    </section>
  );
}
