/** Family profiles (30 Dec, the second 30). */
import type { Metadata } from "next";
import { FamilyProfiles } from "@/components/More2Home";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Family profiles · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk">
      <h1>
        👪 {en ? "Family profiles" : "Perfiles de la familia"}
      </h1>
      <p className="lead">{en ? "Share one phone: up to four people, each with their own progress, chosen by picture." : "Compartid un móvil: hasta cuatro personas, cada una con su progreso, elegidas por dibujo."}</p>
      <FamilyProfiles course={course} />
    </section>
  );
}
