/** A page for your tutor (1 Jan 2027, the ninth set). /tutor-handover: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { TutorHandover } from "@/components/Ninth";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "A page for your tutor · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>📄 {en ? "A page for your tutor" : "Una hoja para tu profesor"}</h1>
      <p className="lead">{en ? "Where you are, in one printable page." : "Dónde estás, en una hoja para imprimir."}</p>
      <TutorHandover course={course} />
    </section>
  );
}
