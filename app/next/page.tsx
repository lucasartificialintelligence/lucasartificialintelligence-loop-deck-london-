/** Your next best thing (31 Dec, the fourth set). */
import type { Metadata } from "next";
import { NextBest } from "@/components/More4";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Your next best thing · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk">
      <h1>
        🧭 {en ? "Your next best thing" : "Lo mejor que puedes hacer ahora"}
      </h1>
      <p className="lead">{en ? "One tap, picked from your reviews, your slips, your goal and your stage." : "Un toque, elegido según tus repasos, tus tropiezos, tu objetivo y tu etapa."}</p>
      <NextBest course={course} />
    </section>
  );
}
