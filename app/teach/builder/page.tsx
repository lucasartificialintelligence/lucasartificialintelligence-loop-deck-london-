/** Lesson builder (30 Dec, the second 30). */
import type { Metadata } from "next";
import { LessonBuilder } from "@/components/TeacherMore";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Lesson builder · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk">
      <h1>
        🧱 {en ? "Lesson builder" : "Creador de clases"}
      </h1>
      <p className="lead">{en ? "Pick a warm-up, a main activity, a game and a close. Get a timed plan with links, ready to print." : "Elige un calentamiento, una actividad principal, un juego y un cierre. Obtén un plan con tiempos y enlaces, listo para imprimir."}</p>
      <LessonBuilder course={course} />
    </section>
  );
}
