/** Accent detective (31 Dec, language packs #5): which country said it? */
import type { Metadata } from "next";
import { Detective } from "@/components/PackTools";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Accent detective · Loop Deck", robots: { index: false } };

export default async function Page({ searchParams }: { searchParams: Promise<{ ui?: string }> }) {
  const ui = (await searchParams).ui === "es" ? "es" : "en";
  return (
    <section className="mk" lang={ui}>
      <p><a href={ui === "es" ? "/spanish-world?ui=es" : "/spanish-world"}>← {ui === "es" ? "El español en el mundo" : "Spanish around the world"}</a></p>
      <h1>🕵️ {ui === "es" ? "Detective de acentos" : "Accent detective"}</h1>
      <p className="lead">{ui === "es" ? "Lee (y escucha) la frase y adivina de qué país es." : "Read (and hear) the line, then guess which country it's from."}</p>
      <Detective ui={ui} />
    </section>
  );
}
