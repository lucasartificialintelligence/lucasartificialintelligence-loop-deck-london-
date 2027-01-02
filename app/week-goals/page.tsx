/** Three goals for the week (2 Jan 2027, the twelfth set). /week-goals: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { WeekGoals } from "@/components/Twelfth";
import "@/styles/feat-make.css";
import "@/styles/feat-ninth.css";

export const metadata: Metadata = { title: "Three goals for the week · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>🎯 {en ? "Three goals for the week" : "Tres metas para la semana"}</h1>
      <p className="lead">{en ? "Set them yourself. Look back at the weekend." : "Las pones tú. Miras atrás el fin de semana."}</p>
      <WeekGoals course={course} />
    </section>
  );
}
