/** Spanish around the world (31 Dec): fifteen country packs beside the Spain Spanish course, and tools across them. */
import type { Metadata } from "next";
import { PACKS } from "@/content/countries";
import { isReviewed } from "@/content/pack-tools";
import SixWays from "@/components/SixWays";
import { Converter, DestinationPicker } from "@/components/PackTools";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Spanish around the world (pilot) · Loop Deck", robots: { index: false } };

export default async function Page({ searchParams }: { searchParams: Promise<{ ui?: string }> }) {
  const ui = (await searchParams).ui === "es" ? "es" : "en";
  const es = ui === "es";
  const q = es ? "?ui=es" : "";
  return (
    <section className="mk-index" lang={ui}>
      <p className="row">
        <a className="rp-chip small" href={es ? "/spanish-world" : "/spanish-world?ui=es"} lang={es ? "en" : "es"}>
          {es ? "English screens" : "Ver en español"}
        </a>
      </p>
      <h1>🌎 {es ? "El español en el mundo" : "Spanish around the world"}</h1>
      <p className="lead">
        {es
          ? `El curso es español de España, y casi todo sirve en cualquier sitio. Estos ${PACKS.length} paquetes enseñan lo que cambia: el acento, cómo se dice «tú», las palabras de cada día y cómo suena de verdad una cafetería o un taxi.`
          : `Your course is Spain Spanish, and almost all of it works everywhere. These ${PACKS.length} packs teach what changes: the accent, how people say "you", everyday words, and how a café or a taxi actually sounds.`}
      </p>
      <DestinationPicker ui={ui} />
      <div className="mk-grid">
        {PACKS.map((p) => (
          <a key={p.id} className="mk-card card" href={`/spanish-world/${p.id}${q}`}>
            <span className="rl-icon" aria-hidden="true">
              {p.flag}
            </span>
            <strong>{es ? p.nameEs : p.name}</strong>
            <span className="muted small">{isReviewed(p.id) ? (es ? "Revisado" : "Reviewed") : "Pilot"}</span>
          </a>
        ))}
      </div>
      <h2>{es ? "Herramientas" : "Tools"}</h2>
      <div className="row">
        <a className="rp-chip" href={`/spanish-world/which${q}`}>🧭 {es ? "¿Qué español aprendo?" : "Which Spanish should I learn?"}</a>
        <a className="rp-chip" href={`/spanish-world/detective${q}`}>🕵️ {es ? "Detective de acentos" : "Accent detective"}</a>
        <a className="rp-chip" href="/medellin">🇨🇴 {es ? "Vivir en Medellín" : "Medellín Life Pack"}</a>
        <a className="rp-chip" href={`/spanish-world/grammar${q}`}>🫵 {es ? "Vos, usted y el pasado" : "Vos, usted and the past"}</a>
        <a className="rp-chip" href={`/spanish-world/posters${q}`}>🖼️ {es ? "Pósteres para imprimir" : "Posters to print"}</a>
        <a className="rp-chip" href="/teach/spanish-world">🧑‍🏫 {es ? "Para profesores" : "For teachers"}</a>
      </div>
      <h2>{es ? "De España a cada país" : "From Spain to each country"}</h2>
      <Converter ui={ui} />
      <h2>{es ? "Una idea, cada país" : "One idea, every country"}</h2>
      <SixWays />
      <p className="note">
        {es
          ? "Pilotos: escritos a partir de rasgos conocidos de cada variedad y pendientes de revisión por hablantes de cada país. El uso cambia según la región y la persona. Las voces son las de tu dispositivo: si no tiene una voz de un país, el paquete lo dice."
          : "Pilots: written from well-known features of each variety and still to be checked by speakers from each country. Usage varies by region and by person. Voices come from your device: where it has no voice from a country, the pack says so."}{" "}
        <a href="/dialects?c=es">{es ? "La sala de acentos →" : "The accent room →"}</a>
      </p>
    </section>
  );
}
