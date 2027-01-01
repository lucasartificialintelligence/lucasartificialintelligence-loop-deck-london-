/** El or la? Quick-fire (1 Jan 2027, the ninth set). /quickfire: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { QuickFire } from "@/components/Ninth";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "El or la? Quick-fire · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>⚡ {en ? "El or la? Quick-fire" : "¿A o an? Ronda rápida"}</h1>
      <p className="lead">{en ? "Say the little word with it, as one sound." : "Di la palabrita con ella, como un solo sonido."}</p>
      <QuickFire course={course} />
    </section>
  );
}
