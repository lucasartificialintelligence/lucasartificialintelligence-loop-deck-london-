/** Announcements (1 Jan 2027, the tenth set). /announcements: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { Announcements } from "@/components/Tenth";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Announcements · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>📣 {en ? "Announcements" : "Anuncios por megafonía"}</h1>
      <p className="lead">{en ? "Stations, airports and shops, then one question." : "Estaciones, aeropuertos y tiendas, y una pregunta."}</p>
      <Announcements course={course} />
    </section>
  );
}
