/** Completion badges (31 Dec): what you've completed, as pictures to save. "Completed", never "certified". */
import type { Metadata } from "next";
import { Badges } from "@/components/Badges";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Your completion badges · Loop Deck", robots: { index: false } };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  const q = en ? "?c=es" : "";
  return (
    <section className="mk-index">
      <h1>🏅 {en ? "Your completion badges" : "Tus insignias de lo completado"}</h1>
      <p className="lead">{en ? "A badge for every stage, boss level and milestone you complete. Save any of them as a picture to share." : "Una insignia por cada etapa, nivel final e hito que completes. Guarda cualquiera como imagen para compartirla."}</p>
      <Badges course={course} />
      <p className="note">
        {en
          ? "Each badge shows something you completed in Loop Deck. It isn't a certificate or a qualification, and the levels are Loop Deck's estimates. Badges are made on this phone, with no name on them."
          : "Cada insignia muestra algo que completaste en Loop Deck. No es un certificado ni un título, y los niveles son estimaciones de Loop Deck. Las insignias se crean en este móvil, sin nombre."}
      </p>
      <p className="row">
        <a className="btn" href={`/exams${q}`}>🎓 {en ? "Get an official certificate" : "Consigue un certificado oficial"}</a>
        <a className="btn ghost" href={`/certificate${q}`}>🗒️ {en ? "Print a completed-stage record" : "Imprime un registro de etapa"}</a>
      </p>
    </section>
  );
}
