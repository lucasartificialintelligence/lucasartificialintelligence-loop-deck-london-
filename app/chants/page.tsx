/** Chants to a beat (30 Dec, the second 30). */
import type { Metadata } from "next";
import { Chants } from "@/components/More2";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Chants to a beat · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk">
      <h1>
        🥁 {en ? "Chants to a beat" : "Ritmos para repetir"}
      </h1>
      <p className="lead">{en ? "Original call-and-response chants with a beat: she says a line, everyone says it back. Slow it down or speed it up." : "Ritmos originales de pregunta y respuesta: ella dice una frase y todos la repiten. Más lento o más rápido, como quieras."}</p>
      <Chants course={course} />
    </section>
  );
}
