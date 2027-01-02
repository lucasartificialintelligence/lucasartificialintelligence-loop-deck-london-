/** Negotiating (2 Jan 2027, the thirteenth set). /negotiate: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { LineSets } from "@/components/Tenth";
import { NEGOTIATE } from "@/content/thirteenth";
import "@/styles/feat-make.css";
import "@/styles/feat-ninth.css";

export const metadata: Metadata = { title: "Negotiating · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>🤝 {en ? "Negotiating" : "Negociar"}</h1>
      <p className="lead">{en ? "A market price, the rent, a pay rise." : "Un precio en el mercado, el alquiler, una subida de sueldo."}</p>
      <LineSets course={course} sets={NEGOTIATE[course]} />
    </section>
  );
}
