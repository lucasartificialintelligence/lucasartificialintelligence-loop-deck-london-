/** Read signs aloud (1 Jan 2027, the ninth set). /signs: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { Signs } from "@/components/Ninth";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Read signs aloud · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>🪧 {en ? "Read signs aloud" : "Lee carteles en voz alta"}</h1>
      <p className="lead">{en ? "The signs you'll see in stations, shops and streets." : "Los carteles que verás en estaciones, tiendas y calles."}</p>
      <Signs course={course} />
    </section>
  );
}
