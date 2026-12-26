"use client";
/** Search everything (26 Dec, #31). Runs on the page; nothing is sent anywhere. */
import { useEffect, useMemo, useState } from "react";
import { buildIndex, iconOf, searchAll } from "@/lib/search-index";

const T = {
  en: { title: "Search", lead: "Type a phrase in Spanish or English: every lesson, story, film, podcast and conversation that has it.", ph: "e.g. me duele, por favor, I'm afraid", none: "Nothing found. Try fewer words.", n: (k: number) => `${k} found` },
  es: { title: "Buscar", lead: "Escribe una frase en inglés o en español: todas las lecciones, historias, cortos, pódcasts y conversaciones que la tienen.", ph: "p. ej. I've got, could I, me temo", none: "No hay nada. Prueba con menos palabras.", n: (k: number) => `${k} encontrados` },
};

export default function SiteSearch({ course, initial }: { course: "en" | "es"; initial: string }) {
  const ui = course === "es" ? "en" : "es";
  const t = T[ui];
  const index = useMemo(() => buildIndex(course), [course]);
  const [q, setQ] = useState(initial);
  useEffect(() => {
    try {
      const u = new URL(location.href);
      if (q) u.searchParams.set("q", q);
      else u.searchParams.delete("q");
      history.replaceState(null, "", u);
    } catch {
      /* ignore */
    }
  }, [q]);
  const hits = searchAll(index, q);
  return (
    <section className="pidx srch">
      <h1>🔎 {t.title}</h1>
      <p>{t.lead}</p>
      <div className="pidx-bar">
        <input type="search" autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.ph} aria-label={t.ph} />
        {q.trim() && (
          <span className="muted" aria-live="polite">
            {t.n(hits.length)}
          </span>
        )}
      </div>
      {q.trim().length > 1 && !hits.length && <p className="muted">{t.none}</p>}
      <ul className="srch-list">
        {hits.map((h) => (
          <li key={h.href + h.title}>
            <a href={h.href}>
              <span className="srch-icon" aria-hidden>
                {iconOf(h.kind)}
              </span>
              <span>
                <b>{h.title}</b>
                {h.snippet && <small>{h.snippet}</small>}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
