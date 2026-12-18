"use client";

import { useEffect, useRef, useState } from "react";
import { HOT_PROMPTS, score, type Course, type HotReport } from "@/lib/hotseat";
import { canRecognise } from "@/lib/listen";
import { ding, speak } from "@/lib/audio";

type SR = { lang: string; continuous: boolean; interimResults: boolean; maxAlternatives: number; start(): void; abort(): void; onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }> }) => void) | null; onerror: ((e: { error?: string }) => void) | null; onend: (() => void) | null };

const SECONDS = 60;
const BEST = "loopdeck.hotseat";

const T = {
  // The learner's own language: a course of "es" is for English speakers.
  en: {
    tag: "Your topic",
    think: "You get 10 seconds to think, then talk for a full minute. Don't stop: keep going, even if it's messy.",
    go: "🎤 Start: 10 seconds to think",
    thinking: "Think…",
    talk: "Talk! Keep going",
    stop: "Stop early",
    another: "Another topic",
    noMic: "This browser can't listen. Try Chrome, or Safari on an iPhone, and allow the microphone.",
    noHear: "We couldn't hear you. Check the microphone is allowed, then try again.",
    words: "words",
    wpm: "words a minute",
    pace: { slow: "Slow: keep the words coming", steady: "Steady: a good conversational pace", fluent: "Fluent: native-like speed" },
    links: "Joining phrases: the ones you used are lit",
    natural: "Natural fillers you used",
    leaks: "Fillers from the other language",
    leakTip: "Swap them for a Spanish one: bueno, a ver, pues, o sea.",
    clean: "No fillers from English slipped in. 👏",
    model: "One way to say it",
    hear: "🔊 Hear it",
    again: "↻ Same topic again",
    heard: "What the phone heard",
    best: "Your best on this phone",
    note: "Loop Deck keeps no recordings of your voice: just your best score, on this phone. The speed and the words heard are the phone's estimate.",
  },
  es: {
    tag: "Tu tema",
    think: "Tienes 10 segundos para pensar y luego hablas un minuto entero. No pares: sigue aunque salga desordenado.",
    go: "🎤 Empezar: 10 segundos para pensar",
    thinking: "Piensa…",
    talk: "¡Habla! No pares",
    stop: "Parar ya",
    another: "Otro tema",
    noMic: "Este navegador no puede escuchar. Prueba con Chrome, o Safari en un iPhone, y permite el micrófono.",
    noHear: "No te hemos oído. Comprueba que el micrófono está permitido y vuelve a probar.",
    words: "palabras",
    wpm: "palabras por minuto",
    pace: { slow: "Lento: que no paren las palabras", steady: "Constante: buen ritmo de conversación", fluent: "Fluido: velocidad de nativo" },
    links: "Conectores: se iluminan los que usaste",
    natural: "Muletillas naturales que usaste",
    leaks: "Muletillas del español",
    leakTip: "Cámbialas por una inglesa: well, I mean, you know.",
    clean: "No se te coló ninguna muletilla del español. 👏",
    model: "Una forma de decirlo",
    hear: "🔊 Escúchalo",
    again: "↻ El mismo tema otra vez",
    heard: "Lo que ha oído el móvil",
    best: "Tu mejor marca en este móvil",
    note: "Loop Deck no guarda grabaciones de tu voz: solo tu mejor marca, en este móvil. La velocidad y las palabras oídas son una estimación del móvil.",
  },
};

/** The 60-second hot seat (18 Dec): a topic, ten seconds to think, a minute of talking, then the report. */
export default function HotSeat({ course }: { course: Course }) {
  const learn = course === "es" ? "es" : "en";
  const t = T[course === "es" ? "en" : "es"];
  const list = HOT_PROMPTS[course];
  const [n, setN] = useState(0);
  const [phase, setPhase] = useState<"ready" | "think" | "talk" | "done">("ready");
  const [left, setLeft] = useState(SECONDS);
  const [text, setText] = useState("");
  const [report, setReport] = useState<HotReport | null>(null);
  const [note, setNote] = useState("");
  const [best, setBest] = useState<number | null>(null);
  const stopRef = useRef<() => void>(() => {});
  const speakCtl = useRef<AbortController | null>(null);

  useEffect(() => {
    setN(Math.floor(Math.random() * list.length));
    try {
      const b = JSON.parse(localStorage.getItem(BEST) || "{}") as Record<string, number>;
      if (typeof b[course] === "number") setBest(b[course]!);
    } catch {
      /* storage unavailable */
    }
    return () => stopRef.current();
  }, [course, list.length]);

  const p = list[n]!;

  const start = () => {
    if (!canRecognise()) return setNote(t.noMic);
    setNote("");
    setReport(null);
    setText("");
    setPhase("think");
    setLeft(10);
    let thinkLeft = 10;
    const thinkTimer = setInterval(() => {
      thinkLeft--;
      setLeft(thinkLeft);
      if (thinkLeft <= 0) {
        clearInterval(thinkTimer);
        talk();
      }
    }, 1000);
    stopRef.current = () => clearInterval(thinkTimer);
  };

  const talk = () => {
    const R = ((window as unknown as { SpeechRecognition?: new () => SR }).SpeechRecognition || (window as unknown as { webkitSpeechRecognition?: new () => SR }).webkitSpeechRecognition) as (new () => SR) | undefined;
    if (!R) return setNote(t.noMic);
    ding();
    setPhase("talk");
    setLeft(SECONDS);
    const began = performance.now();
    let kept = ""; // finished chunks from earlier sessions (the browser stops listening now and then; we restart)
    let now = "";
    let over = false;
    let sr: SR;
    const open = () => {
      sr = new R();
      sr.lang = learn === "es" ? "es-ES" : "en-GB";
      sr.continuous = true;
      sr.interimResults = true;
      sr.maxAlternatives = 1;
      sr.onresult = (e) => {
        let s = "";
        for (let i = 0; i < e.results.length; i++) s += " " + e.results[i]![0]!.transcript;
        now = s.trim();
        setText(`${kept} ${now}`.trim());
      };
      sr.onerror = (e) => {
        if (e.error === "not-allowed" || e.error === "service-not-allowed") {
          setNote(t.noMic);
          finish();
        }
      };
      sr.onend = () => {
        if (over) return;
        kept = `${kept} ${now}`.trim();
        now = "";
        try {
          open();
        } catch {
          finish();
        }
      };
      sr.start();
    };
    const tick = setInterval(() => {
      const secs = Math.max(0, SECONDS - Math.round((performance.now() - began) / 1000));
      setLeft(secs);
      if (secs <= 0) finish();
    }, 250);
    const finish = () => {
      if (over) return;
      over = true;
      clearInterval(tick);
      try {
        sr.abort();
      } catch {
        /* already stopped */
      }
      const said = `${kept} ${now}`.trim();
      const secs = Math.min(SECONDS, Math.max(1, (performance.now() - began) / 1000));
      setText(said);
      setPhase("done");
      if (!said) {
        setNote(t.noHear);
        return;
      }
      const r = score(said, secs, course);
      setReport(r);
      try {
        const b = JSON.parse(localStorage.getItem(BEST) || "{}") as Record<string, number>;
        if (!(b[course]! >= r.words)) {
          b[course] = r.words;
          localStorage.setItem(BEST, JSON.stringify(b));
          setBest(r.words);
        }
      } catch {
        /* storage unavailable */
      }
    };
    stopRef.current = finish;
    open();
  };

  const next = () => {
    stopRef.current();
    setPhase("ready");
    setReport(null);
    setText("");
    setNote("");
    setN((x) => (x + 1 + Math.floor(Math.random() * (list.length - 1))) % list.length);
  };

  const hear = () => {
    speakCtl.current?.abort();
    const c = new AbortController();
    speakCtl.current = c;
    void speak(p.model, { lang: learn, voice: "a", flavour: "spain", rate: 1, signal: c.signal }).catch(() => {});
  };

  const ring = phase === "think" ? left / 10 : phase === "talk" ? left / SECONDS : 1;

  return (
    <div className="hotseat">
      <section className={`hs-stage ${phase}`}>
        <div className="hs-clock" aria-live="polite">
          <svg viewBox="0 0 120 120" aria-hidden="true">
            <circle cx="60" cy="60" r="52" className="hs-track" />
            <circle cx="60" cy="60" r="52" className="hs-ring" style={{ strokeDashoffset: `${(1 - ring) * 327}` }} />
          </svg>
          <b>{phase === "ready" || phase === "done" ? "60" : left}</b>
          <small>{phase === "think" ? t.thinking : phase === "talk" ? t.talk : "s"}</small>
        </div>
        <div className="hs-topic">
          <span className="hs-tag">{t.tag}</span>
          <h2>{p.prompt}</h2>
          {phase === "ready" && <p className="hs-help">{t.think}</p>}
          <div className="hs-actions">
            {(phase === "ready" || phase === "done") && (
              <button className="btn" onClick={start}>
                {phase === "done" ? t.again : t.go}
              </button>
            )}
            {(phase === "think" || phase === "talk") && (
              <button className="btn ghost" onClick={() => stopRef.current()}>
                ■ {t.stop}
              </button>
            )}
            {phase !== "think" && phase !== "talk" && (
              <button className="btn ghost" onClick={next}>
                ↻ {t.another}
              </button>
            )}
          </div>
          {note && <p className="hs-note">{note}</p>}
          {phase === "talk" && text && <p className="hs-live">{text}</p>}
        </div>
      </section>

      {report && (
        <section className="hs-report">
          <div className="hs-stats">
            <div>
              <b>{report.words}</b>
              <span>{t.words}</span>
            </div>
            <div>
              <b>{report.wpm}</b>
              <span>{t.wpm}</span>
            </div>
            <div className={`hs-pace ${report.pace}`}>
              <span>{t.pace[report.pace]}</span>
            </div>
            {best !== null && (
              <div>
                <b>{best}</b>
                <span>{t.best}</span>
              </div>
            )}
          </div>
          <h3>{t.links}</h3>
          <div className="hs-chips">
            {report.links.map((l) => (
              <span key={l.phrase} className={l.used ? "on" : ""}>
                {l.used ? "✓ " : ""}
                {l.phrase}
              </span>
            ))}
          </div>
          {report.natural.length > 0 && (
            <>
              <h3>{t.natural}</h3>
              <div className="hs-chips">
                {report.natural.map((f) => (
                  <span key={f.phrase} className="on soft">
                    {f.phrase} ×{f.n}
                  </span>
                ))}
              </div>
            </>
          )}
          <h3>{t.leaks}</h3>
          {report.leaks.length ? (
            <>
              <div className="hs-chips">
                {report.leaks.map((f) => (
                  <span key={f.phrase} className="warn">
                    {f.phrase} ×{f.n}
                  </span>
                ))}
              </div>
              <p className="hs-help">{t.leakTip}</p>
            </>
          ) : (
            <p className="hs-help">{t.clean}</p>
          )}
          <details className="hs-heard">
            <summary>{t.heard}</summary>
            <p>{text}</p>
          </details>
          <div className="hs-model">
            <h3>{t.model}</h3>
            <p lang={learn}>{p.model}</p>
            <button className="btn ghost" onClick={hear}>
              {t.hear}
            </button>
          </div>
        </section>
      )}
      <p className="hs-small">{t.note}</p>
    </div>
  );
}
