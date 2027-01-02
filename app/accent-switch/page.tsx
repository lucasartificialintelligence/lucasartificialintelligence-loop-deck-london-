/** Accent switch (1 Jan 2027, the tenth set). /accent-switch: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { AccentSwitch } from "@/components/Tenth";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Accent switch · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>🌐 {en ? "Accent switch" : "Cambio de acento"}</h1>
      <p className="lead">{en ? "The same line in two accents, then say it back." : "La misma frase con dos acentos, y luego dila tú."}</p>
      <AccentSwitch course={course} />
    </section>
  );
}
