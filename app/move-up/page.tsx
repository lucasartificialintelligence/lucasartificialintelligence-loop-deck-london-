/** Ready for the next level? (2 Jan 2027, the thirteenth set). /move-up: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { MoveUp } from "@/components/Thirteenth";
import "@/styles/feat-make.css";
import "@/styles/feat-ninth.css";

export const metadata: Metadata = { title: "Ready for the next level? · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>⬆️ {en ? "Ready for the next level?" : "¿Listo para el siguiente nivel?"}</h1>
      <p className="lead">{en ? "A gentle suggestion from your last 100 lines." : "Una sugerencia tranquila a partir de tus últimas 100 frases."}</p>
      <MoveUp course={course} />
    </section>
  );
}
