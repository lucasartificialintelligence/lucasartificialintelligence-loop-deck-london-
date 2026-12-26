"use client";
import { recLang } from "@/lib/say-check";

import PathNext from "./PathNext";
import { useEffect, useRef, useState } from "react";
import { REPAIRS, REPAIR_MOVES, checkRepair, type Course } from "@/lib/advlab";
import { liveListen, type Live, type LiveState } from "@/lib/live-listen";
import { chime, ding, speak } from "@/lib/audio";

const SECONDS = 20;
const T = {
  en: {
    of: (a: number, b: number) => `${a} of ${b}`,
    you: "You said",
    they: "They say",
    play: "▶ Play the moment",
    fix: "🎤 Fix it",
    done: "✓ Done",
    again: "↻ Try again",
    next: "Next →",
    tools: "Repair moves",
    move: "Named the slip",
    noMove: "Name the slip first, e.g.",
    calm: "Didn't grovel",
    grovel: (n: number) => `${n} apologies: one is enough, then move on`,
    onward: "Moved the conversation on",
    short: "Add a sentence that moves things forward",
    nothing: "We didn't catch anything: check the microphone.",
    noMic: "This browser can't listen. Fix it out loud anyway, then compare with the model.",
    model: "One way to fix it",
    heard: "Heard",
    note: "Loop Deck keeps no recordings of your voice. The words heard are the phone's estimate.",
    live: "LIVE · MIC ON",
    hearing: "🎙️ Hearing you",
  },
  es: {
    of: (a: number, b: number) => `${a} de ${b}`,
    you: "Dijiste",
    they: "Te contestan",
    play: "▶ Escuchar el momento",
    fix: "🎤 Arréglalo",
    done: "✓ Ya está",
    again: "↻ Otra vez",
    next: "Siguiente →",
    tools: "Para arreglarlo",
    move: "Reconociste el patinazo",
    noMove: "Primero reconoce el patinazo, p. ej.",
    calm: "Sin pasarte con las disculpas",
    grovel: (n: number) => `${n} disculpas: con una basta, y sigue`,
    onward: "Llevaste la conversación hacia delante",
    short: "Añade una frase que haga avanzar la conversación",
    nothing: "No hemos oído nada: revisa el micrófono.",
    noMic: "Este navegador no puede escuchar. Arréglalo en voz alta igualmente y compáralo con el modelo.",
    model: "Una forma de arreglarlo",
    heard: "Oímos",
    note: "Loop Deck no guarda grabaciones de tu voz. Las palabras oídas son una estimación del móvil.",
    live: "EN DIRECTO · MICRO ON",
    hearing: "🎙️ Te oigo",
  },
};

/** The repair clinic (18 Dec): you've put your foot in it; fix it in the language you're learning, and move on. */
export default function RepairClinic({ course }: { course: Course }) {
  const learn = course === "es" ? "es" : "en";
  const t = T[course === "es" ? "en" : "es"];
  const list = REPAIRS[course];
  const [i, setI] = useState(0);
  const [phase, setPhase] = useState<"ready" | "set" | "talk" | "done">("ready");
  const [left, setLeft] = useState(SECONDS);
  const [text, setText] = useState("");
  const [mic, setMic] = useState<LiveState>("off");
  const [noMic, setNoMic] = useState(false);
  const live = useRef<Live | null>(null);
  const tick = useRef<ReturnType<typeof setInterval> | null>(null);
  const voice = useRef<AbortController | null>(null);
  const x = list[i]!;

  const stopAll = () => {
    if (tick.current) clearInterval(tick.current);
    live.current?.cancel();
    live.current = null;
    voice.current?.abort();
  };
  useEffect(() => stopAll, []);

  const say = async (s: string, who: "a" | "b" = "a") => {
    voice.current?.abort();
    const c = new AbortController();
    voice.current = c;
    try {
      await speak(s, { lang: learn, voice: who, flavour: "spain", rate: 1, signal: c.signal });
    } catch {
      /* stopped */
    }
  };
  const play = async () => {
    setPhase("set");
    await say(x.said, "a");
    await say(x.reaction, "b");
  };
  const talk = () => {
    setText("");
    chime();
    setPhase("talk");
    setLeft(SECONDS);
    const l = liveListen({ lang: recLang(learn), onText: setText, onState: setMic });
    live.current = l;
    setNoMic(!l.usable);
    const began = performance.now();
    tick.current = setInterval(() => {
      const s = Math.max(0, SECONDS - Math.floor((performance.now() - began) / 1000));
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
    setPhase("done");
    const c = checkRepair(course, said);
    if (c.move && c.apologies <= 2 && c.onward) ding();
  };
  const go = (k: number) => {
    stopAll();
    setI(k);
    setText("");
    setPhase("ready");
  };
  const c = phase === "done" && text ? checkRepair(course, text) : null;

  return (
    <div className="advlab">
      <ol className="advlab-pick" aria-label="Items">
        {list.map((r, k) => (
          <li key={r.id}>
            <button className={k === i ? "on" : ""} onClick={() => go(k)}>
              {k + 1}
            </button>
          </li>
        ))}
      </ol>
      <section className={`hs-stage advlab-stage ${phase === "talk" ? "talk" : ""}`}>
        <div className="hs-clock" aria-live="polite">
          <svg viewBox="0 0 120 120" aria-hidden="true">
            <circle cx="60" cy="60" r="52" className="hs-track" />
            <circle cx="60" cy="60" r="52" className="hs-ring" style={{ strokeDashoffset: `${(1 - (phase === "talk" ? left / SECONDS : 1)) * 327}` }} />
          </svg>
          <b>{phase === "talk" ? left : SECONDS}</b>
          <small>s</small>
        </div>
        <div className="hs-topic">
          <span className="hs-tag">{t.of(i + 1, list.length)}</span>
          <h2>{x.situation}</h2>
          {phase !== "ready" && (
            <div className="rc-exchange" lang={learn}>
              <p className="rc-you">
                <small>{t.you}</small> «{x.said}»
              </p>
              <p className="rc-they">
                <small>{t.they}</small> «{x.reaction}»
              </p>
            </div>
          )}
          <p className="advlab-rules">
            <b>{t.tools}:</b> <span lang={learn}>{REPAIR_MOVES[course].slice(0, 4).join(" · ")}</span>
          </p>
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
              <button className="btn" onClick={() => void play()}>
                {t.play}
              </button>
            )}
            {phase === "set" && (
              <button className="btn" onClick={talk}>
                {t.fix}
              </button>
            )}
            {phase === "talk" && (
              <button className="btn" onClick={() => void finish()}>
                {t.done}
              </button>
            )}
            {phase === "done" && (
              <>
                <button className="btn ghost" onClick={() => go(i)}>
                  {t.again}
                </button>
                <button className="btn" onClick={() => go((i + 1) % list.length)}>
                  {t.next}
                </button>
              </>
            )}
          </div>
        </div>
      </section>
      {phase === "done" && (
        <section className="hs-report">
          {!text && !noMic && <p className="hs-take low">{t.nothing}</p>}
          {c && (
            <ul className="advlab-checks">
              <li className={c.move ? "ok" : "no"}>
                {c.move ? (
                  <>
                    ✓ {t.move} <span lang={learn}>«{c.move}»</span>
                  </>
                ) : (
                  <>
                    ○ {t.noMove} <span lang={learn}>«{REPAIR_MOVES[course][2]}…»</span>
                  </>
                )}
              </li>
              <li className={c.apologies <= 2 ? "ok" : "no"}>{c.apologies <= 2 ? `✓ ${t.calm}` : `○ ${t.grovel(c.apologies)}`}</li>
              <li className={c.onward ? "ok" : "no"}>{c.onward ? `✓ ${t.onward}` : `○ ${t.short}`}</li>
            </ul>
          )}
          {text && (
            <p className="hs-heardline">
              <b>{t.heard}:</b> <span lang={learn}>«{text}»</span>
            </p>
          )}
          <div className="hs-model">
            <h3>{t.model}</h3>
            <p lang={learn}>{x.model}</p>
            <button className="btn ghost" onClick={() => void say(x.model)}>
              🔊
            </button>
          </div>
        </section>
      )}
      {phase === "done" && <PathNext course={course} />}
      <p className="hs-small">{t.note}</p>
    </div>
  );
}
