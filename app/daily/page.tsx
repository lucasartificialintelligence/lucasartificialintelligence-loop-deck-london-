/** Five minutes' listening (31 Dec, the sixth set). /daily: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { DailyListen } from "@/components/More6";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Five minutes' listening · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>
        🎧 {en ? "Five minutes' listening" : "Cinco minutos de escucha"}
      </h1>
      <p className="lead">{en ? "A new short episode every day with the same two people." : "Un episodio corto nuevo cada día con las mismas dos personas."}</p>
      <DailyListen course={course} />
    </section>
  );
}
