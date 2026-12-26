"use client";
import { recLang } from "@/lib/say-check";
import "@/styles/feat-ear.css";

import { addCards } from "@/lib/review";
import { whyNot } from "@/lib/why-not";
import PathNext from "./PathNext";
import { useEffect, useRef, useState } from "react";
import { AUDITS, DIALECTS, PLACES, RADARS, order, type Bucket } from "@/lib/ear";
import type { Course } from "@/lib/advlab";
import { ding, speak } from "@/lib/audio";
import { canRecognise, listen, micReason, primeMic, releaseMic } from "@/lib/listen";
import { modelHits } from "@/lib/talk";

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
    // 21 Dec: the reply out loud, how to tell, another way to answer
    radarNote: "Loop Deck keeps no recordings of your voice. The words heard are the phone's estimate.",
    howTell: "How to tell",
    alt: "Or another way",
    sayBtn: (x: string) => `🎤 Say it: ${x}`,
    sayNow: "Your turn: say it now…",
    good: "Lovely: every word came through.",
    some: "Nearly: the lit words came through. Hear it again and have another go.",
    none: "Nothing came through that time. Try once more, a little closer.",
    noRec: "This browser can't hear you here: say it out loud anyway, then compare.",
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
    radarNote: "Loop Deck no guarda grabaciones de tu voz. Las palabras oídas son una estimación del móvil.",
    howTell: "Cómo darte cuenta",
    alt: "O de otra forma",
    sayBtn: (x: string) => `🎤 Dilo: ${x}`,
    sayNow: "Te toca: dilo ahora…",
    good: "¡Muy bien! Se oyeron todas las palabras.",
    some: "Casi: las palabras iluminadas se oyeron. Escúchala otra vez y repite.",
    none: "Esta vez no se oyó nada. Prueba otra vez, un poco más cerca.",
    noRec: "Aquí el navegador no te oye: dilo en voz alta igualmente y compara.",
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
  const [said, setSaid] = useState<{ t: string; heard: string; busy: boolean } | null>(null);
  const [micErr, setMicErr] = useState("");
  const ear = useRef<AbortController | null>(null);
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
    ear.current?.abort();
    setSaid(null);
    setMicErr("");
  };

  /** Say the reply: the phone shows which of its words came through. Nothing kept. */
  const sayBack = async (text: string) => {
    voice.current?.abort();
    ear.current?.abort();
    const ac = new AbortController();
    ear.current = ac;
    setMicErr("");
    setSaid({ t: text, heard: "", busy: true });
    void primeMic();
    try {
      const h = await listen({ ms: 7000, signal: ac.signal, lang: recLang(learn), expect: text.split(/\s+/).length, onWords: (w) => setSaid({ t: text, heard: w, busy: true }) });
      if (ac.signal.aborted) return;
      if (h.error && ["not-allowed", "service-not-allowed", "audio-capture", "network"].includes(h.error)) setMicErr(micReason(h.error, course === "es" ? "en" : "es"));
      setSaid({ t: text, heard: (h.text || "").trim(), busy: false });
    } catch {
      if (!ac.signal.aborted) setMicErr(micReason("not-allowed", course === "es" ? "en" : "es"));
      setSaid((x) => (x ? { ...x, busy: false } : x));
    } finally {
      releaseMic();
    }
  };
  useEffect(() => () => ear.current?.abort(), []);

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
            {pick !== null && <span className="ear-pill">{pick !== r.answer ? `${whyNot(r.options[pick]!, learn === "es" ? "en" : "es")} ` : ""}{r.real}</span>}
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
                  // 26 Dec (#5): the good reply goes to the review queue, to say again later.
                  addCards([{ course: learn, prompt: r.line, model: r.reply, from: learn === "es" ? "Subtext radar" : "El radar del subtexto", href: `/radar${learn === "es" ? "?c=es" : ""}`, src: "radar" }], { again: k !== r.answer });
                }}
              >
                {o}
              </button>
            ))}
          </div>
          {pick !== null && (
            <div className="ear-after">
              <div className="ear-tell">
                <h3>🔎 {t.howTell}</h3>
                <p>{r.note}</p>
              </div>
              <div className="hs-model">
                <h3>
                  {pick === r.answer ? t.right : t.wrong} {t.reply}
                </h3>
                {[r.reply, r.alt].map((x, k) => (
                  <div key={k} className="ear-reply">
                    {k === 1 && <small className="note">{t.alt}</small>}
                    <p lang={learn}>
                      {said?.t === x && said.heard
                        ? modelHits(x, said.heard).map((w, j) => (
                            <span key={j} className={w.hit ? "ear-hit" : ""}>
                              {w.word}{" "}
                            </span>
                          ))
                        : x}
                    </p>
                    <div className="row">
                      <button className="btn ghost" onClick={() => say(x)}>
                        {t.hear}
                      </button>
                      {canRecognise() ? (
                        <button className="btn" disabled={!!said?.busy} onClick={() => void sayBack(x)} lang={learn}>
                          {said?.busy && said.t === x ? t.sayNow : t.sayBtn(x.split(/\s+/).slice(0, 3).join(" ").replace(/[.,;:!?¿¡]+$/, "") + "…")}
                        </button>
                      ) : (
                        k === 0 && <small className="note">{t.noRec}</small>
                      )}
                    </div>
                    {said?.t === x && !said.busy && (
                      <small className="note">
                        {(() => {
                          const h = said.heard ? modelHits(x, said.heard) : [];
                          return !h.length || !h.some((w) => w.hit) ? t.none : h.every((w) => w.hit) ? t.good : t.some;
                        })()}
                      </small>
                    )}
                  </div>
                ))}
                {micErr && <p className="note">{micErr}</p>}
              </div>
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
      <p className="hs-small">{kind === "radar" ? t.radarNote : t.note}</p>
    </div>
  );
}
