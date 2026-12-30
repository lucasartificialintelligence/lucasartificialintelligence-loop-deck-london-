/** Mock speaking test (30 Dec, the third 30). */
import type { Metadata } from "next";
import { MockTest } from "@/components/TeacherMore3";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Mock speaking test · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk">
      <p className="noprint">
        <a href={`/teach${course === "es" ? "?c=es" : ""}`}>{en ? "← For teachers" : "← Para profesores"}</a>
      </p>
      <h1>
        ⏱️ {en ? "Mock speaking test" : "Simulacro de examen oral"}
      </h1>
      <p className="lead noprint">{en ? "Type your own prompts (or your exam board's wording), set the prep and speaking time, and call seats by number. Nothing is saved." : "Escribe tus preguntas (o las de tu tribunal), fija el tiempo de preparación y de habla y llama a los puestos por número. No se guarda nada."}</p>
      <MockTest course={course} />
    </section>
  );
}
