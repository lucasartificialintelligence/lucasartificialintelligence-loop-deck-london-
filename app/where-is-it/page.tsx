/** Where is it? (2 Jan 2027, the twelfth set). /where-is-it: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { WhereIsIt } from "@/components/Twelfth";
import "@/styles/feat-make.css";
import "@/styles/feat-ninth.css";

export const metadata: Metadata = { title: "Where is it? · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>🛋️ {en ? "Where is it?" : "¿Dónde está?"}</h1>
      <p className="lead">{en ? "Say where things are in the drawn room." : "Di dónde están las cosas en el dibujo."}</p>
      <WhereIsIt course={course} />
    </section>
  );
}
