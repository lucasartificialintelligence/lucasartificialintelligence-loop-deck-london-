/** Names and places (1 Jan 2027, the ninth set). /names-places: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { NamesPlaces } from "@/components/Ninth";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Names and places · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>📍 {en ? "Names and places" : "Nombres y lugares"}</h1>
      <p className="lead">{en ? "Spanish cities and names that trip people up." : "Estaciones de metro y nombres que no se dicen como se escriben."}</p>
      <NamesPlaces course={course} />
    </section>
  );
}
