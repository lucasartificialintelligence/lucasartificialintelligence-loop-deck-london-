/** The class wall: what the class can now say, ticked together (28 Dec). */
import type { Metadata } from "next";
import ClassWall from "@/components/ClassWall";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Class wall · Loop Deck", robots: { index: false } };

export default async function WallPage({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk wall-page">
      <p className="no-print">
        <a href={`/make${course === "es" ? "?c=es" : ""}`}>{en ? "← Cut and make" : "← Recorta y monta"}</a>
      </p>
      <h1>🧱 {en ? "Class wall: what we can say now" : "Mural de la clase: lo que ya sabemos decir"}</h1>
      <p className="note no-print">{en ? "For the whole class, not for anyone in particular: nothing here is about a pupil. Kept on this device." : "Para toda la clase, no para nadie en concreto: aquí no hay nada sobre ningún alumno. Se guarda en este dispositivo."}</p>
      <ClassWall course={course} />
    </section>
  );
}
