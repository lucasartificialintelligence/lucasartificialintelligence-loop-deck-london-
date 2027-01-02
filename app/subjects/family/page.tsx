/** This week's topic, for home (2 Jan 2027, the thirteenth set). /subjects/family: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { FamilyTopic } from "@/components/Thirteenth";
import "@/styles/feat-make.css";
import "@/styles/feat-ninth.css";

export const metadata: Metadata = { title: "This week's topic, for home · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>🏡 {en ? "This week's topic, for home" : "El tema de la semana, para casa"}</h1>
      <p className="lead">{en ? "A page for your family with the words in both languages." : "Una hoja para tu familia con las palabras en los dos idiomas."}</p>
      <FamilyTopic course={course} />
    </section>
  );
}
