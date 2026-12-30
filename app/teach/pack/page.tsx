/** Whole-school pack (30 Dec, the second 30). */
import type { Metadata } from "next";
import { SchoolPack } from "@/components/TeacherMore";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Whole-school pack · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk-index">
      <h1>
        🏫 {en ? "Whole-school pack" : "Pack para todo el centro"}
      </h1>
      <p className="lead">{en ? "Every cut-and-make piece by topic, with page counts, to plan the printing for a department." : "Todas las piezas de Recorta y monta por tema, con páginas, para planear la impresión del departamento."}</p>
      <SchoolPack course={course} />
    </section>
  );
}
