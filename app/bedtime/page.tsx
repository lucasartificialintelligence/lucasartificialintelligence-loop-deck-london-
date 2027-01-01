/** Bedtime recap (1 Jan 2027, the ninth set). /bedtime: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { Bedtime } from "@/components/Ninth";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Bedtime recap · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>🌙 {en ? "Bedtime recap" : "Repaso de la noche"}</h1>
      <p className="lead">{en ? "Today's misses, said slowly twice. Just listen." : "Lo que hoy has fallado, despacio y dos veces. Solo escucha."}</p>
      <Bedtime course={course} />
    </section>
  );
}
