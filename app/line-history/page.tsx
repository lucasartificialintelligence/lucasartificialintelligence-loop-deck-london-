/** Line history (2 Jan 2027, the twelfth set). /line-history: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { LineHistory } from "@/components/Twelfth";
import "@/styles/feat-make.css";
import "@/styles/feat-ninth.css";

export const metadata: Metadata = { title: "Line history · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>📈 {en ? "Line history" : "Historial de una frase"}</h1>
      <p className="lead">{en ? "Every try on one line, over time." : "Cada intento de una frase, en el tiempo."}</p>
      <LineHistory course={course} />
    </section>
  );
}
