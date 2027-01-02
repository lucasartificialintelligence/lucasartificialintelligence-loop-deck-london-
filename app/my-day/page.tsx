/** Describe your day (1 Jan 2027, the tenth set). /my-day: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { MyDay } from "@/components/Tenth";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Describe your day · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>🕒 {en ? "Describe your day" : "Describe tu día"}</h1>
      <p className="lead">{en ? "Hour by hour, out loud." : "Hora a hora, en voz alta."}</p>
      <MyDay course={course} />
    </section>
  );
}
