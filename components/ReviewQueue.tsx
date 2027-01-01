"use client";
/**
 * The review queue (26 Dec, #5): lines you missed in the Classroom, film phrases and radar replies, back on a widening
 * schedule. See the prompt, say the line, then compare. On this phone only.
 */
import { useEffect, useRef, useState } from "react";
import { dueCards, grade, lifeCount, readCards, removeCard, type Card } from "@/lib/review";
import { MIC_NOTE, micOk, sayCheck, type SayResult } from "@/lib/say-check";
import { primeMic, releaseMic, micReason } from "@/lib/listen";
import { speak, chime, ding } from "@/lib/audio";
import HearYourself from "./HearYourself";

const T = {
  en: { title: "Your review", lead: "Lines you missed in the Classroom, phrases from the films and replies from the radar come back here — sooner if they were hard, later once they stick.", none: "Nothing due right now.", nonePlus: (n: number) => `${n} more line${n === 1 ? "" : "s"} will come back on later days.`, empty: "Nothing here yet. Miss a question in the Classroom, watch a film or try the radar, and the lines come here.", say: "🎙️ Say it", show: "Show me", hear: "🔊 Hear it", got: "✓ Got it", again: "↺ Again tomorrow", drop: "Remove", left: (n: number) => `${n} to go`, reply: "Reply to:", meaning: "Say this:", from: "From", heard: "Heard", done: "All done for today. 🌟", listening: "Listening…" },
  es: { title: "Tu repaso", lead: "Las frases que fallaste en la clase, las de los cortos y las respuestas del radar vuelven aquí: antes si costaron, más tarde cuando ya se quedan.", none: "Ahora mismo no toca nada.", nonePlus: (n: number) => `${n} frase${n === 1 ? "" : "s"} más volverán otros días.`, empty: "Aún no hay nada. Falla una pregunta en la clase, mira un corto o prueba el radar, y las frases llegarán aquí.", say: "🎙️ Dilo", show: "Enséñamela", hear: "🔊 Oírla", got: "✓ Me la sé", again: "↺ Otra vez mañana", drop: "Quitar", left: (n: number) => `Quedan ${n}`, reply: "Responde a:", meaning: "Di esto:", from: "De", heard: "He oído", done: "Todo hecho por hoy. 🌟", listening: "Te escucho…" },
};

export default function ReviewQueue({ course }: { course: "en" | "es" }) {
  const ui = course === "es" ? "en" : "es";
  const t = T[ui];
  const [due, setDue] = useState<Card[] | null>(null);
  const [total, setTotal] = useState(0);
  const [shown, setShown] = useState(false);
  const [said, setSaid] = useState<SayResult | null>(null);
  const [live, setLive] = useState("");
  const [busy, setBusy] = useState(false);
  const [doneN, setDoneN] = useState(0);
  const ctl = useRef<AbortController | null>(null);
  const load = () => {
    setDue(dueCards(course));
    setTotal(readCards().filter((c) => c.course === course).length);
  };
  useEffect(load, [course]);
  useEffect(() => () => (ctl.current?.abort(), releaseMic()), []);
  const fresh = () => {
    ctl.current?.abort();
    const a = new AbortController();
    ctl.current = a;
    return a;
  };
  const c = due?.[0];
  const hear = (x: string) => void speak(x, { lang: course, voice: "a", sex: "f", flavour: course === "es" ? "spain" : "neutral", rate: 0.9, signal: fresh().signal }).catch(() => {});
  const sayIt = async () => {
    if (!c) return;
    setBusy(true);
    try {
      await primeMic();
      const r = await sayCheck(c.model, course, { signal: fresh().signal, onWords: setLive });
      setSaid(r);
      setShown(true);
      (r.ok ? chime : ding)();
    } catch (e) {
      setLive(micReason(String((e as Error)?.message ?? e), ui));
    } finally {
      setBusy(false);
    }
  };
  const done = (right: boolean) => {
    if (!c) return;
    grade(c.id, right);
    setShown(false);
    setSaid(null);
    setLive("");
    setDoneN((n) => n + 1);
    load();
  };
  if (due === null) return null;
  return (
    <section className="rvq">
      <h1>🔁 {t.title}</h1>
      <p>{t.lead}</p>
      <p className="muted">{MIC_NOTE[ui]}</p>
      {!c ? (
        <div className="rvq-card">
          <p>{doneN ? t.done : total ? t.none : t.empty}</p>
          {total > 0 && <p className="muted">{t.nonePlus(readCards().filter((x) => x.course === course).length)}</p>}
          {lifeCount(course, readCards()) > 0 && <p className="muted">🔒 {course === "es" ? `Locked for life: ${lifeCount(course, readCards())}. They come back about twice a year, just to check.` : `Para siempre: ${lifeCount(course, readCards())}. Vuelven unas dos veces al año, solo para comprobar.`}</p>}
        </div>
      ) : (
        <div className="rvq-card">
          <p className="muted">{t.left(due.length)}</p>
          <p className="rvq-ask">
            <small>{c.src === "radar" ? t.reply : t.meaning}</small>
            <b lang={c.src === "radar" ? course : ui}>{c.prompt}</b>
          </p>
          <p className="rvq-actions">
            {micOk() && !shown && (
              <button type="button" className="btn" disabled={busy} onClick={sayIt}>
                {busy ? t.listening : t.say}
              </button>
            )}
            {!shown && (
              <button type="button" className="btn ghost" onClick={() => setShown(true)}>
                {t.show}
              </button>
            )}
          </p>
          {live && !said && <p className="muted">{live}</p>}
          {shown && (
            <>
              <p className="rvq-model" lang={course}>
                {said
                  ? said.hits.map((h, k) => (
                      <span key={k} className={h.hit ? "plc-hit" : "plc-miss"}>
                        {h.word}{" "}
                      </span>
                    ))
                  : c.model}
              </p>
              <HearYourself model={c.model} course={course} />
              <p className="rvq-actions">
                <button type="button" className="btn ghost" onClick={() => hear(c.model)}>
                  {t.hear}
                </button>
                <button type="button" className="btn" onClick={() => done(true)}>
                  {t.got}
                </button>
                <button type="button" className="btn ghost" onClick={() => done(false)}>
                  {t.again}
                </button>
              </p>
            </>
          )}
          <p className="muted rvq-from">
            {t.from}: <a href={c.href}>{c.from}</a> ·{" "}
            <button type="button" className="linkish" onClick={() => (removeCard(c.id), load())}>
              {t.drop}
            </button>
          </p>
        </div>
      )}
    </section>
  );
}
