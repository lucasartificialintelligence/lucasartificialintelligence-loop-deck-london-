/** Your mix (2 Jan 2027, the twelfth set). /my-mix: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { MyMix } from "@/components/Twelfth";
import "@/styles/feat-make.css";
import "@/styles/feat-ninth.css";

export const metadata: Metadata = { title: "Your mix · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>🎛️ {en ? "Your mix" : "Tu mezcla"}</h1>
      <p className="lead">{en ? "Five minutes built from what you miss." : "Cinco minutos hechos con lo que fallas."}</p>
      <MyMix course={course} />
    </section>
  );
}
