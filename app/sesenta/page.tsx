"use client";
/**
 * 60 seconds, no prep (17 Dec): rapid-fire B1–B2 sentences. Tap Speak, say it, it moves on by itself after a beat; when
 * the minute's up you see how many you got and the ones to look at. ?c=es for the Spanish course.
 */
import { useEffect, useRef, useState } from "react";
import { chime, ding } from "@/lib/audio";
import { canRecognise, listen } from "@/lib/listen";
import { spokenMatch } from "@/lib/wordbank";
import { quickRound, type QuickItem } from "@/lib/quickdrill";

export default function Sesenta() {
  const [course, setCourse] = useState<"en" | "es" | null>(null);
  const [items, setItems] = useState<QuickItem[]>([]);
  const [i, setI] = useState(0);
  const [left, setLeft] = useState(60);
  const [phase, setPhase] = useState<"ready" | "on" | "done">("ready");
  const [busy, setBusy] = useState(false);
  const [flash, setFlash] = useState<null | { ok: boolean; answer: string }>(null);
  const [log, setLog] = useState<{ cue: string; answer: string; ok: boolean }[]>([]);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  useEffect(() => {
    const c = new URLSearchParams(location.search).get("c") === "es" ? "es" : "en";
    setCourse(c);
    setItems(quickRound(c));
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, []);
  if (!course) return null;
  const es = course === "en"; // English course: Spanish labels
  const it = items[i % Math.max(1, items.length)];
  const start = () => {
    setPhase("on");
    setLeft(60);
    timer.current = setInterval(() => {
      setLeft((s) => {
        if (s <= 1) {
          if (timer.current) clearInterval(timer.current);
          setPhase("done");
          return 0;
        }
        return s - 1;
      });
    }, 1000);
  };
  const speakNow = async () => {
    if (!it || busy) return;
    setBusy(true);
    chime();
    const h = await listen({ ms: 6000, signal: new AbortController().signal, lang: course === "en" ? "en-GB" : "es-ES", expect: it.answers[0]!.split(/\s+/).length }).catch(() => null);
    const heard = h?.text.trim() ?? "";
    const ok = !!heard && Math.max(...it.answers.map((a) => spokenMatch(heard, a))) >= 0.75;
    if (ok) ding();
    setFlash({ ok, answer: it.answers[0]! });
    setLog((l) => [...l, { cue: it.cue, answer: it.answers[0]!, ok }]);
    setTimeout(() => {
      setFlash(null);
      setI((n) => n + 1);
      setBusy(false);
    }, 1200);
  };
  const right = log.filter((x) => x.ok).length;
  return (
    <div lang={es ? "es" : "en"}>
      <header className="lhero" style={{ ["--c" as string]: "#f59e0b" }}>
        <a className="lhero-back" href={course === "es" ? "/spanish" : "/"}>
          ← {es ? "Inicio" : "Spanish"}
        </a>
        <div className="lhero-main">
          <span className="lhero-icon" aria-hidden="true">
            ⚡
          </span>
          <div>
            <div className="lhero-kicker">
              <span>B1–B2</span>
              <span>{es ? "Sin preparación" : "No prep"}</span>
            </div>
            <h1>{es ? "60 segundos" : "60 seconds"}</h1>
            <p>{es ? "Frases rápidas de los trucos de nivel intermedio: ganar tiempo, quejarte con educación, cambiar planes, contar historias. Di todas las que puedas en un minuto." : "Rapid-fire sentences from the intermediate hacks: buying time, polite pushback, changing plans, telling stories. Say as many as you can in a minute."}</p>
          </div>
        </div>
      </header>
      {!canRecognise() && <p className="flag">{es ? "Este navegador no puede oírte: ábrelo en Chrome o Safari." : "This browser can't hear you: open it in Chrome or Safari."}</p>}
      {phase === "ready" && (
        <button className="earcheck-bar" onClick={start}>
          <span>⚡ {es ? "Empezar el minuto" : "Start the minute"}</span>
        </button>
      )}
      {phase === "on" && it && (
        <section className="quick card">
          <div className="quick-top">
            <span className="quick-clock" aria-live="polite">
              ⏱️ {left}s
            </span>
            <span>✓ {right}</span>
          </div>
          <p className="quick-cue" lang={es ? "es" : "en"}>
            {it.cue}
          </p>
          {flash ? (
            <p className={flash.ok ? "earcheck-ok" : "earcheck-bad"} role="status">
              {flash.ok ? "✓ " : "→ "}
              <span lang={course}>{flash.answer}</span>
            </p>
          ) : (
            <button className="btn big-step" onClick={() => void speakNow()} disabled={busy}>
              {busy ? (es ? "Te escucho…" : "Listening…") : es ? "🎙️ Hablar" : "🎙️ Speak"}
            </button>
          )}
          <button className="btn ghost" onClick={() => (setLog((l) => [...l, { cue: it.cue, answer: it.answers[0]!, ok: false }]), setI((n) => n + 1))} disabled={busy}>
            {es ? "Pasar →" : "Skip →"}
          </button>
        </section>
      )}
      {phase === "done" && (
        <section className="quick card">
          <h2>
            ⚡ {right} / {log.length}
          </h2>
          <p>{es ? "Las que conviene repasar:" : "The ones to look at:"}</p>
          <ul className="quick-miss">
            {log
              .filter((x) => !x.ok)
              .slice(0, 6)
              .map((x, n) => (
                <li key={n}>
                  <span>{x.cue}</span> → <b lang={course}>{x.answer}</b>
                </li>
              ))}
          </ul>
          <button className="earcheck-bar" onClick={() => (setItems(quickRound(course)), setI(0), setLog([]), setPhase("ready"))}>
            <span>↺ {es ? "Otro minuto" : "Another minute"}</span>
          </button>
        </section>
      )}
    </div>
  );
}
