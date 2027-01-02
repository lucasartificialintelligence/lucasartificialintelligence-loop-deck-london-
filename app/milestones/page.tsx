/** Quiet milestones (2 Jan 2027, the eleventh set). /milestones: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { Milestones } from "@/components/Eleventh";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Quiet milestones · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>🪨 {en ? "Quiet milestones" : "Hitos tranquilos"}</h1>
      <p className="lead">{en ? "Lines said out loud, counted. No streaks." : "Frases dichas en voz alta, contadas. Sin rachas."}</p>
      <Milestones course={course} />
    </section>
  );
}
