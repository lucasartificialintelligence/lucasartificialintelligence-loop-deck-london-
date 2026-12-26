"use client";
/** The pattern index (26 Dec, #7): search every pattern on the course, hear it, and jump to where it's taught. */
import { useMemo, useRef, useState } from "react";
import { patternsFor, search } from "@/content/patterns";
import { speak } from "@/lib/audio";

const T = {
  en: { title: "Every pattern, in one place", lead: "Search any word in Spanish or English. Tap 🔊 to hear it, or go to where it's taught.", ph: "Search: estar, tengo, ask for…", hear: "Hear it", learn: "Learn it", story: "Story", found: (n: number) => `${n} found`, none: "Nothing matches. Try fewer words, or the English meaning.", all: "All", cls: "Classroom", film: "Films" },
  es: { title: "Todas las frases modelo, en un sitio", lead: "Busca cualquier palabra en inglés o en español. Toca 🔊 para oírla o ve a donde se enseña.", ph: "Busca: since, make, tener…", hear: "Oír", learn: "Aprenderla", story: "Historia", found: (n: number) => `${n} encontradas`, none: "No hay nada. Prueba con menos palabras o con el significado en español.", all: "Todo", cls: "La clase", film: "Cortos" },
};

export default function PatternIndex({ course }: { course: "en" | "es" }) {
  const ui = course === "es" ? "en" : "es";
  const t = T[ui];
  const all = useMemo(() => patternsFor(course), [course]);
  const [q, setQ] = useState("");
  const [kind, setKind] = useState<"all" | "class" | "film">("all");
  const ctl = useRef<AbortController | null>(null);
  const hits = search(all, q).filter((p) => kind === "all" || p.kind === kind);
  const hear = (text: string) => {
    ctl.current?.abort();
    const a = new AbortController();
    ctl.current = a;
    void speak(text, { lang: course, voice: "a", sex: "f", flavour: course === "es" ? "spain" : "neutral", rate: 0.9, signal: a.signal }).catch(() => {});
  };
  return (
    <section className="pidx">
      <h1>🔎 {t.title}</h1>
      <p>{t.lead}</p>
      <div className="pidx-bar">
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.ph} aria-label={t.ph} />
        <span role="group" className="pidx-kinds">
          {(["all", "class", "film"] as const).map((k) => (
            <button key={k} type="button" aria-pressed={kind === k} onClick={() => setKind(k)}>
              {k === "all" ? t.all : k === "class" ? t.cls : t.film}
            </button>
          ))}
        </span>
        <span className="muted" aria-live="polite">
          {t.found(hits.length)}
        </span>
      </div>
      {hits.length === 0 ? (
        <p className="muted">{t.none}</p>
      ) : (
        <ul className="pidx-list">
          {hits.slice(0, 300).map((p, i) => (
            <li key={`${p.href}-${i}`}>
              <button type="button" className="pidx-hear" onClick={() => hear(p.text)} aria-label={`${t.hear}: ${p.text}`}>
                🔊
              </button>
              <span className="pidx-text">
                <b lang={course}>{p.text}</b>
                <span className="muted">{p.meaning}</span>
              </span>
              <span className="pidx-from">
                <a href={p.href}>
                  {p.kind === "film" ? "🎬" : "🏫"} {p.from}
                </a>
                {p.also && (
                  <a href={p.also.href} className="muted">
                    🎧 {t.story}
                  </a>
                )}
                <small className="muted">{p.level}</small>
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
