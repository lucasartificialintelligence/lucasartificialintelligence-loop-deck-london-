/**
 * A lesson as plain text (31 Dec, the sixth set #24): every line in order, as a list, for screen readers and for
 * anyone who'd rather read than play. /lesson-text?l=<id> (English course), &c=es for the Spanish course.
 */
import type { Metadata } from "next";
import { courseLessons, lessonLines } from "@/lib/course-lines";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Lesson as text · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string; l?: string }> }) {
  const sp = await searchParams;
  const course = sp.c === "es" ? "es" : "en";
  const en = course === "es";
  const lessons = courseLessons(course);
  const l = lessons.find((x) => x.id === sp.l);
  const q = en ? "?c=es&" : "?";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>📄 {en ? "Lessons as text" : "Lecciones en texto"}</h1>
      <p className="lead">{en ? "Each lesson's lines in order, as plain text: easy with a screen reader, or to read before you play the lesson." : "Las frases de cada lección en orden, en texto: cómodo con lector de pantalla o para leerlas antes de la lección."}</p>
      {l ? (
        <>
          <h2>{l.label[en ? "en" : "es"]}</h2>
          <ol lang={course}>{lessonLines(course, l.id).map((t) => <li key={t}>{t}</li>)}</ol>
          <p><a className="btn" href={l.href}>▶️ {en ? "Play this lesson" : "Hacer esta lección"}</a> <a href={`/lesson-text${en ? "?c=es" : ""}`}>{en ? "All lessons" : "Todas las lecciones"}</a></p>
        </>
      ) : (
        <ul>{lessons.map((x) => <li key={x.id}><a href={`/lesson-text${q}l=${x.id}`}>{x.label[en ? "en" : "es"]}</a></li>)}</ul>
      )}
    </section>
  );
}
