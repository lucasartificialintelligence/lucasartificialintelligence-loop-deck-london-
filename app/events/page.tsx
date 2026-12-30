import type { Metadata } from "next";
import { SeasonEvent } from "@/components/LearnerExtras";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Seasonal challenges · Loop Deck", robots: { index: false } };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk">
      <h1 className="no-print">🎉 {en ? "Seasonal challenges" : "Retos de temporada"}</h1>
      <p className="lead no-print">{en ? "A 60-second challenge with the season's phrases. A new best every year." : "Un reto de 60 segundos con las frases de la temporada. Un récord nuevo cada año."}</p>
      <section className="card">
        <SeasonEvent course={course} />
      </section>
    </section>
  );
}
