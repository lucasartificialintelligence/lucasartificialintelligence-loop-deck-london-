/** Cover-teacher mode (31 Dec, #20): a whole lesson from one screen. */
import type { Metadata } from "next";
import { TOPICS } from "@/content/printables";
import { CoverRun } from "@/components/TeacherMore4";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Cover lesson: run it from one screen · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string; t?: string }> }) {
  const sp = await searchParams;
  const course = sp.c === "es" ? "es" : "en";
  const en = course === "es";
  const topic = TOPICS.some((x) => x.id === sp.t && x.id !== "classroom") ? sp.t! : "cafe";
  const q = (t: string) => `/teach/cover/run?${course === "es" ? "c=es&" : ""}t=${t}`;
  return (
    <section className="mk">
      <h1>🧑‍🏫 {en ? "Cover lesson, from one screen" : "Clase de sustitución, en una pantalla"}</h1>
      <p className="row noprint">
        {TOPICS.filter((t) => t.id !== "classroom").map((t) => (
          <a key={t.id} className={`rp-chip small ${t.id === topic ? "on" : ""}`} href={q(t.id)}>
            {t.icon} {t.title[en ? "en" : "es"]}
          </a>
        ))}
      </p>
      <CoverRun key={topic} course={course} topic={topic} />
    </section>
  );
}
