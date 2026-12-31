/** Dictation from any lines (31 Dec, the sixth set #6): the daily episodes, graded stories and course lessons. */
import type { Metadata } from "next";
import { Dictation } from "@/components/More6";
import { DAILY, GRADED } from "@/content/more-6";
import { courseLessons, lessonLines } from "@/lib/course-lines";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Dictation · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string; l?: string }> }) {
  const sp = await searchParams;
  const course = sp.c === "es" ? "es" : "en";
  const en = course === "es";
  const lessons = courseLessons(course);
  const pick = lessons.find((l) => l.id === sp.l);
  const lines = pick ? lessonLines(course, pick.id).slice(0, 12) : [...DAILY[course].eps.flatMap((e) => e.lines.map((l) => l[1])), ...GRADED[course].slice(0, 2).flatMap((s) => s.lines.map((l) => l[0]))].slice(0, 20);
  const q = en ? "?c=es&" : "?";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>📝 {en ? "Dictation" : "Dictado"}</h1>
      <p className="lead">{en ? "Hear a line, type it, see exactly where you went wrong." : "Oye una frase, escríbela y mira exactamente dónde fallaste."}</p>
      <p className="row">
        <a className={`rp-chip small ${pick ? "" : "on"}`} href={`/dictation${en ? "?c=es" : ""}`}>{en ? "Everyday lines" : "Frases del día a día"}</a>
        {lessons.slice(0, 12).map((l) => (
          <a key={l.id} className={`rp-chip small ${pick?.id === l.id ? "on" : ""}`} href={`/dictation${q}l=${l.id}`}>{l.label[en ? "en" : "es"]}</a>
        ))}
      </p>
      <Dictation course={course} lines={lines} />
    </section>
  );
}
