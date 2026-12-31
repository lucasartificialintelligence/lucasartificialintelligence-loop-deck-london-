/** Language week kit (31 Dec, the fourth set). */
import type { Metadata } from "next";
import { LanguageWeek } from "@/components/TeacherMore4";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Language week kit · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk-index">
      <h1>
        🎉 {en ? "Language week kit" : "Kit para la semana de los idiomas"}
      </h1>
      <p className="lead">{en ? "Five days: assemblies, a staff phrase of the day, class challenges and posters to print." : "Cinco días: asambleas, la frase del día para el personal, retos por clase y carteles para imprimir."}</p>
      <LanguageWeek />
    </section>
  );
}
