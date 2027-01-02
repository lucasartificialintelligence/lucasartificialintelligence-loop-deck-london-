/** Science practicals (2 Jan 2027, the eleventh set). /subjects/practical: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { Practical } from "@/components/Eleventh";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Science practicals · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>🧪 {en ? "Science practicals" : "Prácticas de ciencias"}</h1>
      <p className="lead">{en ? "The lab, step by step, safety first." : "El laboratorio paso a paso, primero la seguridad."}</p>
      <Practical course={course} />
    </section>
  );
}
