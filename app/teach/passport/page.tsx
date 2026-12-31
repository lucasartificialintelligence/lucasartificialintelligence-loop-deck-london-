/** Year 6 → 7 language passport (31 Dec, the fifth set). */
import type { Metadata } from "next";
import { Passport } from "@/components/More5";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Year 6 → 7 language passport · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk">
      <h1>
        🛂 {en ? "Year 6 → 7 language passport" : "Pasaporte de idiomas de sexto a primero"}
      </h1>
      <p className="lead">{en ? "A one-page passport pupils fill in at the end of primary and bring to secondary. On paper; nothing stored." : "Un pasaporte de una página que los alumnos rellenan al final de primaria y llevan a secundaria. En papel; no se guarda nada."}</p>
      <Passport course={course} />
    </section>
  );
}
