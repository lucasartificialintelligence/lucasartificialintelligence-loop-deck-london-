/** My weekly progress card (31 Dec, the fourth set). */
import type { Metadata } from "next";
import { ProgressCard } from "@/components/More4";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "My weekly progress card · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk">
      <h1>
        🖼️ {en ? "My weekly progress card" : "Mi tarjeta de progreso semanal"}
      </h1>
      <p className="lead">{en ? "A picture of your week: minutes spoken, lines said and phrases saved. No name, no photo." : "Una imagen de tu semana: minutos hablados, frases dichas y frases guardadas. Sin nombre ni foto."}</p>
      <ProgressCard course={course} />
    </section>
  );
}
