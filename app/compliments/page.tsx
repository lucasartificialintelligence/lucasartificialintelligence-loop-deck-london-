/** Compliments and thanks (2 Jan 2027, the thirteenth set). /compliments: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { LineSets } from "@/components/Tenth";
import { COMPLIMENTS } from "@/content/thirteenth";
import "@/styles/feat-make.css";
import "@/styles/feat-ninth.css";

export const metadata: Metadata = { title: "Compliments and thanks · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>🌼 {en ? "Compliments and thanks" : "Cumplidos y gracias"}</h1>
      <p className="lead">{en ? "Giving one, taking one, and saying thank you properly." : "Hacer un cumplido, aceptarlo y dar las gracias bien."}</p>
      <LineSets course={course} sets={COMPLIMENTS[course]} />
    </section>
  );
}
