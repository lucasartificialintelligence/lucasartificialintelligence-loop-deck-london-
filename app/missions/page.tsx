/** Real-world missions (1 Jan 2027, the ninth set). /missions: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { Missions } from "@/components/Ninth";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Real-world missions · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>🎯 {en ? "Real-world missions" : "Misiones en la vida real"}</h1>
      <p className="lead">{en ? "Get ready here, then do it for real and say how it went." : "Prepárate aquí, hazlo de verdad y cuenta qué tal fue."}</p>
      <Missions course={course} />
    </section>
  );
}
