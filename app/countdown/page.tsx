/** Countdown to your date (1 Jan, the eighth set). /countdown: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { Countdown } from "@/components/Eighth";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Countdown to your date · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>📅 {en ? "Countdown to your date" : "Cuenta atrás para tu fecha"}</h1>
      <p className="lead">{en ? "An interview, a trip, a move: pick the date and get a plan worked back from it." : "Una entrevista, un viaje, una mudanza: elige la fecha y te damos un plan hacia atrás."}</p>
      <Countdown course={course} />
    </section>
  );
}
