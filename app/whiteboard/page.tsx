/** Class mode on the whiteboard (30 Dec, #22): two teams, any lesson, topic or scene. No pupil data. */
import type { Metadata } from "next";
import { Whiteboard } from "@/components/TeacherExtras";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Whiteboard class mode · Loop Deck" };

export default async function WhiteboardPage({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk wb-page">
      <h1>🏆 {en ? "Whiteboard class mode" : "Modo clase en la pizarra digital"}</h1>
      <p className="lead">{en ? "Pick any lesson, topic or scene. Two teams; the voice says the line; the class speaks. Teams only: nothing about any pupil." : "Elige cualquier lección, tema o escena. Dos equipos; la voz dice la frase; la clase habla. Solo equipos: nada sobre ningún alumno."}</p>
      <section className="card">
        <Whiteboard course={course} />
      </section>
    </section>
  );
}
