/** Phrases you asked for (1 Jan 2027, the ninth set #20): ask for a phrase, and see the packs made from requests. */
import type { Metadata } from "next";
import PhraseRequest from "@/components/PhraseRequest";
import { REQUESTED_PACKS } from "@/content/requested";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Phrases you asked for · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const en = (await searchParams).c === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>📬 {en ? "Phrases you asked for" : "Las frases que pediste"}</h1>
      <p className="lead">{en ? "Tell us a phrase you need. The most asked become packs, checked by a native speaker first." : "Dinos una frase que necesites. Las más pedidas se convierten en packs, revisados antes por un nativo."}</p>
      <PhraseRequest ui={en ? "en" : "es"} />
      <h2>{en ? "Packs made from requests" : "Packs hechos con vuestras peticiones"}</h2>
      {REQUESTED_PACKS.length ? (
        <ul className="cards">
          {REQUESTED_PACKS.map((p) => (
            <li key={p.href} className="card">
              <a href={p.href}>{en ? p.title.en : p.title.es}</a> <span className="small muted">· {en ? `asked ${p.asked} times` : `pedida ${p.asked} veces`}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="note">{en ? "None yet: the first pack appears here once enough people have asked and a native speaker has checked it." : "Todavía ninguno: el primero saldrá aquí cuando lo pida bastante gente y lo revise un nativo."}</p>
      )}
    </section>
  );
}
