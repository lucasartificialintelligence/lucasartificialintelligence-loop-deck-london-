/** Grammar of the Americas (31 Dec, language packs #19–21): vos, usted/ustedes and the simple past. */
import type { Metadata } from "next";
import { PastDrill, UstedDrill, VosTrainer } from "@/components/PackTools";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Vos, usted and the past · Loop Deck", robots: { index: false } };

export default async function Page({ searchParams }: { searchParams: Promise<{ ui?: string }> }) {
  const ui = (await searchParams).ui === "es" ? "es" : "en";
  const es = ui === "es";
  return (
    <section className="mk" lang={ui}>
      <p><a href={es ? "/spanish-world?ui=es" : "/spanish-world"}>← {es ? "El español en el mundo" : "Spanish around the world"}</a></p>
      <h1>🫵 {es ? "Vos, usted y el pasado" : "Vos, usted and the past"}</h1>
      <p className="lead">{es ? "Tres cosas que más cambian entre España y América." : "Three things that change most between Spain and the Americas."}</p>
      <h2>{es ? "Entrenador de vos" : "Vos trainer"}</h2>
      <VosTrainer ui={ui} />
      <h2>{es ? "Usted y ustedes" : "Usted and ustedes"}</h2>
      <p>{es ? "En América no se usa vosotros: siempre ustedes. Y usted se usa más que en España." : "The Americas don't use vosotros: it's always ustedes. And usted is used more than in Spain."}</p>
      <UstedDrill ui={ui} />
      <h2>{es ? "El pasado: «he comido» y «comí»" : "The past: «he comido» and «comí»"}</h2>
      <PastDrill ui={ui} />
      <p className="note">{es ? "Tendencias generales: hay variación por región y por persona." : "General patterns: they vary by region and by person."}</p>
    </section>
  );
}
