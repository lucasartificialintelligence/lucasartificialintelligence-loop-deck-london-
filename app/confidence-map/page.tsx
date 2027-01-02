/** Confidence map (2 Jan 2027, the eleventh set). /confidence-map: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { ConfidenceMap } from "@/components/Eleventh";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Confidence map · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>🗺️ {en ? "Confidence map" : "Mapa de confianza"}</h1>
      <p className="lead">{en ? "Every confidence rating, by topic, over time." : "Todas tus puntuaciones de confianza, por tema y en el tiempo."}</p>
      <ConfidenceMap course={course} />
    </section>
  );
}
