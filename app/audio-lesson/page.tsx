/** Audio-only lesson (31 Dec). */
import type { Metadata } from "next";
import LessonPick from "@/components/LessonPick";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Audio-only lesson · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string; l?: string }> }) {
  const sp = await searchParams;
  const course = sp.c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk">
      <h1>
        🎧 {en ? "Audio-only lesson" : "Lección solo audio"}
      </h1>
      <p className="lead noprint">{en ? "For screen-reader users and anyone who'd rather not look: the whole lesson by sound and keyboard." : "Para quien usa lector de pantalla o prefiere no mirar: toda la lección con sonido y teclado."}</p>
      <LessonPick course={course} mode="audio" start={sp.l} />
    </section>
  );
}
