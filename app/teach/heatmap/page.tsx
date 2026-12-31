/** Class heatmap by seat number (31 Dec, the sixth set #14). The teacher's marks, on the teacher's device. */
import type { Metadata } from "next";
import { Heatmap } from "@/components/TeacherMore6";
import { courseLessons, lessonLines } from "@/lib/course-lines";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Class heatmap · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "en" ? "en" : "es";
  const lessons = courseLessons(course).slice(0, 30).map((l) => ({ id: l.id, label: l.label.en, lines: lessonLines(course, l.id) })).filter((l) => l.lines.length);
  return (
    <section className="mk" lang="en">
      <h1>🟩 Class heatmap · Mapa de la clase</h1>
      <p className="lead">See at a glance which lines the class finds hardest and which seats need a check-in, from your own marks during cold calling. No names, no recordings, nothing sent.</p>
      <p className="row">
        <a className={`rp-chip small ${course === "es" ? "on" : ""}`} href="/teach/heatmap">Spanish course</a>
        <a className={`rp-chip small ${course === "en" ? "on" : ""}`} href="/teach/heatmap?c=en">Curso de inglés</a>
      </p>
      <Heatmap lessons={lessons} />
    </section>
  );
}
