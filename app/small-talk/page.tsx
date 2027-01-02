/** Small talk by situation (1 Jan 2027, the tenth set). /small-talk: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { LineSets } from "@/components/Tenth";
import { SMALL_TALK } from "@/content/tenth";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Small talk by situation · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>☕ {en ? "Small talk by situation" : "Charla según el sitio"}</h1>
      <p className="lead">{en ? "The lift, the office kitchen, before a meeting." : "El ascensor, la cocina de la oficina, antes de una reunión."}</p>
      <LineSets course={course} sets={SMALL_TALK[course]} />
    </section>
  );
}
