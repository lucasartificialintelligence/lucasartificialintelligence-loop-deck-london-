/** Congratulations and condolences (2 Jan 2027, the thirteenth set). /life-events: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { LineSets } from "@/components/Tenth";
import { LIFE_EVENTS } from "@/content/thirteenth";
import "@/styles/feat-make.css";
import "@/styles/feat-ninth.css";

export const metadata: Metadata = { title: "Congratulations and condolences · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>💐 {en ? "Congratulations and condolences" : "Felicitaciones y pésames"}</h1>
      <p className="lead">{en ? "The right words for good news, sad news and get well soon." : "Las palabras justas para buenas y malas noticias."}</p>
      <LineSets course={course} sets={LIFE_EVENTS[course]} />
    </section>
  );
}
