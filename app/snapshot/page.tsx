/** Monthly speaking snapshot (1 Jan 2027, the tenth set). /snapshot: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { Snapshot } from "@/components/Tenth";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Monthly speaking snapshot · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>📸 {en ? "Monthly speaking snapshot" : "Resumen del mes"}</h1>
      <p className="lead">{en ? "This month against last month." : "Este mes frente al mes pasado."}</p>
      <Snapshot course={course} />
    </section>
  );
}
