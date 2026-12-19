"use client";
/** The Karaoke Room's song list (19 Dec), filtered by kind: pop, folk-style, pronunciation raps. All songs are originals. */
import { useState } from "react";
import type { Genre } from "@/content/karaoke";

const KIND: Record<"en" | "es", Record<"all" | Genre, string>> = {
  en: { all: "All", pop: "🎤 Pop", folk: "🪕 Folk-style", rap: "🥁 Sound raps" },
  es: { all: "Todas", pop: "🎤 Pop", folk: "🪕 Estilo folk", rap: "🥁 Raps de sonidos" },
};

export default function KaraokeHub({ songs, c, school }: { songs: { id: string; title: string; genre: Genre; level: string; blurb: string }[]; c: "en" | "es"; school: boolean }) {
  const ui = c === "es" ? "en" : "es";
  const [kind, setKind] = useState<"all" | Genre>("all");
  const shown = songs.filter((x) => kind === "all" || x.genre === kind);
  return (
    <>
      <div className="dg-chips cls-tabs" role="tablist">
        {(Object.keys(KIND[ui]) as ("all" | Genre)[]).map((k) => (
          <button key={k} role="tab" aria-selected={kind === k} className={kind === k ? "on" : ""} onClick={() => setKind(k)}>
            {KIND[ui][k]}
          </button>
        ))}
      </div>
      <div className="cine-list">
        {shown.map((x) => (
          <a key={x.id} className="cine-card card" href={`/karaoke/${x.id}${school ? "?school=1" : ""}`}>
            <span className="cine-poster" aria-hidden>
              {x.genre === "pop" ? "🎤" : x.genre === "folk" ? "🪕" : "🥁"}
            </span>
            <b lang={c}>{x.title}</b>
            <small>{x.level}</small>
            <span className="note">{x.blurb}</span>
            <span className="btn">{ui === "en" ? "▶ Sing" : "▶ Cantar"}</span>
          </a>
        ))}
      </div>
    </>
  );
}
