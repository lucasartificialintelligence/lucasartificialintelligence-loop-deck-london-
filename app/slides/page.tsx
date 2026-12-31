/** Lesson slides (31 Dec). */
import type { Metadata } from "next";
import LessonPick from "@/components/LessonPick";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Lesson slides · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string; l?: string }> }) {
  const sp = await searchParams;
  const course = sp.c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk">
      <h1>
        🖥️ {en ? "Lesson slides" : "Diapositivas de la lección"}
      </h1>
      <p className="lead noprint">{en ? "Any lesson as a deck to project: one line per slide, with its audio. Arrow keys or a clicker move on; A plays the line." : "Cualquier lección como diapositivas para proyectar: una frase por diapositiva, con su audio. Flechas o mando para avanzar; A reproduce la frase."}</p>
      <LessonPick course={course} mode="slides" start={sp.l} />
    </section>
  );
}
