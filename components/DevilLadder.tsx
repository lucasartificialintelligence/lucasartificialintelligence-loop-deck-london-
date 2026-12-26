"use client";
import { recLang } from "@/lib/say-check";

import PathNext from "./PathNext";
import { useEffect, useRef, useState } from "react";
import { CRUTCH, FORMAL, LADDERS, RUNG_SECONDS, checkRung, type Course } from "@/lib/advlab";
import { liveListen, type Live, type LiveState } from "@/lib/live-listen";
import { chime, ding, speak } from "@/lib/audio";

const T = {
  en: {
    stance: "Your stance",
    rung: (n: number) => `Push ${n} of 3`,
    rules: [
      "Answer your way.",
      "No crutch words:",
      "They now outrank you. Go formal, e.g.",
    ],
    hear: "🔊 Hear the push",
    answer: "🎤 Answer",
    done: "✓ Done",
    next: "Next push →",
    summary: "How the ladder went",
    again: "↻ Climb it again",
    other: "Another stance →",
    ok: "Held",
    crutch: "Leaned on",
    formalNo: "Not formal yet: try",
    formalOk: "Formal:",
    short: "Too short: give a full answer.",
    nothing: "We didn't catch anything: check the microphone.",
    noMic: "This browser can't listen. Answer out loud anyway, then compare with the model.",
    model: "One way to say it",
    heard: "Heard",
    gloss: "What it means ›",
    note: "Loop Deck keeps no recordings of your voice. The words heard are the phone's estimate.",
    live: "LIVE · MIC ON",
    hearing: "🎙️ Hearing you",
  },
  es: {
    stance: "Tu postura",
    rung: (n: number) => `Ataque ${n} de 3`,
    rules: ["Responde a tu manera.", "Sin muletillas:", "Ahora tiene más rango que tú. Pasa a formal, p. ej."],
    hear: "🔊 Oír el ataque",
    answer: "🎤 Responder",
    done: "✓ Ya está",
    next: "Siguiente ataque →",
    summary: "Cómo te fue la escalera",
    again: "↻ Subirla otra vez",
    other: "Otra postura →",
    ok: "Aguantaste",
    crutch: "Usaste",
    formalNo: "Aún no es formal: prueba",
    formalOk: "Formal:",
    short: "Muy corto: da una respuesta completa.",
    nothing: "No hemos oído nada: revisa el micrófono.",
    noMic: "Este navegador no puede escuchar. Responde en voz alta igualmente y compáralo con el modelo.",
    model: "Una forma de decirlo",
    heard: "Oímos",
    gloss: "Qué significa ›",
    note: "Loop Deck no guarda grabaciones de tu voz. Las palabras oídas son una estimación del móvil.",
    live: "EN DIRECTO · MICRO ON",
    hearing: "🎙️ Te oigo",
  },
};

type Phase = "ready" | "set" | "talk" | "result" | "summary";

/** The devil's advocate ladder (18 Dec): three pushes on one stance, each with a tighter rule and a shorter clock. */
export default function DevilLadder({ course }: { course: Course }) {
  const learn = course === "es" ? "es" : "en";
  const t = T[course === "es" ? "en" : "es"];
  const [li, setLi] = useState(0);
  const [r, setR] = useState<0 | 1 | 2>(0);
  const [phase, setPhase] = useState<Phase>("ready");
  const [left, setLeft] = useState<number>(RUNG_SECONDS[0]);
  const [text, setText] = useState("");
  const [mic, setMic] = useState<LiveState>("off");
  const [gloss, setGloss] = useState(false);
  const [results, setResults] = useState<{ said: string; ok: boolean; crutch: string[]; formal: string | null }[]>([]);
  const [noMic, setNoMic] = useState(false);
  const live = useRef<Live | null>(null);
  const tick = useRef<ReturnType<typeof setInterval> | null>(null);
  const voice = useRef<AbortController | null>(null);
  const L = LADDERS[course][li]!;
  const rung = L.rungs[r];
  const secs = RUNG_SECONDS[r];

  const stopAll = () => {
    if (tick.current) clearInterval(tick.current);
    live.current?.cancel();
    live.current = null;
    voice.current?.abort();
  };
  useEffect(() => stopAll, []);

  const say = async (s: string) => {
    voice.current?.abort();
    const c = new AbortController();
    voice.current = c;
    try {
      await speak(s, { lang: learn, voice: "b", flavour: "spain", rate: 1, signal: c.signal });
    } catch {
      /* stopped */
    }
  };
  const push = async () => {
    setGloss(false);
    setPhase("set");
    await say(rung.says);
  };
  const talk = () => {
    setText("");
    chime();
    setPhase("talk");
    setLeft(secs);
    const l = liveListen({ lang: recLang(learn), onText: setText, onState: setMic });
    live.current = l;
    setNoMic(!l.usable);
    const began = performance.now();
    tick.current = setInterval(() => {
      const s = Math.max(0, secs - Math.floor((performance.now() - began) / 1000));
      setLeft(s);
      if (s <= 0) void finish();
    }, 250);
  };
  const finish = async () => {
    if (tick.current) clearInterval(tick.current);
    tick.current = null;
    const l = live.current;
    live.current = null;
    const said = l ? await l.finish() : text;
    setText(said);
    const c = checkRung(course, r, said);
    setResults((xs) => {
      const n = [...xs];
      n[r] = { said, ...c };
      return n;
    });
    if (c.ok) ding();
    setPhase("result");
  };
  const nextRung = () => {
    if (r < 2) {
      setR((r + 1) as 0 | 1 | 2);
      setText("");
      setPhase("ready");
    } else setPhase("summary");
  };
  const restart = (k: number) => {
    stopAll();
    setLi(k);
    setR(0);
    setResults([]);
    setText("");
    setPhase("ready");
  };

  const res = results[r];
  return (
    <div className="advlab">
      <section className={`hs-stage advlab-stage ${phase === "talk" ? "talk" : ""}`}>
        <div className="hs-clock" aria-live="polite">
          <svg viewBox="0 0 120 120" aria-hidden="true">
            <circle cx="60" cy="60" r="52" className="hs-track" />
            <circle cx="60" cy="60" r="52" className="hs-ring" style={{ strokeDashoffset: `${(1 - (phase === "talk" ? left / secs : 1)) * 327}` }} />
          </svg>
          <b>{phase === "talk" ? left : secs}</b>
          <small>s</small>
        </div>
        <div className="hs-topic">
          <ol className="dl-rungs" aria-label="Pushes">
            {[0, 1, 2].map((k) => (
              <li key={k} className={k === r && phase !== "summary" ? "on" : results[k] ? (results[k]!.ok ? "ok" : "no") : ""}>
                {k + 1}
              </li>
            ))}
          </ol>
          <p className="advlab-who">
            <b>{t.stance}:</b> {L.stance}
          </p>
          {phase !== "summary" && (
            <>
              <span className="hs-tag">{t.rung(r + 1)}</span>
              {phase !== "ready" && (
                <>
                  <blockquote className="advlab-quote" lang={learn}>
                    «{rung.says}»
                  </blockquote>
                  <button className="advlab-gloss" onClick={() => setGloss((g) => !g)}>
                    {gloss ? rung.gloss : t.gloss}
                  </button>
                </>
              )}
              <p className={`dl-rule r${r}`}>
                {t.rules[r]}{" "}
                {r === 1 && (
                  <s lang={learn}>{CRUTCH[course].join(", ")}</s>
                )}
                {r === 2 && <b lang={learn}>«{FORMAL[course][0]}…»</b>}
              </p>
            </>
          )}
          {phase === "talk" && (
            <>
              <div className="hs-livebar">
                <span className={`hs-mic ${mic}`}>{mic === "hearing" ? t.hearing : t.live}</span>
              </div>
              {text && (
                <p className="hs-live" lang={learn}>
                  …{text.split(/\s+/).slice(-15).join(" ")}
                </p>
              )}
            </>
          )}
          {noMic && <p className="hs-note">{t.noMic}</p>}
          <div className="hs-actions">
            {phase === "ready" && (
              <button className="btn" onClick={() => void push()}>
                {t.hear}
              </button>
            )}
            {phase === "set" && (
              <>
                <button className="btn" onClick={talk}>
                  {t.answer}
                </button>
                <button className="btn ghost" onClick={() => void say(rung.says)}>
                  🔊
                </button>
              </>
            )}
            {phase === "talk" && (
              <button className="btn" onClick={() => void finish()}>
                {t.done}
              </button>
            )}
            {phase === "result" && (
              <button className="btn" onClick={nextRung}>
                {r < 2 ? t.next : t.summary}
              </button>
            )}
            {phase === "summary" && (
              <>
                <button className="btn ghost" onClick={() => restart(li)}>
                  {t.again}
                </button>
                <button className="btn" onClick={() => restart((li + 1) % LADDERS[course].length)}>
                  {t.other}
                </button>
              </>
            )}
          </div>
        </div>
      </section>

      {phase === "result" && (
        <section className="hs-report">
          {!res?.said && !noMic ? (
            <p className="hs-take low">{t.nothing}</p>
          ) : (
            <ul className="advlab-checks">
              {res && !res.ok && res.said.split(/\s+/).length < 6 && <li className="no">○ {t.short}</li>}
              {r >= 1 && (res?.crutch.length ? <li className="no">✗ {t.crutch} <span lang={learn}>«{res.crutch.join("», «")}»</span></li> : <li className="ok">✓ {t.ok}: {CRUTCH[course].join(", ")} ✗</li>)}
              {r === 2 && (res?.formal ? <li className="ok">✓ {t.formalOk} <span lang={learn}>«{res.formal}»</span></li> : <li className="no">○ {t.formalNo} <span lang={learn}>«{FORMAL[course].slice(0, 2).join("», «")}»</span></li>)}
              {res?.ok && r === 0 && <li className="ok">✓ {t.ok}</li>}
            </ul>
          )}
          {res?.said && (
            <p className="hs-heardline">
              <b>{t.heard}:</b> <span lang={learn}>«{res.said}»</span>
            </p>
          )}
          <div className="hs-model">
            <h3>{t.model}</h3>
            <p lang={learn}>{rung.model}</p>
            <button className="btn ghost" onClick={() => void say(rung.model)}>
              🔊
            </button>
          </div>
        </section>
      )}

      {phase === "summary" && (
        <section className="hs-report">
          <h3 className="hs-debrief-h">{t.summary}</h3>
          <ul className="advlab-checks">
            {L.rungs.map((x, k) => (
              <li key={k} className={results[k]?.ok ? "ok" : "no"}>
                {results[k]?.ok ? "✓" : "○"} {t.rung(k + 1)} · <span lang={learn}>«{x.says}»</span>
              </li>
            ))}
          </ul>
        </section>
      )}
      {phase === "summary" && <PathNext course={course} />}
      <p className="hs-small">{t.note}</p>
    </div>
  );
}
