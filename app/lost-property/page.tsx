/** Lost property and theft (2 Jan 2027, the thirteenth set). /lost-property: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { LineSets } from "@/components/Tenth";
import { LOST } from "@/content/thirteenth";
import "@/styles/feat-make.css";
import "@/styles/feat-ninth.css";

export const metadata: Metadata = { title: "Lost property and theft · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>🎒 {en ? "Lost property and theft" : "Objetos perdidos y robos"}</h1>
      <p className="lead">{en ? "When something goes missing. Not for emergencies." : "Cuando pierdes algo o te lo roban. No es para urgencias."}</p>
      <LineSets course={course} sets={LOST[course]} />
    </section>
  );
}
