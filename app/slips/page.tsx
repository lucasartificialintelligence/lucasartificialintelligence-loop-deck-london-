/** Your slip map (30 Dec, the second 30). */
import type { Metadata } from "next";
import { SlipMap } from "@/components/More2";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Your slip map · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk">
      <h1>
        🌡️ {en ? "Your slip map" : "Tu mapa de tropiezos"}
      </h1>
      <p className="lead">{en ? "Which habits trip you up most, from the answers kept on this phone. Red means work on it; green means you've got it." : "Qué hábitos te hacen tropezar más, según las respuestas guardadas en este móvil. Rojo: a trabajar; verde: dominado."}</p>
      <SlipMap course={course} />
    </section>
  );
}
