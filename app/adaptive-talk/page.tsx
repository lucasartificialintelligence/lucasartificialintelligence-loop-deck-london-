/** The voice that keeps up (2 Jan 2027, the twelfth set). /adaptive-talk: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { AdaptiveTalk } from "@/components/Twelfth";
import "@/styles/feat-make.css";
import "@/styles/feat-ninth.css";

export const metadata: Metadata = { title: "The voice that keeps up · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>⏩ {en ? "The voice that keeps up" : "La voz que se adapta"}</h1>
      <p className="lead">{en ? "It speeds up as you do well, and slows down when you struggle." : "Acelera cuando lo haces bien y frena cuando cuesta."}</p>
      <AdaptiveTalk course={course} />
    </section>
  );
}
