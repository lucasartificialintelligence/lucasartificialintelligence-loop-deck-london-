"use client";
/**
 * 60 seconds, no prep (17 Dec): rapid-fire B1–B2 sentences. Tap Speak, say it, it moves on by itself after a beat; when
 * the minute's up you see how many you got and the ones to look at. ?c=es for the Spanish course.
 * Cold start (26 Dec, late, Gemini): every hack mixed, no warning of the topic, the mic opens by itself and there are
 * 4 seconds to answer. Misses from either mode go to the review queue.
 */
import { useEffect, useRef, useState } from "react";
import { chime, ding } from "@/lib/audio";
import { canRecognise, listen } from "@/lib/listen";
import { spokenMatch } from "@/lib/wordbank";
import { quickRound, type QuickItem } from "@/lib/quickdrill";
import { addCards } from "@/lib/review";
import { BEST_KEY, challengeLink, readChallenge, recordBest, weekId, weekLabel, weekSeed, type Bests } from "@/lib/weekly-challenge";
import ShareResult from "@/components/ShareResult";
import "@/styles/feat-cold.css";

const COLD_KEY = "loopdeck.cold-start";
const COLD_MS = 4000;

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
  const [cold, setCold] = useState(false);
  const [tick, setTick] = useState(0);
  // 27 Dec: the weekly challenge (same set for everyone this week) and a friend's score to beat.
  const [week, setWeek] = useState(false);
  const [friend, setFriend] = useState<{ n: number; week: string } | null>(null);
  const [best, setBest] = useState<{ best: number; beat: boolean } | null>(null);
  const thisWeek = weekId();
  useEffect(() => {
    const c = new URLSearchParams(location.search).get("c") === "es" ? "es" : "en";
    setCourse(c);
    let k = false;
    try {
      k = localStorage.getItem(COLD_KEY) === "1";
    } catch {
      /* private mode */
    }
    const q = new URLSearchParams(location.search);
    const wk = q.get("semana") === "1";
    setFriend(readChallenge(q));
    setWeek(wk);
    if (wk) k = false;
    setCold(k);
    setItems(wk ? quickRound(c, 20, weekSeed(weekId(), c)) : quickRound(c, 20, Date.now(), k));
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, []);
  // Cold start: the mic opens by itself for every new sentence, with a 4-second countdown.
  useEffect(() => {
    if (!cold || phase !== "on" || busy || flash) return;
    const t = setTimeout(() => void speakRef.current?.(), 350);
    return () => clearTimeout(t);
  }, [cold, phase, i, busy, flash]);
  useEffect(() => {
    if (!cold || !busy) return setTick(0);
    const t0 = Date.now();
    const iv = setInterval(() => setTick(Math.max(0, Math.ceil((COLD_MS - (Date.now() - t0)) / 1000))), 200);
    setTick(COLD_MS / 1000);
    return () => clearInterval(iv);
  }, [cold, busy, i]);
  useEffect(() => {
    if (phase !== "done" || !course || !week) return;
    const score = log.filter((x) => x.ok).length;
    try {
      const old = JSON.parse(localStorage.getItem(BEST_KEY) || "{}") as Bests;
      const r = recordBest(old && typeof old === "object" ? old : {}, `${thisWeek}|${course}`, score);
      localStorage.setItem(BEST_KEY, JSON.stringify(r.bests));
      setBest({ best: r.best, beat: r.beat });
    } catch {
      setBest(null);
    }
  }, [phase]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (phase !== "done" || !course) return;
    addCards(log.filter((x) => !x.ok).map((x) => ({ course, prompt: x.cue, model: x.answer, from: course === "en" ? "60 segundos" : "60 seconds", href: course === "es" ? "/sesenta?c=es" : "/sesenta", src: "quick" as const })));
  }, [phase]); // eslint-disable-line react-hooks/exhaustive-deps
  const speakRef = useRef<(() => Promise<void>) | null>(null);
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
    const h = await listen({ ms: cold ? COLD_MS : 6000, signal: new AbortController().signal, lang: course === "en" ? "en-GB" : "es-ES", expect: it.answers[0]!.split(/\s+/).length }).catch(() => null);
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
  speakRef.current = speakNow;
  const pickMode = (m: "normal" | "cold" | "week") => {
    setCold(m === "cold");
    setWeek(m === "week");
    setItems(m === "week" ? quickRound(course, 20, weekSeed(thisWeek, course)) : quickRound(course, 20, Date.now(), m === "cold"));
    try {
      if (m !== "week") localStorage.setItem(COLD_KEY, m === "cold" ? "1" : "0");
    } catch {
      /* private mode */
    }
  };
  const mode: "normal" | "cold" | "week" = week ? "week" : cold ? "cold" : "normal";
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
              <span>{week ? weekLabel(thisWeek, es ? "es" : "en") : cold ? (es ? "Todo el curso" : "Whole course") : "B1–B2"}</span>
              <span>{week ? (es ? "Reto de la semana" : "Weekly challenge") : cold ? (es ? "En frío" : "Cold start") : es ? "Sin preparación" : "No prep"}</span>
            </div>
            <h1>{es ? "60 segundos" : "60 seconds"}</h1>
            <p>
              {week
                ? es
                  ? "Las mismas frases para todo el mundo esta semana. Di todas las que puedas en un minuto, comparte tu número y reta a un amigo."
                  : "The same sentences for everyone this week. Say as many as you can in a minute, share your number and challenge a friend."
                : cold
                ? es
                  ? "Frases de todo el curso, mezcladas y sin aviso. El micro se abre solo: tienes 4 segundos para cada una. Di todas las que puedas en un minuto."
                  : "Sentences from the whole course, mixed and unannounced. The mic opens by itself: you have 4 seconds for each. Say as many as you can in a minute."
                : es
                  ? "Frases rápidas del nivel intermedio: ganar tiempo, quejarte con educación, cambiar planes, contar historias. Di todas las que puedas en un minuto."
                  : "Rapid-fire sentences from the intermediate lessons: buying time, polite pushback, changing plans, telling stories. Say as many as you can in a minute."}
            </p>
          </div>
        </div>
      </header>
      {!canRecognise() && <p className="flag">{es ? "Este navegador no puede oírte: ábrelo en Chrome o Safari." : "This browser can't hear you: open it in Chrome or Safari."}</p>}
      {phase === "ready" && (
        <div className="cold-pick" role="group" aria-label={es ? "Modo" : "Mode"}>
          <button className={`cold-mode${mode === "normal" ? " on" : ""}`} aria-pressed={mode === "normal"} onClick={() => pickMode("normal")}>
            <span className="cold-ico" aria-hidden="true">⚡</span>
            <b>{es ? "Normal" : "Normal"}</b>
            <span>{es ? "Frases de nivel intermedio. Tocas Hablar cuando estés listo." : "Intermediate sentences. You tap Speak when you're ready."}</span>
          </button>
          <button className={`cold-mode${mode === "cold" ? " on" : ""}`} aria-pressed={mode === "cold"} onClick={() => pickMode("cold")}>
            <span className="cold-ico" aria-hidden="true">🧊</span>
            <b>{es ? "En frío" : "Cold start"}</b>
            <span>{es ? "Todo el curso mezclado. Sin tema ni pista: el micro se abre solo y tienes 4 segundos." : "The whole course, mixed. No topic, no clue: the mic opens by itself and you have 4 seconds."}</span>
          </button>
          <button className={`cold-mode week${mode === "week" ? " on" : ""}`} aria-pressed={mode === "week"} onClick={() => pickMode("week")}>
            <span className="cold-ico" aria-hidden="true">🏆</span>
            <b>{es ? "Reto de la semana" : "Weekly challenge"}</b>
            <span>{es ? "Las mismas frases para todo el mundo esta semana. Compara tu número con tus amigos." : "The same sentences for everyone this week. Compare your number with friends."}</span>
          </button>
          <p className="cold-note">{es ? "Lo que falles vuelve solo a tu repaso." : "Whatever you miss comes back in your review by itself."}</p>
        </div>
      )}
      {phase === "ready" && friend && (
        <p className="week-friend" role="status">
          {friend.week === thisWeek
            ? es
              ? `🏆 Un amigo ha dicho ${friend.n} frases en el reto de esta semana. ¿Lo superas?`
              : `🏆 A friend said ${friend.n} sentences in this week's challenge. Can you beat it?`
            : es
              ? `🏆 Ese reto era de otra semana (${friend.n} frases). Aquí tienes el de esta.`
              : `🏆 That challenge was from another week (${friend.n} sentences). Here's this week's.`}
        </p>
      )}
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
            {cold && busy && <span className="cold-tick">🧊 {tick}</span>}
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
          ) : cold ? (
            <p className="cold-listen" role="status">{busy ? (es ? "🎙️ Te escucho… ¡dilo ya!" : "🎙️ Listening… say it now!") : "…"}</p>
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
            {week ? "🏆" : cold ? "🧊" : "⚡"} {right} / {log.length}
          </h2>
          {week && best && (
            <p className="week-best">
              {best.beat ? (es ? `¡Tu mejor marca de la semana: ${right}!` : `Your best this week: ${right}!`) : es ? `Tu mejor marca de la semana sigue siendo ${best.best}.` : `Your best this week is still ${best.best}.`}
              {friend && friend.week === thisWeek && (right > friend.n ? (es ? ` Has superado a tu amigo (${friend.n}).` : ` You beat your friend (${friend.n}).`) : es ? ` Tu amigo dijo ${friend.n}.` : ` Your friend said ${friend.n}.`)}
            </p>
          )}
          <ShareResult ui={es ? "es" : "en"} course={course} right={right} mode={mode} week={thisWeek} link={(origin) => (week ? challengeLink(origin, course, thisWeek, right) : `${origin}/sesenta${course === "es" ? "?c=es" : ""}`)} />
          <p>{es ? "Las que conviene repasar (ya están en tu repaso):" : "The ones to look at (already in your review):"}</p>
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
          <button className="earcheck-bar" onClick={() => (setItems(week ? quickRound(course, 20, weekSeed(thisWeek, course)) : quickRound(course, 20, Date.now(), cold)), setI(0), setLog([]), setBest(null), setPhase("ready"))}>
            <span>↺ {es ? "Otro minuto" : "Another minute"}</span>
          </button>
        </section>
      )}
    </div>
  );
}
