/** Tongue-twister warm-up (2 Jan 2027, the eleventh set). /twisters: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { LineSets } from "@/components/Tenth";
import { TWISTERS } from "@/content/eleventh";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Tongue-twister warm-up · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>👅 {en ? "Tongue-twister warm-up" : "Trabalenguas para calentar"}</h1>
      <p className="lead">{en ? "One hard sound at a time. Slowly first." : "Un sonido difícil cada vez. Primero despacio."}</p>
      <LineSets course={course} sets={TWISTERS[course]} />
    </section>
  );
}
