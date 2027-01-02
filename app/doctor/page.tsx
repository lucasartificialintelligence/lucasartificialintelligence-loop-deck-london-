/** Rehearse a doctor's appointment (2 Jan 2027, the eleventh set). /doctor: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { LineSets } from "@/components/Tenth";
import { LIFE_ADMIN } from "@/content/eleventh";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Rehearse a doctor's appointment · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>🩺 {en ? "Rehearse a doctor's appointment" : "Ensaya la cita con el médico"}</h1>
      <p className="lead">{en ? "What's wrong, how long, and what to ask. Practice only, no medical advice." : "Qué te pasa, desde cuándo y qué preguntar. Solo para practicar, sin consejos médicos."}</p>
      <LineSets course={course} sets={LIFE_ADMIN.doctor[course]} />
    </section>
  );
}
