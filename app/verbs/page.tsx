/** Verb trainer (31 Dec, the sixth set). /verbs: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { VerbTrainer } from "@/components/More6";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Verb trainer · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>
        🔁 {en ? "Verb trainer" : "Entrenador de verbos"}
      </h1>
      <p className="lead">{en ? "The everyday verbs in all the forms you need, then a quick quiz." : "Los verbos irregulares más comunes y una prueba rápida."}</p>
      <VerbTrainer course={course} />
    </section>
  );
}
