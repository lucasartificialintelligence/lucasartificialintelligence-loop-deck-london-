/** Head of department pack (31 Dec, the fourth set). */
import type { Metadata } from "next";
import { HodPack } from "@/components/TeacherMore4";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Head of department pack · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk-index">
      <h1>
        🧑‍💼 {en ? "Head of department pack" : "Pack para jefatura de departamento"}
      </h1>
      <p className="lead">{en ? "What to look for in a speaking lesson, a coaching conversation and a half-termly department review." : "Qué observar en una clase de expresión oral, una conversación de mejora y una revisión del departamento."}</p>
      <HodPack />
    </section>
  );
}
