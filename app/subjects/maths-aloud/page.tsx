/** Reading maths aloud (2 Jan 2027, the thirteenth set). /subjects/maths-aloud: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { MathsAloud } from "@/components/Thirteenth";
import "@/styles/feat-make.css";
import "@/styles/feat-ninth.css";

export const metadata: Metadata = { title: "Reading maths aloud · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>🔢 {en ? "Reading maths aloud" : "Leer matemáticas en voz alta"}</h1>
      <p className="lead">{en ? "Squares, fractions, decimals and equations." : "Cuadrados, fracciones, decimales y ecuaciones."}</p>
      <MathsAloud course={course} />
    </section>
  );
}
