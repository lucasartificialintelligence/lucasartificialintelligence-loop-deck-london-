/** Give instructions (2 Jan 2027, the eleventh set). /give-instructions: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { LineSets } from "@/components/Tenth";
import { INSTRUCTIONS } from "@/content/eleventh";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Give instructions · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>🧭 {en ? "Give instructions" : "Da instrucciones"}</h1>
      <p className="lead">{en ? "A recipe, the way to your flat, a machine: step by step." : "Una receta, cómo llegar a tu casa, una máquina: paso a paso."}</p>
      <LineSets course={course} sets={INSTRUCTIONS[course]} />
    </section>
  );
}
