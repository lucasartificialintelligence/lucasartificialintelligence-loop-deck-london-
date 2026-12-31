/** My can-do diary (30 Dec, the third 30). */
import type { Metadata } from "next";
import { Diary } from "@/components/More3";
import { DestinationCanDo } from "@/components/PackTools";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "My can-do diary · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk">
      <h1>
        📓 {en ? "My can-do diary" : "Mi diario de logros"}
      </h1>
      <p className="lead">{en ? "Once a week, tick what you can do now. Watch it grow week by week." : "Una vez a la semana, marca lo que ya sabes hacer. Mira cómo crece semana a semana."}</p>
      <Diary course={course} />
      {en && <DestinationCanDo />}
    </section>
  );
}
