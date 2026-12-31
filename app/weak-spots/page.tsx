/** My weak spots (31 Dec, the sixth set). /weak-spots: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { WeakSpots } from "@/components/More6";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "My weak spots · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>
        🎯 {en ? "My weak spots" : "Mis puntos débiles"}
      </h1>
      <p className="lead">{en ? "The sounds and lines that trip you up most, from the phone's estimates over time." : "Los sonidos y frases que más te cuestan, según las estimaciones del móvil con el tiempo."}</p>
      <WeakSpots course={course} />
    </section>
  );
}
