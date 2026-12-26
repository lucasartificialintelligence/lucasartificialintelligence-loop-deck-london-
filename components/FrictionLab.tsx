"use client";
import { recLang } from "@/lib/say-check";
import "@/styles/feat-fx.css";

import PathNext from "./PathNext";
import { useEffect, useRef, useState } from "react";
import { BLINDS, BLIND_SECONDS, CUT_AT, FIRM, FLOOR, INTERRUPTS, SOFT, TONES, TURN_SECONDS, checkBlind, checkInterrupt, checkTone } from "@/lib/friction";
import type { Course } from "@/lib/advlab";
import { liveListen, type Live, type LiveState } from "@/lib/live-listen";
import { chime, ding, hangUpClick, speak } from "@/lib/audio";

type Kind = "interrupt" | "tone" | "blind";
const TONE_SECONDS = 20;

const T = {
  en: {
    of: (a: number, b: number) => `${a} of ${b}`,
    go: "🎤 Start talking",
    say: "🎤 Say it",
    hear: "🔊 Hear it",
    done: "✓ Done",
    again: "↻ Try again",
    next: "Next →",
    model: "One way to say it",
    heard: "Heard",
    nothing: "We didn't catch anything: check the microphone.",
    noMic: "This browser can't listen. Say it out loud anyway, then compare with the model.",
    note: "Loop Deck keeps no recordings of your voice. The words heard are the phone's estimate.",
    live: "LIVE · MIC ON",
    hearing: "🎙️ Hearing you",
    // interrupt
    topic: "Talk about this",
    cutsIn: "cuts in",
    hold: "Hold the floor, e.g.",
    cutHelp: (s: number) => `Around ${s} seconds in, someone cuts in on screen. Keep the floor with a phrase, then finish your point.`,
    held: "Held the floor with",
    late: "Held the floor, but before the cut-in",
    lost: "Didn't hold the floor: try",
    finished: "Finished your point",
    short: "Keep going for longer: at least 20 words",
    // tone
    to: "To",
    warmer: "🔆 One notch warmer",
    firmer: "🧱 One notch firmer",
    softTools: "Softeners",
    firmTools: "Firm words",
    warmOk: "Warmer: softened with",
    warmNo: "Not warm enough yet: add two softeners, e.g.",
    firmOk: "Firmer:",
    firmNo: "Not firm enough yet: try",
    hedges: "Too many hedges for firm",
    // blind
    explain: "Get this idea across without the three banned words.",
    banned: "Banned",
    clean: "None of the banned words",
    usedB: "Used",
    idea: "The idea came across",
    ideaNo: "The idea isn't clear yet: describe what it is or what it's for",
    gloss: "What it means ›",
    // 21 Dec: live flag, hints, guided mode, a log of this visit's tries
    secs: "seconds to talk",
    liveBan: "You said a banned word: find another way round it",
    hintBtn: "💡 Hint: words you could use",
    hintH: "Try words like",
    guided: "🧭 Guided: 45 seconds, hints showing",
    standard: "Standard: 25 seconds",
    logH: "Your tries this visit (not saved)",
    logOk: "clean",
  },
  es: {
    of: (a: number, b: number) => `${a} de ${b}`,
    go: "🎤 Empezar a hablar",
    say: "🎤 Dilo",
    hear: "🔊 Escúchalo",
    done: "✓ Ya está",
    again: "↻ Otra vez",
    next: "Siguiente →",
    model: "Una forma de decirlo",
    heard: "Oímos",
    nothing: "No hemos oído nada: revisa el micrófono.",
    noMic: "Este navegador no puede escuchar. Dilo en voz alta igualmente y compáralo con el modelo.",
    note: "Loop Deck no guarda grabaciones de tu voz. Las palabras oídas son una estimación del móvil.",
    live: "EN DIRECTO · MICRO ON",
    hearing: "🎙️ Te oigo",
    topic: "Habla de esto",
    cutsIn: "te interrumpe",
    hold: "No sueltes la palabra, p. ej.",
    cutHelp: (s: number) => `Hacia el segundo ${s}, alguien te interrumpe en pantalla. Mantén la palabra con una frase y termina tu idea.`,
    held: "Mantuviste la palabra con",
    late: "Usaste la frase, pero antes de la interrupción",
    lost: "No mantuviste la palabra: prueba",
    finished: "Terminaste tu idea",
    short: "Habla un poco más: al menos 20 palabras",
    to: "Para",
    warmer: "🔆 Un punto más cálido",
    firmer: "🧱 Un punto más firme",
    softTools: "Suavizadores",
    firmTools: "Palabras firmes",
    warmOk: "Más cálido: suavizaste con",
    warmNo: "Aún no es cálido: añade dos suavizadores, p. ej.",
    firmOk: "Más firme:",
    firmNo: "Aún no es firme: prueba",
    hedges: "Demasiados rodeos para sonar firme",
    explain: "Transmite la idea sin las tres palabras prohibidas.",
    banned: "Prohibidas",
    clean: "Ninguna palabra prohibida",
    usedB: "Usaste",
    idea: "La idea se entiende",
    ideaNo: "La idea aún no se entiende: describe qué es o para qué sirve",
    gloss: "Qué significa ›",
    secs: "segundos para hablar",
    liveBan: "Has dicho una palabra prohibida: busca otra forma",
    hintBtn: "💡 Pista: palabras que puedes usar",
    hintH: "Prueba con palabras como",
    guided: "🧭 Guiado: 45 segundos, con pistas",
    standard: "Normal: 25 segundos",
    logH: "Tus intentos en esta visita (no se guardan)",
    logOk: "limpio",
  },
};

/** Hold your turn, Tone dial, and Say it without the word (18 Dec). */
export default function FrictionLab({ kind, course }: { kind: Kind; course: Course }) {
  const learn = course === "es" ? "es" : "en";
  const t = T[course === "es" ? "en" : "es"];
  const count = kind === "interrupt" ? INTERRUPTS[course].length : kind === "tone" ? TONES[course].length : BLINDS[course].length;
  const [guided, setGuided] = useState(false);
  const [hint, setHint] = useState(false);
  const [log, setLog] = useState<{ n: number; said: string; used: string[] }[]>([]);
  const seconds = kind === "interrupt" ? TURN_SECONDS : kind === "tone" ? TONE_SECONDS : guided ? 45 : BLIND_SECONDS;
  const [i, setI] = useState(0);
  const [phase, setPhase] = useState<"ready" | "talk" | "done">("ready");
  const [left, setLeft] = useState(seconds);
  const [text, setText] = useState("");
  const [mic, setMic] = useState<LiveState>("off");
  const [noMic, setNoMic] = useState(false);
  const [cut, setCut] = useState(false);
  const [cutWords, setCutWords] = useState(0);
  const [gloss, setGloss] = useState(false);
  const live = useRef<Live | null>(null);
  const tick = useRef<ReturnType<typeof setInterval> | null>(null);
  const voice = useRef<AbortController | null>(null);
  const latest = useRef("");
  const cutRef = useRef(0);

  const it = kind === "interrupt" ? INTERRUPTS[course][i]! : null;
  const tn = kind === "tone" ? TONES[course][i]! : null;
  const bl = kind === "blind" ? BLINDS[course][i]! : null;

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
      await speak(s, { lang: learn, voice: "a", flavour: "spain", rate: 1, signal: c.signal });
    } catch {
      /* stopped */
    }
  };

  const talk = () => {
    voice.current?.abort();
    setText("");
    latest.current = "";
    setCut(false);
    setCutWords(0);
    cutRef.current = 0;
    chime();
    setPhase("talk");
    setLeft(seconds);
    const l = liveListen({
      lang: recLang(learn),
      onText: (x) => {
        latest.current = x;
        setText(x);
      },
      onState: setMic,
    });
    live.current = l;
    setNoMic(!l.usable);
    const began = performance.now();
    let cutDone = false;
    tick.current = setInterval(() => {
      const el = (performance.now() - began) / 1000;
      const s = Math.max(0, seconds - Math.floor(el));
      setLeft(s);
      // The interruption: on screen with a click, not spoken, so the phone's mic doesn't take it for you.
      if (kind === "interrupt" && !cutDone && el >= CUT_AT) {
        cutDone = true;
        hangUpClick();
        cutRef.current = latest.current.split(/\s+/).filter(Boolean).length;
        setCutWords(cutRef.current);
        setCut(true);
      }
      if (s <= 0) void finish();
    }, 200);
  };

  const finish = async () => {
    if (tick.current) clearInterval(tick.current);
    tick.current = null;
    const l = live.current;
    live.current = null;
    const said = l ? await l.finish() : text;
    setText(said);
    setPhase("done");
    if (!said) return;
    if (it) {
      const r = checkInterrupt(course, said, cutRef.current);
      if (r.after && r.enough) ding();
    } else if (tn) {
      if (checkTone(course, tn, said).ok) ding();
    } else if (bl) {
      const r = checkBlind(bl, said);
      if (!r.used.length && r.idea && r.enough) ding();
      setLog((g) => [{ n: i + 1, said, used: r.used }, ...g].slice(0, 8));
    }
  };

  const go = (k: number) => {
    stopAll();
    setI(k);
    setText("");
    setPhase("ready");
    setCut(false);
    setGloss(false);
    setHint(false);
  };

  const ir = it && phase === "done" && text ? checkInterrupt(course, text, cutWords) : null;
  const tr = tn && phase === "done" && text ? checkTone(course, tn, text) : null;
  const br = bl && phase === "done" && text ? checkBlind(bl, text) : null;
  // While you talk: any banned word the phone has heard so far, flagged straight away.
  const liveUsed = bl && phase === "talk" && text ? checkBlind(bl, text).used : [];

  return (
    <div className="advlab">
      <ol className="advlab-pick" aria-label="Items">
        {Array.from({ length: count }, (_, k) => (
          <li key={k}>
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
            <circle cx="60" cy="60" r="52" className="hs-ring" style={{ strokeDashoffset: `${(1 - (phase === "talk" ? left / seconds : 1)) * 327}` }} />
          </svg>
          <b>{phase === "talk" ? left : seconds}</b>
          <small>{t.secs}</small>
        </div>
        <div className="hs-topic">
          <span className="hs-tag">{t.of(i + 1, count)}</span>

          {it && (
            <>
              <p className="advlab-who">
                <b>{t.topic}:</b>
              </p>
              <h2>{it.topic}</h2>
              {phase === "ready" && <p className="hs-help">{t.cutHelp(CUT_AT)}</p>}
              <p className="advlab-rules" lang={learn}>
                <b>{t.hold}</b> {FLOOR[course].slice(0, 4).join(" · ")}
              </p>
              {cut && phase === "talk" && (
                <div className="fx-cut" lang={learn}>
                  <small>
                    {it.who} {t.cutsIn}
                  </small>
                  «{it.cut}»
                </div>
              )}
            </>
          )}

          {tn && (
            <>
              <p className="advlab-who">
                <b>{t.to}:</b> {tn.to}
              </p>
              <blockquote className="advlab-quote" lang={learn}>
                «{tn.message}»
              </blockquote>
              <button className="advlab-gloss" onClick={() => setGloss((g) => !g)}>
                {gloss ? tn.gloss : t.gloss}
              </button>
              <div className={`fx-dial ${tn.dir}`}>
                <span className="fx-dial-track" aria-hidden="true">
                  <i />
                </span>
                <b>{tn.dir === "warmer" ? t.warmer : t.firmer}</b>
              </div>
              <p className="advlab-rules" lang={learn}>
                <b>{tn.dir === "warmer" ? t.softTools : t.firmTools}:</b> {(tn.dir === "warmer" ? SOFT : FIRM)[course].slice(0, 5).join(" · ")}
              </p>
            </>
          )}

          {bl && (
            <>
              <p className="hs-help">{t.explain}</p>
              <blockquote className="advlab-quote" lang={learn}>
                «{bl.line}»
              </blockquote>
              <button className="advlab-gloss" onClick={() => setGloss((g) => !g)}>
                {gloss ? bl.gloss : t.gloss}
              </button>
              <p className="fx-banned" lang={learn}>
                <b>{t.banned}:</b>{" "}
                {bl.banned.map((w) => (
                  <s key={w} className={liveUsed.includes(w) ? "hit" : ""}>
                    {w}
                  </s>
                ))}
              </p>
              {liveUsed.length > 0 && (
                <p className="fx-liveban" role="alert">
                  ⚠️ {t.liveBan}: <span lang={learn}>«{liveUsed.join("», «")}»</span>
                </p>
              )}
              {(hint || guided) ? (
                <p className="fx-hint" lang={learn}>
                  <b>{t.hintH}:</b> {bl.keys.slice(0, 5).join(" · ")}
                </p>
              ) : (
                <button className="advlab-gloss" onClick={() => setHint(true)}>
                  {t.hintBtn}
                </button>
              )}
              {phase === "ready" && (
                <div className="fx-mode" role="group">
                  <button className={!guided ? "on" : ""} aria-pressed={!guided} onClick={() => setGuided(false)}>
                    {t.standard}
                  </button>
                  <button className={guided ? "on" : ""} aria-pressed={guided} onClick={() => setGuided(true)}>
                    {t.guided}
                  </button>
                </div>
              )}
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
              <>
                <button className="btn" onClick={talk}>
                  {it ? t.go : t.say}
                </button>
                {(tn || bl) && (
                  <button className="btn ghost" onClick={() => void say(tn ? tn.message : bl!.line)}>
                    {t.hear}
                  </button>
                )}
              </>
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
                <button className="btn" onClick={() => go((i + 1) % count)}>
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
          {ir && (
            <ul className="advlab-checks">
              {ir.after ? (
                <li className="ok">
                  ✓ {t.held} <span lang={learn}>«{ir.phrase}»</span>
                </li>
              ) : ir.phrase ? (
                <li className="no">
                  ○ {t.late} <span lang={learn}>«{ir.phrase}»</span>
                </li>
              ) : (
                <li className="no">
                  ○ {t.lost} <span lang={learn}>«{FLOOR[course][0]}»</span>
                </li>
              )}
              <li className={ir.enough ? "ok" : "no"}>{ir.enough ? `✓ ${t.finished}` : `○ ${t.short}`}</li>
            </ul>
          )}
          {tr && tn && (
            <ul className="advlab-checks">
              {tn.dir === "warmer" ? (
                tr.ok ? (
                  <li className="ok">
                    ✓ {t.warmOk} <span lang={learn}>«{tr.soft.join("», «")}»</span>
                  </li>
                ) : (
                  <li className="no">
                    ○ {t.warmNo} <span lang={learn}>«{SOFT[course][0]}», «{SOFT[course][4]}»</span>
                  </li>
                )
              ) : tr.ok ? (
                <li className="ok">
                  ✓ {t.firmOk} <span lang={learn}>«{tr.firm.join("», «")}»</span>
                </li>
              ) : (
                <li className="no">
                  ○ {tr.firm.length ? t.hedges : t.firmNo} {!tr.firm.length && <span lang={learn}>«{FIRM[course][0]}», «{FIRM[course][4]}»</span>}
                </li>
              )}
            </ul>
          )}
          {br && bl && (
            <ul className="advlab-checks">
              <li className={br.used.length ? "no" : "ok"}>
                {br.used.length ? (
                  <>
                    ✗ {t.usedB} <span lang={learn}>«{br.used.join("», «")}»</span>
                  </>
                ) : (
                  `✓ ${t.clean}`
                )}
              </li>
              <li className={br.idea && br.enough ? "ok" : "no"}>{br.idea && br.enough ? `✓ ${t.idea}` : `○ ${t.ideaNo}`}</li>
            </ul>
          )}
          {text && (
            <p className="hs-heardline">
              <b>{t.heard}:</b> <span lang={learn}>«{text}»</span>
            </p>
          )}
          <div className="hs-model">
            <h3>{t.model}</h3>
            <p lang={learn}>{it ? it.model : tn ? tn.model : bl!.model}</p>
            <button className="btn ghost" onClick={() => void say(it ? it.model : tn ? tn.model : bl!.model)}>
              🔊
            </button>
          </div>
        </section>
      )}
      {kind === "blind" && log.length > 0 && (
        <section className="fx-log">
          <h3>{t.logH}</h3>
          <ol>
            {log.map((g, k) => (
              <li key={k}>
                <b>{g.n}</b> <span lang={learn}>«{g.said}»</span>{" "}
                {g.used.length ? <em className="no">✗ {g.used.join(", ")}</em> : <em className="ok">✓ {t.logOk}</em>}
              </li>
            ))}
          </ol>
        </section>
      )}
      {phase === "done" && <PathNext course={course} />}
      <p className="hs-small">{t.note}</p>
    </div>
  );
}
