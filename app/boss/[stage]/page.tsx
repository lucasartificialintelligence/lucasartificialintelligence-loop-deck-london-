/** One boss level. */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { COURSE_MAP } from "@/content/course-map";
import { Boss } from "@/components/More2";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Boss level · Loop Deck" };

export default async function Page({ params, searchParams }: { params: Promise<{ stage: string }>; searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const { stage } = await params;
  const st = COURSE_MAP[course].find((s) => s.id === stage);
  if (!st) notFound();
  const en = course === "es";
  return (
    <section className="mk">
      <p>
        <a href={`/boss${course === "es" ? "?c=es" : ""}`}>← {en ? "All boss levels" : "Todos los niveles finales"}</a>
      </p>
      <h1>
        ⚔️ {st.cefr} · {st.title[en ? "en" : "es"]}
      </h1>
      <section className="card">
        <Boss course={course} stage={stage} />
      </section>
      <p className="note">{en ? "The 🎙️ button listens only when you tap it; Loop Deck keeps no recordings of your voice." : "El botón 🎙️ solo escucha cuando lo pulsas; Loop Deck no guarda grabaciones de tu voz."}</p>
    </section>
  );
}
