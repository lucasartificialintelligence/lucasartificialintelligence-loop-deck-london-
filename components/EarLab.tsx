"use client";

import PathNext from "./PathNext";
import { useEffect, useRef, useState } from "react";
import { AUDITS, DIALECTS, PLACES, RADARS, order, type Bucket } from "@/lib/ear";
import type { Course } from "@/lib/advlab";
import { ding, speak } from "@/lib/audio";

type Kind = "radar" | "audit" | "dialect";

const T = {
  en: {
    of: (a: number, b: number) => `${a} of ${b}`,
    next: "Next →",
    again: "↻ Again",
    hear: "🔊",
    q: "What do they really mean?",
    reply: "A good reply",
    sayIt: "Now say it yourself, out loud.",
    right: "Spot on.",
    wrong: "Not quite.",
    sort: "Sort each statement",
    buckets: { both: "Both agree", one: "Only one side says it", none: "Nobody says" } as Record<Bucket, string>,
    check: "Check",
    score: (a: number, b: number) => `${a} of ${b} sorted right`,
    summary: "A fair summary",
    match: "Where is each one from?",
    pick: "Pick a place",
    voices: "The voice depends on your device: listen for the words as much as the accent.",
    note: "No microphone here: these train your ear and your judgement.",
  },
  es: {
    of: (a: number, b: number) => `${a} de ${b}`,
    next: "Siguiente →",
    again: "↻ Otra vez",
    hear: "🔊",
    q: "¿Qué quiere decir en realidad?",
    reply: "Una buena respuesta",
    sayIt: "Ahora dila tú, en voz alta.",
    right: "Exacto.",
    wrong: "No exactamente.",
    sort: "Clasifica cada afirmación",
    buckets: { both: "Los dos lo dicen", one: "Solo lo dice una parte", none: "Nadie lo dice" } as Record<Bucket, string>,
    check: "Comprobar",
    score: (a: number, b: number) => `${a} de ${b} bien clasificadas`,
    summary: "Un resumen justo",
    match: "¿De dónde es cada una?",
    pick: "Elige un sitio",
    voices: "La voz depende de tu dispositivo: fíjate en las palabras tanto como en el acento.",
    note: "Aquí no hay micrófono: esto entrena el oído y el criterio.",
  },
};

/** Subtext radar, Claim audit and Dialect room (18 Dec): taps, not the mic. */
export default function EarLab({ kind, course }: { kind: Kind; course: Course }) {
  const learn = course === "es" ? "es" : "en";
  const t = T[course === "es" ? "en" : "es"];
  const n = kind === "radar" ? RADARS[course].length : kind === "audit" ? AUDITS[course].length : DIALECTS[course].length;
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [sorted, setSorted] = useState<Record<number, Bucket>>({});
  const [placed, setPlaced] = useState<Record<number, string>>({});
  const [checked, setChecked] = useState(false);
  const voice = useRef<AbortController | null>(null);
  useEffect(() => () => voice.current?.abort(), []);

  const say = (s: string, flavour: "spain" | "neutral" | "rioplatense" = "spain") => {
    voice.current?.abort();
    const c = new AbortController();
    voice.current = c;
    void speak(s, { lang: learn, voice: "a", flavour, rate: 1, signal: c.signal }).catch(() => {});
  };
  const go = (k: number) => {
    voice.current?.abort();
    setI(k);
    setPick(null);
    setSorted({});
    setPlaced({});
    setChecked(false);
  };

  const r = kind === "radar" ? RADARS[course][i]! : null;
  const a = kind === "audit" ? AUDITS[course][i]! : null;
  const d = kind === "dialect" ? DIALECTS[course][i]! : null;
  const places = PLACES[course];
  const shown = d ? order(d.lines, i + 1) : [];

  // Auto-play the line when a radar card opens, so it's heard before it's read.
  useEffect(() => {
    if (r) {
      const id = setTimeout(() => say(r.line), 400);
      return () => clearTimeout(id);
    }
    return undefined;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i, kind]);

  const auditRight = a ? a.items.filter((x, k) => sorted[k] === x.bucket).length : 0;
  const dialectRight = d ? shown.filter((x, k) => placed[k] === x.place).length : 0;

  return (
    <div className="advlab earlab">
      <ol className="advlab-pick" aria-label="Items">
        {Array.from({ length: n }, (_, k) => (
          <li key={k}>
            <button className={k === i ? "on" : ""} onClick={() => go(k)}>
              {k + 1}
            </button>
          </li>
        ))}
      </ol>

      {r && (
        <section className="hs-report ear-card">
          <span className="hs-tag">{t.of(i + 1, n)}</span>
          <p className="advlab-who">{r.scene}</p>
          <div className="ear-line">
            <blockquote className="advlab-quote" lang={learn}>
              «{r.line}»
            </blockquote>
            <button className="btn ghost" onClick={() => say(r.line)}>
              {t.hear}
            </button>
            {pick !== null && <span className="ear-pill">{r.real}</span>}
          </div>
          <h3>{t.q}</h3>
          <div className="ear-options">
            {r.options.map((o, k) => (
              <button
                key={o}
                className={pick === null ? "" : k === r.answer ? "right" : k === pick ? "wrong" : "dim"}
                disabled={pick !== null}
                onClick={() => {
                  setPick(k);
                  if (k === r.answer) ding();
                }}
              >
                {o}
              </button>
            ))}
          </div>
          {pick !== null && (
            <div className="hs-model">
              <h3>
                {pick === r.answer ? t.right : t.wrong} {t.reply}
              </h3>
              <p lang={learn}>{r.reply}</p>
              <button className="btn ghost" onClick={() => say(r.reply)}>
                {t.hear}
              </button>
              <p className="hs-help">{t.sayIt}</p>
            </div>
          )}
        </section>
      )}

      {a && (
        <section className="hs-report ear-card">
          <span className="hs-tag">{t.of(i + 1, n)}</span>
          <h2>{a.title}</h2>
          <div className="ear-two">
            {[a.a, a.b].map((m) => (
              <div key={m.who} className="ear-msg">
                <small>{m.who}</small>
                <p lang={learn}>{m.text}</p>
                <button className="btn ghost" onClick={() => say(m.text)}>
                  {t.hear}
                </button>
              </div>
            ))}
          </div>
          <h3>{t.sort}</h3>
          <ul className="ear-sort">
            {a.items.map((x, k) => (
              <li key={k} className={checked ? (sorted[k] === x.bucket ? "ok" : "no") : ""}>
                <p>{x.claim}</p>
                <div className="ear-buckets">
                  {(["both", "one", "none"] as Bucket[]).map((bk) => (
                    <button key={bk} className={sorted[k] === bk ? "on" : ""} disabled={checked} onClick={() => setSorted((s) => ({ ...s, [k]: bk }))}>
                      {t.buckets[bk]}
                    </button>
                  ))}
                </div>
                {checked && sorted[k] !== x.bucket && (
                  <small>
                    → {t.buckets[x.bucket]}: {x.why}
                  </small>
                )}
              </li>
            ))}
          </ul>
          {!checked ? (
            <button
              className="btn"
              disabled={Object.keys(sorted).length < a.items.length}
              onClick={() => {
                setChecked(true);
                if (auditRight === a.items.length) ding();
              }}
            >
              {t.check}
            </button>
          ) : (
            <>
              <p className="hs-take">{t.score(auditRight, a.items.length)}</p>
              <div className="hs-model">
                <h3>{t.summary}</h3>
                <p lang={learn}>{a.summary}</p>
                <button className="btn ghost" onClick={() => say(a.summary)}>
                  {t.hear}
                </button>
                <p className="hs-help">{t.sayIt}</p>
              </div>
            </>
          )}
        </section>
      )}

      {d && (
        <section className="hs-report ear-card">
          <span className="hs-tag">{t.of(i + 1, n)}</span>
          <h2>«{d.means}»</h2>
          <h3>{t.match}</h3>
          <ul className="ear-sort">
            {shown.map((x, k) => {
              const pl = places.find((p) => p.id === x.place)!;
              return (
                <li key={k} className={checked ? (placed[k] === x.place ? "ok" : "no") : ""}>
                  <div className="ear-line">
                    <p lang={learn} className="ear-said">
                      «{x.text}»
                    </p>
                    <button className="btn ghost" onClick={() => say(x.text, pl.flavour)}>
                      {t.hear}
                    </button>
                  </div>
                  <div className="ear-buckets">
                    {places.map((p) => (
                      <button key={p.id} className={placed[k] === p.id ? "on" : ""} disabled={checked} onClick={() => setPlaced((s) => ({ ...s, [k]: p.id }))}>
                        {p.label}
                      </button>
                    ))}
                  </div>
                  {checked && placed[k] !== x.place && <small>→ {pl.label}</small>}
                </li>
              );
            })}
          </ul>
          {!checked ? (
            <button
              className="btn"
              disabled={Object.keys(placed).length < shown.length}
              onClick={() => {
                setChecked(true);
                if (dialectRight === shown.length) ding();
              }}
            >
              {t.check}
            </button>
          ) : (
            <>
              <p className="hs-take">{t.score(dialectRight, shown.length)}</p>
              <p className="hs-help">{d.note}</p>
            </>
          )}
          <p className="hs-small">{t.voices}</p>
        </section>
      )}

      <div className="hs-actions">
        <button className="btn ghost" onClick={() => go(i)}>
          {t.again}
        </button>
        <button className="btn" onClick={() => go((i + 1) % n)}>
          {t.next}
        </button>
      </div>
      {(pick !== null || checked) && <PathNext course={course} />}
      <p className="hs-small">{t.note}</p>
    </div>
  );
}
