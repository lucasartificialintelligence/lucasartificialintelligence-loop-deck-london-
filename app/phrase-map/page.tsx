/** Your phrase map (2 Jan 2027, the thirteenth set). /phrase-map: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { PhraseMap } from "@/components/Thirteenth";
import "@/styles/feat-make.css";
import "@/styles/feat-ninth.css";

export const metadata: Metadata = { title: "Your phrase map · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>🗺️ {en ? "Your phrase map" : "Tu mapa de frases"}</h1>
      <p className="lead">{en ? "Places fill in as you lock in their phrases." : "Los sitios se llenan al fijar sus frases."}</p>
      <PhraseMap course={course} />
    </section>
  );
}
