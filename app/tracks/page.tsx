/** Tracks for your goal (30 Dec, the second 30). */
import type { Metadata } from "next";
import { Tracks } from "@/components/More2Home";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Tracks for your goal · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk-index">
      <h1>
        🧭 {en ? "Tracks for your goal" : "Caminos según tu objetivo"}
      </h1>
      <p className="lead">{en ? "Pick what you're learning for: a ready-made path through the lessons, scenes and workouts that fit it." : "Elige para qué aprendes: un camino hecho con las lecciones, escenas y ejercicios que encajan."}</p>
      <Tracks course={course} />
    </section>
  );
}
