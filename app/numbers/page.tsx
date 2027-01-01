/** Numbers at speed (1 Jan, the seventh set). /numbers: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { NumbersDrill } from "@/components/Drills7";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Numbers at speed · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>
        🔢 {en ? "Numbers at speed" : "Números rápidos"}
      </h1>
      <p className="lead">{en ? "Prices, times, phone numbers and dates, fast: catch them, then say them back." : "Precios, horas, teléfonos y fechas, rápido: cógelos y dilos."}</p>
      <NumbersDrill course={course} />
    </section>
  );
}
