/** The Phone Lab (2 Jan 2027, review #16). /phone-lab: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import PhoneLab from "@/components/PhoneLab";
import "@/styles/feat-make.css";
import "@/styles/feat-ninth.css";

export const metadata: Metadata = { title: "Phone Lab · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>🔬 {en ? "Phone Lab" : "Laboratorio del móvil"}</h1>
      <p className="lead">{en ? "For advanced learners: the line, what the phone heard, and the sounds that keep coming back." : "Para nivel avanzado: la frase, lo que oyó el móvil y los sonidos que se repiten."}</p>
      <PhoneLab course={course} />
    </section>
  );
}
