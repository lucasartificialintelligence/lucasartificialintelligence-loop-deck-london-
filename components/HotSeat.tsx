"use client";

import PathNext from "./PathNext";
import { useEffect, useRef, useState } from "react";
import { HOT_PROMPTS, LINKS, PACE_BAND, opener, score, takeaway, type Course, type HotPrompt, type HotReport } from "@/lib/hotseat";
import { canRecognise, releaseMic } from "@/lib/listen";
import { chime, ding, speak } from "@/lib/audio";
import MicTest from "./MicTest";
import MicWave from "./MicWave";
import { emitMic } from "@/lib/audio";
import { catchable } from "@/content/podcast-join";

type Alt = { transcript: string };
type SR = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  start(): void;
  stop(): void;
  abort(): void;
  onresult: ((e: { results: ArrayLike<ArrayLike<Alt> & { isFinal?: boolean }> }) => void) | null;
  onerror: ((e: { error?: string }) => void) | null;
  onend: (() => void) | null;
  onspeechstart: (() => void) | null;
  onspeechend: (() => void) | null;
};

const SECONDS = 60;
const PREP = 10;
const BEST = "loopdeck.hotseat";

const T = {
  // The learner's own language: a course of "es" is for English speakers.
  en: {
    tag: "Your topic",
    intro: "10 seconds to think, then talk for a full minute. Don't stop, even if it's messy.",
    introQuick: "10 seconds to think, then 20 seconds of talking. Two or three sentences is plenty.",
    go: "🎤 Start",
    speakNow: "Speak now →",
    phases: ["Prep", "Speaking", "Debrief"],
    stop: "■ Stop early",
    another: "↻ Another topic",
    twistT: "Twist halfway",
    quick: "⚡ 20-second quick take",
    full: "⏱ Full minute",
    twistHelp: "a curveball halfway through",
    twist: "⚡ Twist!",
    stuck: "💡 Stuck?",
    mention: "Mention:",
    bank: "Joining phrases",
    live: "LIVE · MIC ON",
    hearing: "🎙️ Hearing you",
    timerOnly: "Timer only: the mic is off",
    nudge: "Keep going! Try «a ver…» or «lo que pasa es que…»",
    noMic: "This browser can't listen, so this is a timer-only run. For the full debrief use Chrome, or Safari on a Mac or iPhone, and allow the microphone.",
    denied: "The microphone is blocked. Allow it (the 🔒 or ⓘ next to the address) and try again. Carrying on as a timer.",
    debrief: "Debrief",
    take: {
      low: (n: number) => `We only caught ${n} word${n === 1 ? "" : "s"}: that's usually the mic, not you. Check it's allowed, get closer, and try again.`,
      strong: "Strong flow: you kept going and joined your ideas.",
      links: "Good airtime. Next time, join your ideas with two or three of the phrases below.",
      airtime: "Needs more airtime: keep the words coming, even simple ones.",
      leaks: "English fillers slipped in. Swap them for Spanish ones: bueno, a ver, pues.",
    },
    words: "words",
    pace: "words a minute",
    target: (a: number, b: number) => `Rough guide: ${a}–${b}`,
    links: "joining phrases",
    yourPhrases: "The episode's phrases you used",
    leaks: "English fillers",
    natural: "Spanish fillers",
    heardH: "Connectors heard",
    tryNext: "Try next",
    leakTip: "Swap them for a Spanish one: bueno, a ver, pues, o sea.",
    heard: "What the phone heard",
    upgrade: "A stronger way to open",
    model: "The whole answer",
    hear: "🔊 Hear it",
    again: "↻ Same topic, with 10s prep",
    copy: "📋 Copy summary",
    copied: "Copied",
    best: "your best on this topic",
    self: "How did it go?",
    selfOpts: ["Kept going the whole minute", "Froze a few times", "Froze a lot"],
    note: "Loop Deck keeps no recordings of your voice: only your best word count, on this phone. Speed and words heard are the phone's estimate.",
  },
  es: {
    tag: "Tu tema",
    intro: "10 segundos para pensar y luego un minuto entero hablando. No pares, aunque salga desordenado.",
    introQuick: "10 segundos para pensar y luego 20 segundos hablando. Con dos o tres frases basta.",
    go: "🎤 Empezar",
    speakNow: "Hablar ya →",
    phases: ["Pensar", "Hablando", "Resultado"],
    stop: "■ Parar ya",
    another: "↻ Otro tema",
    twistT: "Giro a mitad",
    quick: "⚡ Versión rápida: 20 s",
    full: "⏱ Un minuto entero",
    twistHelp: "un imprevisto a mitad",
    twist: "⚡ ¡Giro!",
    stuck: "💡 ¿Atascado?",
    mention: "Menciona:",
    bank: "Conectores",
    live: "EN DIRECTO · MICRO ON",
    hearing: "🎙️ Te oigo",
    timerOnly: "Solo cronómetro: micro apagado",
    nudge: "¡Sigue! Prueba «well…» o «the thing is…»",
    noMic: "Este navegador no puede escuchar: va solo con cronómetro. Para el resultado completo usa Chrome, o Safari en Mac o iPhone, y permite el micrófono.",
    denied: "El micrófono está bloqueado. Permítelo (el 🔒 o ⓘ junto a la dirección) y prueba otra vez. Seguimos con el cronómetro.",
    debrief: "Resultado",
    take: {
      low: (n: number) => `Solo hemos oído ${n} palabra${n === 1 ? "" : "s"}: suele ser el micro, no tú. Comprueba el permiso, acércate y vuelve a probar.`,
      strong: "Muy fluido: no paraste y uniste bien las ideas.",
      links: "Buen ritmo. La próxima vez, une las ideas con dos o tres de los conectores de abajo.",
      airtime: "Te falta soltarte: que no paren las palabras, aunque sean sencillas.",
      leaks: "Se te colaron muletillas en español. Cámbialas por inglesas: well, I mean, you know.",
    },
    words: "palabras",
    pace: "palabras por minuto",
    target: (a: number, b: number) => `Orientativo: ${a}–${b}`,
    links: "conectores",
    yourPhrases: "Frases del episodio que usaste",
    leaks: "muletillas en español",
    natural: "muletillas en inglés",
    heardH: "Conectores oídos",
    tryNext: "Prueba la próxima vez",
    leakTip: "Cámbialas por una inglesa: well, I mean, you know.",
    heard: "Lo que ha oído el móvil",
    upgrade: "Una forma más potente de empezar",
    model: "La respuesta entera",
    hear: "🔊 Escúchalo",
    again: "↻ Mismo tema, con 10 s para pensar",
    copy: "📋 Copiar resumen",
    copied: "Copiado",
    best: "tu mejor marca en este tema",
    self: "¿Cómo te ha ido?",
    selfOpts: ["Hablé el minuto entero", "Me bloqueé alguna vez", "Me bloqueé mucho"],
    note: "Loop Deck no guarda grabaciones de tu voz: solo tu mejor número de palabras, en este móvil. La velocidad y las palabras oídas son una estimación del móvil.",
  },
};

type Phase = "ready" | "prep" | "talk" | "done";
type Mic = "on" | "hearing" | "off" | "denied";

/** The 60-second hot seat (18 Dec): prep, a minute of talking with the words appearing live, then the debrief. */
/**
 * startAt / lead (20 Dec): a podcast can open on the prompt the learner took a side on, with a line saying which side.
 * The length is a choice (20 Dec): a 20-second quick take for beginners, or the full minute. Bests are kept apart.
 */
export default function HotSeat({ course, prompts, keyPrefix, onDone, startAt, lead, phrases }: { course: Course; prompts?: HotPrompt[]; keyPrefix?: string; onDone?: () => void; startAt?: number; lead?: string; /** a podcast's key phrases: the debrief lights up the ones you said (20 Dec) */ phrases?: string[] }) {
  const learn = course === "es" ? "es" : "en";
  const t = T[course === "es" ? "en" : "es"];
  // A podcast episode (19 Dec) brings its own three prompts, with its own best scores.
  const list = prompts?.length ? prompts : HOT_PROMPTS[course];
  const [n, setN] = useState(0);
  const [phase, setPhase] = useState<Phase>("ready");
  const [len, setLen] = useState(SECONDS);
  const SECS = len;
  const [left, setLeft] = useState(SECONDS);
  const [text, setText] = useState("");
  const [report, setReport] = useState<HotReport | null>(null);
  const [mic, setMic] = useState<Mic>("off");
  const [note, setNote] = useState("");
  const [best, setBest] = useState<number | null>(null);
  const [twistOn, setTwistOn] = useState(false);
  const [twistShown, setTwistShown] = useState(false);
  const [quiet, setQuiet] = useState(false);
  const [stuck, setStuck] = useState(false);
  const [copied, setCopied] = useState(false);
  const [selfRate, setSelfRate] = useState<number | null>(null);
  const finishRef = useRef<() => void>(() => {});
  const cancelRef = useRef<() => void>(() => {});
  const speakCtl = useRef<AbortController | null>(null);

  const bestKey = (i: number) => (keyPrefix ? `${keyPrefix}:${i}` : `${course}:${i}`) + (SECS === SECONDS ? "" : `:${SECS}`);
  const readBest = (i: number) => {
    try {
      const b = JSON.parse(localStorage.getItem(BEST) || "{}") as Record<string, number>;
      setBest(typeof b[bestKey(i)] === "number" ? b[bestKey(i)]! : null);
    } catch {
      setBest(null);
    }
  };

  useEffect(() => {
    const i = startAt !== undefined && startAt >= 0 && startAt < list.length ? startAt : Math.floor(Math.random() * list.length);
    setN(i);
    readBest(i);
    return () => {
      cancelRef.current();
      speakCtl.current?.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [course, list.length, startAt]);
  useEffect(() => readBest(n), [len]); // eslint-disable-line react-hooks/exhaustive-deps

  const p = list[n]!;

  const reset = () => {
    setReport(null);
    setText("");
    setNote("");
    setTwistShown(false);
    setQuiet(false);
    setStuck(false);
    setCopied(false);
    setSelfRate(null);
  };

  const start = () => {
    cancelRef.current();
    speakCtl.current?.abort();
    reset();
    setPhase("prep");
    setLeft(PREP);
    let k = PREP;
    const id = setInterval(() => {
      k--;
      setLeft(k);
      if (k <= 0) {
        clearInterval(id);
        talk();
      }
    }, 1000);
    cancelRef.current = () => clearInterval(id);
    finishRef.current = () => {
      clearInterval(id);
      talk();
    };
  };

  const talk = () => {
    cancelRef.current();
    chime();
    setPhase("talk");
    setLeft(SECS);
    const began = performance.now();
    let over = false;
    let kept = ""; // everything finished in earlier rounds
    let round = ""; // this round: finals, or the unfinished reading if that's all there is
    let lastWords = performance.now();
    let rounds = 0;
    let live: SR | null = null;
    let endWait: (() => void) | null = null;
    let denied = false;
    const R = ((window as unknown as { SpeechRecognition?: new () => SR }).SpeechRecognition || (window as unknown as { webkitSpeechRecognition?: new () => SR }).webkitSpeechRecognition) as (new () => SR) | undefined;
    const usable = !!R && canRecognise();
    if (!usable) {
      setMic("off");
      setNote(t.noMic);
    }
    const show = () => setText(`${kept} ${round}`.trim());

    // One utterance at a time, back to back (18 Dec, the owner's Mac: Safari's continuous mode caught 4 words in a
    // minute). Each round ends on a pause; the next starts at once. Unfinished readings are kept so nothing is lost.
    const listenRound = () => {
      if (over || !R) return;
      if (++rounds > 80) return;
      const rec = new R();
      live = rec;
      rec.lang = learn === "es" ? "es-ES" : "en-GB";
      rec.continuous = false;
      rec.interimResults = true;
      rec.maxAlternatives = 1;
      rec.onspeechstart = () => setMic("hearing");
      rec.onspeechend = () => setMic("on");
      rec.onresult = (e) => {
        const all = Array.from(e.results);
        const said = all.map((r) => r[0]?.transcript ?? "").join(" ").replace(/\s+/g, " ").trim();
        if (said && said !== round) {
          round = said;
          lastWords = performance.now();
          setQuiet(false);
          show();
        }
      };
      rec.onerror = (e) => {
        if (e.error === "not-allowed" || e.error === "service-not-allowed" || e.error === "audio-capture") {
          denied = true;
          setMic("denied");
          setNote(t.denied);
          live = null;
          rounds = 999; // stop listening; the timer carries on
        }
      };
      rec.onend = () => {
        if (round) kept = `${kept} ${round}`.trim();
        round = "";
        show();
        if (live === rec) live = null;
        if (over) {
          endWait?.();
          return;
        }
        if (rounds < 80) setTimeout(listenRound, 120);
      };
      try {
        rec.start();
        setMic((m) => (m === "denied" ? m : "on"));
      } catch {
        setTimeout(listenRound, 400);
      }
    };
    // Switching away mid-run: stop listening, keep what was said, let the clock run (18 Dec, polish pass).
    let paused = false;
    const onHide = () => {
      if (document.visibilityState === "hidden") {
        if (paused || rounds >= 999) return;
        paused = true;
        rounds = 999;
        try {
          live?.abort();
        } catch {
          /* already stopped */
        }
        setMic("off");
      } else if (paused && !over) {
        // Back again: listen again, from where it stopped.
        paused = false;
        rounds = 0;
        listenRound();
      }
    };
    if (usable) {
      releaseMic();
      document.addEventListener("visibilitychange", onHide);
      window.addEventListener("pagehide", onHide);
      listenRound();
    }
    const unhook = () => {
      document.removeEventListener("visibilitychange", onHide);
      window.removeEventListener("pagehide", onHide);
    };

    const tick = setInterval(() => {
      const secs = Math.max(0, SECS - Math.floor((performance.now() - began) / 1000));
      setLeft(secs);
      // Dead air: a gentle nudge after 3 seconds without new words.
      if (usable && performance.now() - began > 5000 && performance.now() - lastWords > 3000) setQuiet(true);
      if (secs <= SECS / 2) setTwistShown(true);
      // The wave line (20 Dec): up as new words arrive, lower while speech is heard, low while waiting.
      const fresh = performance.now() - lastWords < 450;
      emitMic(!usable ? 0 : fresh ? 0.22 + Math.random() * 0.18 : 0.03 + Math.random() * 0.05);
      if (secs <= 0) (emitMic(0), void finish());
    }, 250);

    const finish = async () => {
      if (over) return;
      over = true;
      unhook();
      clearInterval(tick);
      // Let the last utterance land before scoring.
      if (live) {
        await new Promise<void>((res) => {
          endWait = res;
          setTimeout(res, 1200);
          try {
            live!.stop();
          } catch {
            res();
          }
        });
      }
      if (round) kept = `${kept} ${round}`.trim();
      round = "";
      const said = kept.trim();
      const secs = Math.min(SECS, Math.max(1, (performance.now() - began) / 1000));
      setText(said);
      setMic("off");
      setQuiet(false);
      setPhase("done");
      if (!usable || denied) return;
      const r = score(said, secs, course);
      setReport(r);
      onDone?.();
      if (!r.lowSample) {
        try {
          const b = JSON.parse(localStorage.getItem(BEST) || "{}") as Record<string, number>;
          const k = bestKey(n);
          if (!(b[k]! >= r.words)) {
            b[k] = r.words;
            localStorage.setItem(BEST, JSON.stringify(b));
          }
          setBest(b[k]!);
        } catch {
          /* storage unavailable */
        }
      }
      if (!r.lowSample && takeaway(r) === "strong") ding();
    };
    finishRef.current = () => void finish();
    cancelRef.current = () => {
      over = true;
      unhook();
      clearInterval(tick);
      try {
        live?.abort();
      } catch {
        /* already stopped */
      }
    };
  };

  const next = () => {
    cancelRef.current();
    speakCtl.current?.abort();
    reset();
    setPhase("ready");
    const i = (n + 1 + Math.floor(Math.random() * (list.length - 1))) % list.length;
    setN(i);
    readBest(i);
  };

  const hear = (s: string) => {
    speakCtl.current?.abort();
    const c = new AbortController();
    speakCtl.current = c;
    void speak(s, { lang: learn, voice: "a", flavour: "spain", rate: 1, signal: c.signal }).catch(() => {});
  };

  const copy = async () => {
    if (!report) return;
    const used = report.links.filter((l) => l.used).map((l) => l.phrase);
    const lines = [
      `${course === "es" ? "60-second hot seat" : "Reto de 60 segundos"}: ${p.prompt}`,
      `${report.words} ${t.words} · ${report.lowSample ? "—" : `${report.wpm} ${t.pace}`}`,
      `${t.heardH}: ${used.length}/${report.links.length}${used.length ? ` (${used.join(", ")})` : ""}`,
      `${t.leaks}: ${report.leaks.reduce((a, l) => a + l.n, 0)}`,
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopied(true);
    } catch {
      /* clipboard blocked */
    }
  };

  const total = phase === "prep" ? PREP : SECS;
  const ring = phase === "prep" || phase === "talk" ? left / total : 1;
  const step = phase === "prep" ? 0 : phase === "talk" ? 1 : phase === "done" ? 2 : -1;
  const lastWords = text.split(/\s+/).filter(Boolean).slice(-15).join(" ");
  const usedN = report ? report.links.filter((l) => l.used).length : 0;
  const leakN = report ? report.leaks.reduce((a, l) => a + l.n, 0) : 0;
  const naturalN = report ? report.natural.reduce((a, l) => a + l.n, 0) : 0;

  return (
    <div className={`hotseat ${phase}`}>
      <ol className="hs-phases" aria-label="Phases">
        {t.phases.map((x, i) => (
          <li key={x} className={i === step ? "on" : i < step ? "past" : ""}>
            {x}
          </li>
        ))}
      </ol>
      <section className={`hs-stage ${phase}`}>
        <div className="hs-clock" aria-live="polite">
          <svg viewBox="0 0 120 120" aria-hidden="true">
            <circle cx="60" cy="60" r="52" className="hs-track" />
            <circle cx="60" cy="60" r="52" className="hs-ring" style={{ strokeDashoffset: `${(1 - ring) * 327}` }} />
          </svg>
          <b>{phase === "prep" || phase === "talk" ? left : SECS}</b>
          <small>{phase === "prep" ? t.phases[0] : phase === "talk" ? t.phases[1] : "s"}</small>
        </div>
        <div className="hs-topic">
          {lead && <p className="hs-lead">{lead}</p>}
          <span className="hs-tag">{t.tag}</span>
          <h2>{p.prompt}</h2>
          {phase === "ready" && <p className="hs-help">{len === SECONDS ? t.intro : t.introQuick}</p>}
          {phase === "ready" && <MicTest first ui={course === "es" ? "en" : "es"} learn={learn} />}

          {phase === "talk" && (
            <div className="hs-livebar">
              {mic === "on" || mic === "hearing" ? <MicWave label={mic === "hearing" ? t.hearing : t.live} /> : <span className={`hs-mic ${mic}`}>{t.timerOnly}</span>}
            </div>
          )}
          {phase === "talk" && twistOn && twistShown && p.twist && (
            <p className="hs-twist">
              <b>{t.twist}</b> {p.twist}
            </p>
          )}
          {phase === "talk" && lastWords && (
            <p className="hs-live" lang={learn}>
              …{lastWords}
            </p>
          )}
          {phase === "talk" && quiet && <p className="hs-nudge">{t.nudge}</p>}

          {(phase === "prep" || phase === "talk") && (
            <details className="hs-stuck" open={stuck} onToggle={(e) => setStuck((e.target as HTMLDetailsElement).open)}>
              <summary>{t.stuck}</summary>
              {p.cues && (
                <p>
                  <b>{t.mention}</b> {p.cues.join(" · ")}
                </p>
              )}
              <p lang={learn}>
                <b>{t.bank}:</b> {LINKS[course].slice(0, 5).join(" · ")}
              </p>
            </details>
          )}

          <div className="hs-actions">
            {(phase === "ready" || phase === "done") && (
              <button className="btn" onClick={start}>
                {phase === "done" ? t.again : t.go}
              </button>
            )}
            {phase === "prep" && (
              <button className="btn" onClick={() => finishRef.current()}>
                {t.speakNow}
              </button>
            )}
            {phase === "talk" && (
              <button className="btn ghost" onClick={() => finishRef.current()}>
                {t.stop}
              </button>
            )}
            {(phase === "ready" || phase === "done") && (
              <button className="btn ghost" onClick={next}>
                {t.another}
              </button>
            )}
            {phase === "ready" && (
              <span className="hs-len" role="radiogroup">
                {[20, SECONDS].map((x) => (
                  <button key={x} role="radio" aria-checked={len === x} className={`rp-chip small ${len === x ? "on" : ""}`} onClick={() => setLen(x)}>
                    {x === 20 ? t.quick : t.full}
                  </button>
                ))}
              </span>
            )}
            {phase === "ready" && p.twist && (
              <label className="hs-toggle">
                <input type="checkbox" checked={twistOn} onChange={(e) => setTwistOn(e.target.checked)} /> ⚡ {t.twistT} <small>({t.twistHelp})</small>
              </label>
            )}
          </div>
          {note && <p className="hs-note">{note}</p>}
        </div>
      </section>

      {phase === "done" && !report && (
        <section className="hs-report">
          <h3 className="hs-debrief-h">{t.debrief}</h3>
          <p className="hs-take">{t.self}</p>
          <div className="hs-actions">
            {t.selfOpts.map((o, i) => (
              <button key={o} className={`btn ${selfRate === i ? "" : "ghost"}`} onClick={() => setSelfRate(i)}>
                {o}
              </button>
            ))}
          </div>
          {p.model && <div className="hs-model">
            <h3>{t.model}</h3>
            <p lang={learn}>{p.model}</p>
            <button className="btn ghost" onClick={() => hear(p.model)}>
              {t.hear}
            </button>
          </div>}
        </section>
      )}

      {report && (
        <section className="hs-report">
          <h3 className="hs-debrief-h">{t.debrief}</h3>
          <p className={`hs-take ${takeaway(report)}`}>{takeaway(report) === "low" ? t.take.low(report.words) : t.take[takeaway(report) as Exclude<ReturnType<typeof takeaway>, "low">]}</p>
          {!report.lowSample && (
            <div className="hs-stats">
              <div>
                <b>{report.words}</b>
                <span>{t.words}</span>
                {best !== null && (
                  <small>
                    {best} · {t.best}
                  </small>
                )}
              </div>
              <div className={`hs-pace ${report.pace}`}>
                <b>{report.wpm}</b>
                <span>{t.pace}</span>
                <small>{t.target(PACE_BAND[0], PACE_BAND[1])}</small>
              </div>
              <div>
                <b>
                  {usedN}/{report.links.length}
                </b>
                <span>{t.links}</span>
              </div>
              <div className={leakN ? "warn" : "clean"}>
                <b>{leakN}</b>
                <span>{t.leaks}</span>
                {naturalN > 0 && (
                  <small>
                    {naturalN} {t.natural} ✓
                  </small>
                )}
              </div>
            </div>
          )}
          {phrases && phrases.length > 0 && text && (
            <p className="hs-phrases">
              <b>{t.yourPhrases}:</b>{" "}
              {phrases.map((x) => {
                const on = catchable([{ text }], x);
                return (
                  <span key={x} lang={learn} className={on ? "on" : ""}>
                    {on ? "✓" : "○"} {x}
                  </span>
                );
              })}
            </p>
          )}
          {text && (
            <details className="hs-heardline">
              <summary>
                <b>{t.heard}:</b>{" "}
                <span lang={learn}>
                  «{text.split(/\s+/).slice(0, 30).join(" ")}
                  {text.split(/\s+/).length > 30 ? "…" : ""}»
                </span>
              </summary>
              {text.split(/\s+/).length > 30 && <p lang={learn}>«{text}»</p>}
            </details>
          )}
          {!report.lowSample && (
            <>
              <h3>
                {t.heardH} ({usedN}/{report.links.length})
              </h3>
              <div className="hs-chips" lang={learn}>
                {report.links
                  .filter((l) => l.used)
                  .map((l) => (
                    <span key={l.phrase} className="on">
                      ✓ {l.phrase}
                    </span>
                  ))}
              </div>
              <h3>{t.tryNext}</h3>
              <div className="hs-chips dim" lang={learn}>
                {report.links
                  .filter((l) => !l.used)
                  .map((l) => (
                    <span key={l.phrase}>{l.phrase}</span>
                  ))}
              </div>
              {leakN > 0 && (
                <>
                  <h3>{t.leaks}</h3>
                  <div className="hs-chips">
                    {report.leaks.map((f) => (
                      <span key={f.phrase} className="warn">
                        {f.phrase} ×{f.n}
                      </span>
                    ))}
                  </div>
                  <p className="hs-help">{t.leakTip}</p>
                </>
              )}
            </>
          )}
          {p.model && <div className="hs-model">
            <h3>{t.upgrade}</h3>
            <p className="hs-opener" lang={learn}>
              {opener(p.model)}
            </p>
            <details>
              <summary>{t.model}</summary>
              <p lang={learn}>{p.model}</p>
            </details>
            <button className="btn ghost" onClick={() => hear(p.model)}>
              {t.hear}
            </button>
          </div>}
          {!report.lowSample && (
            <div className="hs-actions">
              <button className="btn ghost" onClick={() => void copy()}>
                {copied ? `✓ ${t.copied}` : t.copy}
              </button>
            </div>
          )}
        </section>
      )}
      {phase === "done" && <PathNext course={course} />}
      <p className="hs-small">{t.note}</p>
    </div>
  );
}
