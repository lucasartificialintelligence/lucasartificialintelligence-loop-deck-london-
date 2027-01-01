/** Word endings that carry across (1 Jan 2027, the ninth set). /cognates: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { Cognates } from "@/components/Ninth";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Word endings that carry across · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>🔁 {en ? "Word endings that carry across" : "Terminaciones que pasan de un idioma a otro"}</h1>
      <p className="lead">{en ? "Learn six endings and hundreds of words come free. And a few look-alikes that don't mean what you think." : "Aprende seis terminaciones y te llevas cientos de palabras. Y unas cuantas que engañan."}</p>
      <Cognates course={course} />
    </section>
  );
}
