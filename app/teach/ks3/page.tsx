/** Years 7–9: a three-year plan (31 Dec, the fourth set). */
import type { Metadata } from "next";
import { Ks3 } from "@/components/TeacherMore4";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Years 7–9: a three-year plan · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk-index">
      <h1>
        🗓️ {en ? "Years 7–9: a three-year plan" : "Años 7–9: un plan de tres años"}
      </h1>
      <p className="lead">{en ? "Eighteen half-terms of Spanish, each with its focus, the pieces to print and the scenes to play." : "Dieciocho medios trimestres de español, cada uno con su foco, las piezas para imprimir y las escenas."}</p>
      <Ks3 />
    </section>
  );
}
