/** Tell a story from four pictures (1 Jan 2027, the tenth set). /picture-story: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { PictureStory } from "@/components/Tenth";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Tell a story from four pictures · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>🖼️ {en ? "Tell a story from four pictures" : "Cuenta una historia con cuatro dibujos"}</h1>
      <p className="lead">{en ? "Out loud, in order, then check the model." : "En voz alta, en orden, y luego mira el modelo."}</p>
      <PictureStory course={course} />
    </section>
  );
}
