/** Country comparison posters (31 Dec, language packs #35): one A4 per idea, every country side by side. */
import type { Metadata } from "next";
import { PACKS, SIX_WAYS } from "@/content/countries";
import PrintNow from "@/components/PrintNow";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Spanish around the world: posters · Loop Deck", robots: { index: false } };

export default async function Page({ searchParams }: { searchParams: Promise<{ ui?: string }> }) {
  const es = (await searchParams).ui === "es";
  return (
    <section className="mk" lang={es ? "es" : "en"}>
      <div className="noprint">
        <p><a href={es ? "/spanish-world?ui=es" : "/spanish-world"}>← {es ? "El español en el mundo" : "Spanish around the world"}</a></p>
        <h1>🖼️ {es ? "Pósteres: una idea, cada país" : "Posters: one idea, every country"}</h1>
        <p className="lead">{es ? `${SIX_WAYS.length} pósteres A4, uno por página.` : `${SIX_WAYS.length} A4 posters, one per page.`}</p>
        <PrintNow label={es ? "Imprimir o guardar como PDF" : "Print or save as PDF"} />
      </div>
      {SIX_WAYS.map((r) => (
        <div key={r.en} className="pack-poster card">
          <h2>{es ? `«${r.spain}» en cada país` : `"${r.en}" around the Spanish-speaking world`}</h2>
          <ul className="poster-grid" lang="es">
            <li><span aria-hidden="true">🇪🇸</span> <b>{r.spain}</b> <span className="small">España</span></li>
            {PACKS.map((p) => (
              <li key={p.id}><span aria-hidden="true">{p.flag}</span> <b>{r.by[p.id]}</b> <span className="small">{p.nameEs}</span></li>
            ))}
          </ul>
          <p className="small">Loop Deck · {es ? "piloto; el uso varía" : "pilot; usage varies"}</p>
        </div>
      ))}
    </section>
  );
}
