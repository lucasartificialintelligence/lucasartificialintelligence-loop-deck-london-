/** Speaking rubric (30 Dec, the second 30). */
import type { Metadata } from "next";
import { Rubric } from "@/components/TeacherMore";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Speaking rubric · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk">
      <h1>
        📋 {en ? "Speaking rubric" : "Rúbrica de expresión oral"}
      </h1>
      <p className="lead">{en ? "A paper rubric by seat number: five things to listen for, four bands each. Nothing is saved." : "Una rúbrica en papel por número de puesto: cinco cosas que escuchar, cuatro bandas cada una. No se guarda nada."}</p>
      <Rubric course={course} />
    </section>
  );
}
