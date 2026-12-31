import type { Metadata } from "next";
import { Certificates } from "@/components/LearnerExtras";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Your completed stages · Loop Deck", robots: { index: false } };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk">
      <h1 className="no-print">🏅 {en ? "Your completed stages" : "Tus etapas completadas"}</h1>
      <p className="lead no-print">{en ? "A printable record for every stage you've completed. Print it or save it as a PDF." : "Un registro para imprimir por cada etapa que hayas completado. Imprímelo o guárdalo en PDF."}</p>
      <p className="row no-print">
        <a className="btn ghost small" href={`/badges${course === "es" ? "?c=es" : ""}`}>🏅 {en ? "All your completion badges" : "Todas tus insignias"}</a>
        <a className="btn ghost small" href={`/exams${course === "es" ? "?c=es" : ""}`}>🎓 {en ? "Get an official certificate" : "Consigue un certificado oficial"}</a>
      </p>
      <section className="card">
        <Certificates course={course} />
      </section>
    </section>
  );
}
