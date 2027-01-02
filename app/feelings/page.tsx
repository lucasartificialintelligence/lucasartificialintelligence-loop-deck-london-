/** Listen for feelings (2 Jan 2027, the eleventh set). /feelings: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { ListenQuiz } from "@/components/Tenth";
import { FEELINGS } from "@/content/eleventh";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Listen for feelings · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>🎭 {en ? "Listen for feelings" : "Escucha cómo se sienten"}</h1>
      <p className="lead">{en ? "Happy, annoyed or joking? Hear it in the voice." : "¿Contento, molesto o de broma? Nótalo en la voz."}</p>
      <ListenQuiz course={course} items={FEELINGS[course]} />
    </section>
  );
}
