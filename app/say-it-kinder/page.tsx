/** Say it kinder (2 Jan 2027, the eleventh set). /say-it-kinder: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { SayKinder } from "@/components/Eleventh";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Say it kinder · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>🌷 {en ? "Say it kinder" : "Dilo con más tacto"}</h1>
      <p className="lead">{en ? "A blunt line, then the polite way to say it." : "Una frase brusca y cómo decirla con educación."}</p>
      <SayKinder course={course} />
    </section>
  );
}
