/** Thanks to the people who check and voice Loop Deck (31 Dec, #26). */
import type { Metadata } from "next";
import { CREDITS } from "@/content/credits";
import { PACKS, inName } from "@/content/countries";
import { PACK_REVIEWED } from "@/content/pack-tools";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Credits · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const en = (await searchParams).c === "es";
  return (
    <section className="mk">
      <h1>🙏 {en ? "Credits" : "Créditos"}</h1>
      <p className="lead">{en ? "The native speakers who check Loop Deck's lines and the voices who record them, named here with their permission." : "Los hablantes nativos que revisan las frases de Loop Deck y las voces que las graban, nombrados aquí con su permiso."}</p>
      {CREDITS.length ? (
        <ul>
          {CREDITS.map((c) => (
            <li key={c.name}>
              <b>{c.name}</b> · {c.role} · {c.course === "es" ? "Spain Spanish" : "English"}
            </li>
          ))}
        </ul>
      ) : (
        <p className="card">{en ? "No one yet: the first native review round is still to come." : "Aún nadie: la primera ronda de revisión nativa está por llegar."}</p>
      )}
      <h2>{en ? "Country packs" : "Paquetes de países"}</h2>
      <ul>
        {PACKS.map((p) => (
          <li key={p.id}>
            {p.flag} {inName(p)}: {PACK_REVIEWED[p.id] ? `${en ? "checked by" : "revisado por"} ${PACK_REVIEWED[p.id]!.by}` : en ? "pilot, waiting for a reviewer from there" : "piloto, a la espera de revisión"}
          </li>
        ))}
      </ul>
      <p>
        <a href={`/studio/review-kit${en ? "?c=es" : ""}`}>{en ? "Are you a native speaker? The review kit →" : "¿Eres nativo? El kit de revisión →"}</a>
      </p>
    </section>
  );
}
