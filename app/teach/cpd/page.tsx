/** A short CPD course for teachers (30 Dec, #24). Not accredited. */
import type { Metadata } from "next";
import { CpdTracker } from "@/components/TeacherExtras";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Speaking-first teaching: a short course · Loop Deck" };

export default async function Cpd({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk">
      <p>
        <a href={`/teach${course === "es" ? "?c=es" : ""}`}>{en ? "← For teachers" : "← Para profesores"}</a>
      </p>
      <h1>🎓 {en ? "Speaking-first teaching: a short course" : "Enseñar hablando: un curso corto"}</h1>
      <p className="lead">{en ? "Five ten-minute modules, each with something to try in class." : "Cinco módulos de diez minutos, cada uno con algo para probar en clase."}</p>
      <p className="note">{en ? "For your own professional development. Not accredited, and no certificate is claimed." : "Para tu propia formación. No está acreditado y no da ningún certificado."}</p>
      <CpdTracker course={course} />
    </section>
  );
}
