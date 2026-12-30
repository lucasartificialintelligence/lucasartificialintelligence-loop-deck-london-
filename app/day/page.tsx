/** A day in Madrid / a day in London (30 Dec, #9): eight scenes in a row, with a badge for the whole day. */
import type { Metadata } from "next";
import { SCENES } from "@/content/real-life";
import { DayJourney } from "@/components/RealLifePlay";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "A day in the city · Loop Deck" };

export default async function DayPage({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk">
      <p>
        <a href={`/real-life${course === "es" ? "?c=es" : ""}`}>{en ? "← Real life" : "← La vida real"}</a>
      </p>
      <h1>🌞 {en ? "A day in Madrid" : "Un día en Londres"}</h1>
      <p className="lead">{en ? "From breakfast at the bar to tapas at night: eight scenes, one after the other." : "Del desayuno en la cafetería al pub por la noche: ocho escenas, una detrás de otra."}</p>
      <DayJourney scenes={SCENES[course].filter((s) => s.group === "day")} course={course} />
    </section>
  );
}
