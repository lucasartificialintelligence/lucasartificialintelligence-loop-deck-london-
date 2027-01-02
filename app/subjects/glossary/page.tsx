/** Subject glossary (2 Jan 2027, the twelfth set). /subjects/glossary: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { Glossary } from "@/components/Twelfth";
import "@/styles/feat-make.css";
import "@/styles/feat-ninth.css";

export const metadata: Metadata = { title: "Subject glossary · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>🔎 {en ? "Subject glossary" : "Glosario de asignaturas"}</h1>
      <p className="lead">{en ? "Every subject word, in both languages." : "Todas las palabras de las asignaturas, en los dos idiomas."}</p>
      <Glossary course={course} />
    </section>
  );
}
