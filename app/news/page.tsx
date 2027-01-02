/** Radio-style news (2 Jan 2027, the eleventh set). /news: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { ListenQuiz } from "@/components/Tenth";
import { NEWS } from "@/content/eleventh";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Radio-style news · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>📻 {en ? "Radio-style news" : "Noticias como en la radio"}</h1>
      <p className="lead">{en ? "Short, invented bulletins at real speed, then one question." : "Noticias cortas inventadas a velocidad real, y una pregunta."}</p>
      <ListenQuiz course={course} items={NEWS[course]} />
    </section>
  );
}
