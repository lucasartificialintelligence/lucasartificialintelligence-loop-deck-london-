/** Your weak-sound playlist (1 Jan 2027, the tenth set). /coach-playlist: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { CoachPlaylist } from "@/components/Tenth";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Your weak-sound playlist · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>🎧 {en ? "Your weak-sound playlist" : "Tu lista de puntos flojos"}</h1>
      <p className="lead">{en ? "Built from your coach notes. Hands-free." : "Hecha con tus notas del entrenador. Manos libres."}</p>
      <CoachPlaylist course={course} />
    </section>
  );
}
