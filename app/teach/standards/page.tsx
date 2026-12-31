/** Marking standards (31 Dec, the fifth set). */
import type { Metadata } from "next";
import { Standards } from "@/components/More5";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Marking standards · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk">
      <h1>
        ⚖️ {en ? "Marking standards" : "Estandarizar la corrección"}
      </h1>
      <p className="lead">{en ? "Sample answers at each band of the speaking rubric, read by the voice, so a department marks the same way." : "Respuestas de ejemplo en cada banda de la rúbrica oral, leídas por la voz, para que el departamento corrija igual."}</p>
      <Standards course={course} />
    </section>
  );
}
