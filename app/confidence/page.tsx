/** Confidence check (1 Jan 2027, the ninth set). /confidence: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { Confidence } from "@/components/Ninth";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Confidence check · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>📈 {en ? "Confidence check" : "Mide tu confianza"}</h1>
      <p className="lead">{en ? "How sure you feel, before and after a short practice." : "Cuánta seguridad sientes, antes y después de practicar un poco."}</p>
      <Confidence course={course} />
    </section>
  );
}
