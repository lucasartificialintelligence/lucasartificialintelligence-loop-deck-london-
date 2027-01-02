/** Numbers in noise (1 Jan 2027, the tenth set). /numbers-noise: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { NumbersNoise } from "@/components/Tenth";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Numbers in noise · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>🔊 {en ? "Numbers in noise" : "Números con ruido"}</h1>
      <p className="lead">{en ? "Prices, platforms and times over a crowd." : "Precios, andenes y horas con gente alrededor."}</p>
      <NumbersNoise course={course} />
    </section>
  );
}
