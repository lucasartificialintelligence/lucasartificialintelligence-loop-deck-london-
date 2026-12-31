/** Typing á, ñ, ¿ and ¡ (31 Dec, the sixth set). /accents: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { AccentTrainer } from "@/components/More6";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Typing á, ñ, ¿ and ¡ · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>
        ⌨️ {en ? "Typing á, ñ, ¿ and ¡" : "Apóstrofos y mayúsculas"}
      </h1>
      <p className="lead">{en ? "How to type Spanish letters on any keyboard, then practise." : "Cómo escribir I'm, don't e it's, con mayúsculas donde tocan."}</p>
      <AccentTrainer course={course} />
    </section>
  );
}
