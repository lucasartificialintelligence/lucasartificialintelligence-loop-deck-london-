/** Weather and plans (2 Jan 2027, the thirteenth set). /weather-plans: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { LineSets } from "@/components/Tenth";
import { WEATHER_PLANS } from "@/content/thirteenth";
import "@/styles/feat-make.css";
import "@/styles/feat-ninth.css";

export const metadata: Metadata = { title: "Weather and plans · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>🌦️ {en ? "Weather and plans" : "El tiempo y los planes"}</h1>
      <p className="lead">{en ? "«If it rains tomorrow, we'll…»" : "«Si mañana llueve, …»"}</p>
      <LineSets course={course} sets={WEATHER_PLANS[course]} />
    </section>
  );
}
