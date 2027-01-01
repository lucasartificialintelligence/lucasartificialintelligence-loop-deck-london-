/** Build it longer (1 Jan 2027, the ninth set). /build-longer: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { BuildLonger } from "@/components/Ninth";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Build it longer · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>🧱 {en ? "Build it longer" : "Alárgala"}</h1>
      <p className="lead">{en ? "Start small and add one piece at a time, out loud." : "Empieza con algo corto y añade una pieza cada vez, en voz alta."}</p>
      <BuildLonger course={course} />
    </section>
  );
}
