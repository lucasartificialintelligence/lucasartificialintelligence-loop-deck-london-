/** Speed ladder (1 Jan 2027, the tenth set). /speed-ladder: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { SpeedLadder } from "@/components/Tenth";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Speed ladder · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>🪜 {en ? "Speed ladder" : "Escalera de velocidad"}</h1>
      <p className="lead">{en ? "One sentence: slow, normal, fast, street speed." : "Una frase: despacio, normal, rápido y a velocidad de calle."}</p>
      <SpeedLadder course={course} />
    </section>
  );
}
