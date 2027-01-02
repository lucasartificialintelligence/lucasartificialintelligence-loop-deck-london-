/** Follow the directions (2 Jan 2027, the twelfth set). /directions: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { Directions } from "@/components/Twelfth";
import "@/styles/feat-make.css";
import "@/styles/feat-ninth.css";

export const metadata: Metadata = { title: "Follow the directions · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>🗺️ {en ? "Follow the directions" : "Sigue las indicaciones"}</h1>
      <p className="lead">{en ? "Hear the route, then say where you end up." : "Oye el camino y di a dónde llegas."}</p>
      <Directions course={course} />
    </section>
  );
}
