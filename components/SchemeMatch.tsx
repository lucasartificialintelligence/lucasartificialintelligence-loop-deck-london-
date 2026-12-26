"use client";
/**
 * Match a teacher's scheme of work (26 Dec, #38). The teacher types their own topics, one per line, in their own words;
 * each topic shows the activities that fit. Uses the same search as /search, on the page. Kept on this device only.
 */
import { useEffect, useMemo, useState } from "react";
import { buildIndex, iconOf, searchAll } from "@/lib/search-index";

const KEY = "loopdeck.teach.scheme";
export default function SchemeMatch({ course }: { course: "en" | "es" }) {
  const ui = course === "es" ? "en" : "es";
  const en = ui === "en";
  const index = useMemo(() => buildIndex(course), [course]);
  const [text, setText] = useState("");
  useEffect(() => {
    try {
      setText(localStorage.getItem(`${KEY}.${course}`) ?? (en ? "food and ordering\ndirections\nhealth\nholidays\nwork" : "comida y restaurantes\nindicaciones\nsalud\nvacaciones\ntrabajo"));
    } catch {
      /* none */
    }
  }, [course, en]);
  const save = (v: string) => {
    setText(v);
    try {
      localStorage.setItem(`${KEY}.${course}`, v);
    } catch {
      /* private mode */
    }
  };
  // A topic is matched on any of its words in either language, so "food and ordering" finds cafés and menus.
  const topics = text.split("\n").map((s) => s.trim()).filter(Boolean).slice(0, 30);
  const match = (t: string) => {
    const words = t.split(/[\s,/]+/).filter((w) => w.length > 3 && !/^(and|the|with|para|como|with|your)$/i.test(w));
    const seen = new Map<string, ReturnType<typeof searchAll>[number]>();
    for (const w of words.length ? words : [t]) for (const h of searchAll(index, w, 12)) if (!seen.has(h.href)) seen.set(h.href, h);
    return [...seen.values()].slice(0, 10);
  };
  return (
    <section className="scheme">
      <h1>📋 {en ? "Match your scheme of work" : "Cruza tu programa"}</h1>
      <p>{en ? "Type your topics, one per line, in your own words. Each one shows the activities that fit. Kept on this device only." : "Escribe tus temas, uno por línea, con tus palabras. Cada uno muestra las actividades que encajan. Solo se guarda en este dispositivo."}</p>
      <div className="scheme-cols">
        <label className="lplan-words">
          <b>{en ? "Your topics" : "Tus temas"}</b>
          <textarea rows={12} value={text} onChange={(e) => save(e.target.value)} />
        </label>
        <div>
          {topics.map((t) => {
            const hits = match(t);
            return (
              <section key={t} className="scheme-topic">
                <h2>
                  {t} <small className="muted">· {hits.length}</small>
                </h2>
                {hits.length ? (
                  <ul>
                    {hits.map((h) => (
                      <li key={h.href}>
                        <a href={h.href}>
                          {iconOf(h.kind)} {h.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="muted">{en ? "Nothing yet: try another word for it, in either language." : "Nada aún: prueba con otra palabra, en cualquiera de los dos idiomas."}</p>
                )}
              </section>
            );
          })}
        </div>
      </div>
    </section>
  );
}
