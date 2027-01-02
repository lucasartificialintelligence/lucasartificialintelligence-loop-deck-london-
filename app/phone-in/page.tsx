/** Radio phone-in (2 Jan 2027, the thirteenth set). /phone-in: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { PhoneIn } from "@/components/Thirteenth";
import "@/styles/feat-make.css";
import "@/styles/feat-ninth.css";

export const metadata: Metadata = { title: "Radio phone-in · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>📻 {en ? "Radio phone-in" : "Llamadas a la radio"}</h1>
      <p className="lead">{en ? "Listen to a caller, then answer as the presenter." : "Escucha al oyente y contesta como presentador."}</p>
      <PhoneIn course={course} />
    </section>
  );
}
