import type { Metadata } from "next";
import { films } from "@/content/films";
import { POSTER } from "@/components/FilmStage";

export const metadata: Metadata = { title: "Cine · Loop Deck" };

const T = {
  en: { h: "🎬 Short films in Spanish", p: "Short animated scenes you watch and understand: subtitles that follow along, the English a tap away, and a pause now and then to guess what comes next. Then talk about it yourself for a minute.", watch: "▶ Watch" },
  es: { h: "🎬 Cortos en inglés", p: "Escenas animadas cortas para ver y entender: subtítulos que siguen el diálogo, el español a un toque y alguna pausa para adivinar qué viene. Luego habla tú un minuto.", watch: "▶ Ver" },
};

/** /cine: English course; ?c=es: Spanish course. */
export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const c = (await searchParams).c === "es" ? "es" : "en";
  const t = T[c === "es" ? "en" : "es"];
  return (
    <div className="cine">
      <h1>{t.h}</h1>
      <p className="note">{t.p}</p>
      <div className="cine-list">
        {films(c).map((f) => (
          <a key={f.id} className="cine-card card" href={`/cine/${f.id}`}>
            <span className="cine-poster" aria-hidden>
              {POSTER[f.set]}
            </span>
            <b lang={f.lang}>{f.title}</b>
            <small>
              {f.level} · {f.beats.length} {c === "es" ? "lines" : "frases"}
            </small>
            <span className="note">{f.summary}</span>
            <span className="btn">{t.watch}</span>
          </a>
        ))}
      </div>
    </div>
  );
}
