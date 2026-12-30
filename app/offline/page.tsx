/** Download a whole course for offline (30 Dec, #26). */
import type { Metadata } from "next";
import { OfflineCourse } from "@/components/ProductExtras";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Offline · Loop Deck", robots: { index: false } };

export default async function Offline({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk">
      <h1>⬇️ {en ? "Take the course offline" : "Llévate el curso sin conexión"}</h1>
      <p className="lead">{en ? "Save every lesson on this phone in one go, for the Underground, a plane or a weak signal." : "Guarda todas las lecciones en este móvil de una vez, para el metro, un avión o poca cobertura."}</p>
      <section className="card">
        <OfflineCourse course={course} />
      </section>
    </section>
  );
}
