"use client";
/**
 * The player for the English → Spanish track (lib/spanish.ts). The Guide speaks English; you answer in Spanish, out
 * loud; the phone listens in Spanish (es-ES), scores the words and names any trap; then you hear the Spanish said
 * properly. Below 60, you hear it slower and say it once more. Without speech recognition (some browsers), you grade
 * yourself after hearing the model. Your voice stays on the phone; only scores are kept, on this device.
 */
import { useEffect, useRef, useState } from "react";
import type { EsLesson, EsPrompt, EsResult } from "@/lib/spanish";
import { feedbackEs, gradeEs, type EsAttempt } from "@/lib/spanish";
import { audioSession, canRecognise, listen, releaseMic } from "@/lib/listen";
import { chime, speak, wait } from "@/lib/audio";
import VoicePicker from "./VoicePicker";

const KEY = "loopdeck.es.attempts";
type Row = { id: string; cue: string; result: EsResult | null; self?: number };

function saveAttempt(a: EsAttempt) {
  try {
    const all = JSON.parse(localStorage.getItem(KEY) || "[]") as EsAttempt[];
    localStorage.setItem(KEY, JSON.stringify([...all, a].slice(-2000)));
  } catch {
    /* private mode */
  }
}
export function loadEsAttempts(): EsAttempt[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]") as EsAttempt[];
  } catch {
    return [];
  }
}

export default function SpanishPlayer({ lesson }: { lesson: EsLesson }) {
  const [running, setRunning] = useState(false);
  const [line, setLine] = useState<{ en?: string; es?: string } | null>(null);
  const [rows, setRows] = useState<Row[]>([]);
  const [status, setStatus] = useState("");
  const [selfGrade, setSelfGrade] = useState<((n: number) => void) | null>(null);
  const [done, setDone] = useState(false);
  const ctl = useRef<AbortController | null>(null);
  const [speed, setSpeed] = useState(0.85);

  useEffect(() => () => ctl.current?.abort(), []);

  const say = async (text: string, lang: "en" | "es", signal: AbortSignal, rate = speed) => {
    setLine(lang === "en" ? { en: text } : { es: text });
    await speak(text, { lang, voice: lang === "en" ? "guide" : "a", flavour: "spain", rate, signal });
    await wait(250, signal);
  };

  const askSelf = () =>
    new Promise<number>((resolve) => {
      setSelfGrade(() => (n: number) => {
        setSelfGrade(null);
        resolve(n);
      });
    });

  const turn = async (p: EsPrompt, signal: AbortSignal) => {
    if (p.tip) await say(p.tip, "en", signal);
    await say(p.cue, "en", signal);
    const recognise = canRecognise();
    let result: EsResult | null = null;
    for (let attempt = 0; attempt < 2; attempt++) {
      if (recognise) {
        setStatus("🎙️ Say it in Spanish…");
        audioSession("play-and-record");
        chime();
        const heard = await listen({ ms: ((p.think ?? 4) + 6) * 1000, signal, lang: "es-ES" });
        audioSession("playback");
        setStatus("");
        if (heard.error === "not-allowed") {
          setStatus("The microphone is blocked. Allow it in your browser settings, or grade yourself.");
        }
        const r = gradeEs(p, [heard.text, ...heard.alts]);
        if (!result || r.score > result.score) result = r;
        setRows((xs) => [...xs.filter((x) => x.id !== p.id), { id: p.id, cue: p.cue, result }]);
        await say(feedbackEs(r), "en", signal, 1.05);
        await say(r.target, "es", signal, r.score < 60 ? 0.85 : speed);
        if (r.score >= 60) break;
        if (attempt === 0) await say("Now you, once more.", "en", signal);
      } else {
        setStatus("Say it out loud, then listen.");
        await wait(((p.think ?? 4) + 3) * 1000, signal);
        await say(p.answers[0]!, "es", signal);
        setStatus("How did yours sound?");
        const n = await askSelf();
        setStatus("");
        setRows((xs) => [...xs.filter((x) => x.id !== p.id), { id: p.id, cue: p.cue, result: null, self: n }]);
        saveAttempt({ lessonId: lesson.id, promptId: p.id, score: n, at: new Date().toISOString(), traps: [] });
        return;
      }
    }
    if (result) saveAttempt({ lessonId: lesson.id, promptId: p.id, score: result.score, at: new Date().toISOString(), traps: result.traps.map((t) => t.tag) });
  };

  const start = async () => {
    ctl.current?.abort();
    const c = new AbortController();
    ctl.current = c;
    setRunning(true);
    setDone(false);
    setRows([]);
    try {
      for (const seg of lesson.segments) {
        if (c.signal.aborted) break;
        if (seg.kind === "say") await say(seg.text, seg.lang, c.signal);
        else await turn(seg, c.signal);
      }
      if (!c.signal.aborted) setDone(true);
    } catch {
      /* stopped */
    } finally {
      releaseMic();
      setRunning(false);
      setStatus("");
      setLine(null);
    }
  };
  const stop = () => {
    ctl.current?.abort();
    if (typeof speechSynthesis !== "undefined") speechSynthesis.cancel();
  };

  const scored = rows.map((r) => r.result?.score ?? r.self ?? 0);
  const avg = scored.length ? Math.round(scored.reduce((a, b) => a + b, 0) / scored.length) : null;
  return (
    <div lang="en">
      <div className="row" style={{ alignItems: "center", gap: 12 }}>
        {running ? (
          <button className="btn" onClick={stop}>
            ■ Stop
          </button>
        ) : (
          <button className="btn" onClick={() => void start()}>
            ▶ {rows.length ? "Start again" : "Start"}
          </button>
        )}
        <VoicePicker lang="es" role="model" label="Spanish voice" auto="Automatic" sample="Hola, ¿qué tal?" />
        <VoicePicker lang="en" role="guide" label="Guide's voice" auto="Automatic" sample="Hello, I'm your guide." />
        <label className="note">
          Speed{" "}
          <select value={speed} onChange={(e) => setSpeed(Number(e.target.value))}>
            <option value={0.85}>0.85×</option>
            <option value={1}>1×</option>
            <option value={1.15}>1.15×</option>
          </select>
        </label>
      </div>
      {!running && !rows.length && <p className="note">Headphones on. Press Start, listen, and answer out loud in Spanish. Your voice is checked on this phone and never leaves it.</p>}
      {line && (
        <section className="card" aria-live="polite">
          {line.en && <p style={{ fontSize: 20, margin: 0 }}>{line.en}</p>}
          {line.es && (
            <p lang="es" style={{ fontSize: 24, margin: 0, fontWeight: 700 }}>
              {line.es}
            </p>
          )}
        </section>
      )}
      {status && <p className="flag">{status}</p>}
      {selfGrade && (
        <div className="row">
          <button className="btn" onClick={() => selfGrade(90)}>
            Nailed it
          </button>
          <button className="btn ghost" onClick={() => selfGrade(70)}>
            Almost
          </button>
          <button className="btn ghost" onClick={() => selfGrade(40)}>
            Again
          </button>
        </div>
      )}
      {done && avg !== null && (
        <section className="card">
          <strong className="bigstat">{avg}%</strong>
          <p>
            Lesson done. {avg >= 80 ? "Excellent." : avg >= 60 ? "Good work: do it again tomorrow and watch it climb." : "A solid start: the second time is always easier."}
          </p>
        </section>
      )}
      {rows.length > 0 && (
        <section className="card">
          {rows.map((r) => (
            <div key={r.id} className="seg">
              <div>
                <div>{r.cue}</div>
                {r.result && (
                  <small lang="es">
                    {r.result.words.map((w, i) => (
                      <span key={i} style={{ color: w.status === "ok" ? "var(--ok)" : w.status === "near" ? "var(--near)" : "var(--bad)" }}>
                        {w.word}{" "}
                      </span>
                    ))}
                  </small>
                )}
                {r.result?.heard && <small className="note"> · heard: «{r.result.heard}»</small>}
                {r.result?.traps.map((t) => (
                  <small key={t.tag} className="flag" style={{ display: "block" }}>
                    ⚠ {t.fix}
                  </small>
                ))}
              </div>
              <strong>{r.result ? `${r.result.score}%` : r.self ? `${r.self}%` : ""}</strong>
            </div>
          ))}
        </section>
      )}
    </div>
  );
}
