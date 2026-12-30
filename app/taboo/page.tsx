/** Say it without the word (30 Dec, the second 30). */
import type { Metadata } from "next";
import { Taboo } from "@/components/More2";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Say it without the word · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk">
      <h1>
        🚫 {en ? "Say it without the word" : "Dilo sin la palabra"}
      </h1>
      <p className="lead">{en ? "A group game: describe the word without the banned words. Great for the board or a table of four." : "Un juego de grupo: describe la palabra sin decir las prohibidas. Ideal para la pizarra o una mesa de cuatro."}</p>
      <Taboo course={course} />
    </section>
  );
}
