/** Compass and map (2 Jan 2027, the twelfth set). /subjects/compass: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { CompassMap } from "@/components/Twelfth";
import "@/styles/feat-make.css";
import "@/styles/feat-ninth.css";

export const metadata: Metadata = { title: "Compass and map · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>🧭 {en ? "Compass and map" : "Brújula y mapa"}</h1>
      <p className="lead">{en ? "North, south, east and west, out loud." : "Norte, sur, este y oeste, en voz alta."}</p>
      <CompassMap course={course} />
    </section>
  );
}
