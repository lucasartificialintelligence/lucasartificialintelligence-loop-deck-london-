"use client";
/** The weekly check (26 Dec, #6): six lines to say, one "Can you now…?" goal, and your weeks so far. On this phone only. */
import { useEffect, useRef, useState } from "react";
import { pickWeekly, readWeeks, saveWeek, weekOf, type WItem, type WeekRecord } from "@/lib/weekly";
import { COURSE_MAP } from "@/content/course-map";
import { readCards } from "@/lib/review";
import { doneSteps } from "@/lib/where";
import { MIC_NOTE, micOk, sayCheck, score, type SayResult } from "@/lib/say-check";
import { primeMic, releaseMic, micReason } from "@/lib/listen";
import { speak, chime, ding } from "@/lib/audio";

const T = {
  en: { title: "Can you now…?", lead: "Your five-minute weekly check: six lines from this week, then one goal to be honest about. Same check all week; a new one on Monday.", go: "Start this week's check", say: "🎙️ Say it", type: "Or type it", check: "Check", hear: "🔊 Hear it", next: "Next", listening: "Listening…", meaning: "Say this:", from: "From", can: "Can you now…", yes: "Yes", nearly: "Nearly", not: "Not yet", score: (r: number, n: number) => `${r} of ${n} lines this week`, weeks: "Your weeks", again: "Do it again", none: "Your first week — come back next Monday to see the change.", saved: "Saved on this phone.", go2: "Practise it" },
  es: { title: "¿Ya sabes…?", lead: "Tu repaso semanal de cinco minutos: seis frases de esta semana y luego una meta para ser sincero. La misma toda la semana; una nueva el lunes.", go: "Empezar el repaso de esta semana", say: "🎙️ Dilo", type: "O escríbelo", check: "Comprobar", hear: "🔊 Oírla", next: "Siguiente", listening: "Te escucho…", meaning: "Di esto:", from: "De", can: "¿Ya sabes…", yes: "Sí", nearly: "Casi", not: "Todavía no", score: (r: number, n: number) => `${r} de ${n} frases esta semana`, weeks: "Tus semanas", again: "Hacerlo otra vez", none: "Tu primera semana: vuelve el lunes que viene para ver el cambio.", saved: "Guardado en este móvil.", go2: "Practicarlo" },
};

export default function WeeklyCheck({ course }: { course: "en" | "es" }) {
  const ui = course === "es" ? "en" : "es";
  const t = T[ui];
  const [items, setItems] = useState<WItem[] | null>(null);
  const [stage, setStage] = useState(0);
  const [i, setI] = useState(-1);
  const [res, setRes] = useState<boolean[]>([]);
  const [said, setSaid] = useState<SayResult | null>(null);
  const [typed, setTyped] = useState("");
  const [live, setLive] = useState("");
  const [busy, setBusy] = useState(false);
  const [weeks, setWeeks] = useState<WeekRecord[]>([]);
  const [rated, setRated] = useState(false);
  const ctl = useRef<AbortController | null>(null);
  const stages = COURSE_MAP[course];
  useEffect(() => {
    try {
      const done = doneSteps(stages.flatMap((s) => s.cando.flatMap((d) => d.links.map((l) => l.href))));
      const counts = stages.map((s) => s.cando.filter((d) => d.links.some((l) => done.has(l.href))).length);
      const st = Math.max(0, counts.findIndex((n, k) => n < Math.ceil(stages[k]!.cando.length / 2)));
      setStage(st);
      const classroom = JSON.parse(localStorage.getItem("loopdeck.classroom") || "{}");
      const films = JSON.parse(localStorage.getItem("loopdeck.films") || "{}");
      setItems(pickWeekly(course, { classroom, films, cards: readCards(), stage: st }));
    } catch {
      setItems(pickWeekly(course, { classroom: {}, films: {}, cards: [], stage: 0 }));
    }
    setWeeks(readWeeks(course));
  }, [course, stages]);
  useEffect(() => () => (ctl.current?.abort(), releaseMic()), []);
  const fresh = () => {
    ctl.current?.abort();
    const a = new AbortController();
    ctl.current = a;
    return a;
  };
  if (!items) return null;
  const it = items[i];
  const goal = (() => {
    const s = stages[stage]!;
    return s.cando[Number(weekOf().replace(/-/g, "")) % s.cando.length]!;
  })();
  const mark = (r: SayResult) => {
    setSaid(r);
    (r.ok ? chime : ding)();
    setRes((x) => [...x, r.ok]);
  };
  const sayIt = async () => {
    if (!it) return;
    setBusy(true);
    try {
      await primeMic();
      mark(await sayCheck(it.model, course, { signal: fresh().signal, onWords: setLive }));
    } catch (e) {
      setLive(micReason(String((e as Error)?.message ?? e), ui));
    } finally {
      setBusy(false);
    }
  };
  const next = () => {
    setSaid(null);
    setTyped("");
    setLive("");
    setI(i + 1);
  };
  const rate = (can: WeekRecord["can"]) => {
    const r: WeekRecord = { week: weekOf(), right: res.filter(Boolean).length, of: items.length, goal: goal.goal[ui], can };
    saveWeek(course, r);
    setWeeks(readWeeks(course));
    setRated(true);
  };
  const History = () => (
    <div className="wk-weeks">
      <h2>{t.weeks}</h2>
      {weeks.length < 2 && <p className="muted">{t.none}</p>}
      <ol>
        {weeks.map((w) => (
          <li key={w.week}>
            <span className="wk-bar" style={{ width: `${(w.right / Math.max(1, w.of)) * 100}%` }} aria-hidden />
            <b>{w.week}</b> · {t.score(w.right, w.of)}
            {w.can && ` · ${w.goal}: ${w.can === "yes" ? t.yes : w.can === "nearly" ? t.nearly : t.not}`}
          </li>
        ))}
      </ol>
    </div>
  );
  return (
    <section className="wk">
      <h1>🗓️ {t.title}</h1>
      {i < 0 && (
        <>
          <p>{t.lead}</p>
          <p className="muted">{MIC_NOTE[ui]}</p>
          <button type="button" className="btn" onClick={() => setI(0)}>
            {t.go}
          </button>
          <History />
        </>
      )}
      {it && (
        <div className="rvq-card">
          <p className="plc-progress">
            <span className="cmap-bar">
              <span style={{ width: `${((i + 1) / items.length) * 100}%` }} />
            </span>
            {i + 1}/{items.length}
          </p>
          <p className="rvq-ask">
            <small>{t.meaning}</small>
            <b lang={ui}>{it.prompt}</b>
          </p>
          {!said && (
            <p className="rvq-actions">
              {micOk() && (
                <button type="button" className="btn" disabled={busy} onClick={sayIt}>
                  {busy ? t.listening : t.say}
                </button>
              )}
              <input className="wk-type" value={typed} onChange={(e) => setTyped(e.target.value)} placeholder={t.type} aria-label={t.type} lang={course} onKeyDown={(e) => e.key === "Enter" && typed.trim() && mark({ ...score(it.model, typed), recognised: false })} />
              <button type="button" className="btn ghost" disabled={!typed.trim()} onClick={() => mark({ ...score(it.model, typed), recognised: false })}>
                {t.check}
              </button>
            </p>
          )}
          {live && !said && <p className="muted">{live}</p>}
          {said && (
            <>
              <p className="rvq-model" lang={course}>
                {said.hits.map((h, k) => (
                  <span key={k} className={h.hit ? "plc-hit" : "plc-miss"}>
                    {h.word}{" "}
                  </span>
                ))}
              </p>
              <p className="rvq-actions">
                <button type="button" className="btn ghost" onClick={() => void speak(it.model, { lang: course, voice: "a", sex: "f", flavour: course === "es" ? "spain" : "neutral", rate: 0.9, signal: fresh().signal }).catch(() => {})}>
                  {t.hear}
                </button>
                <button type="button" className="btn" onClick={next}>
                  {t.next}
                </button>
              </p>
            </>
          )}
          <p className="muted rvq-from">
            {t.from}: <a href={it.href}>{it.from}</a>
          </p>
        </div>
      )}
      {i >= items.length && (
        <div className="rvq-card">
          <h2>{t.score(res.filter(Boolean).length, items.length)}</h2>
          <p className="rvq-ask">
            <small>{t.can}</small>
            <b>{goal.goal[ui]}?</b>
          </p>
          {!rated ? (
            <p className="rvq-actions">
              <button type="button" className="btn" onClick={() => rate("yes")}>
                {t.yes}
              </button>
              <button type="button" className="btn ghost" onClick={() => rate("nearly")}>
                {t.nearly}
              </button>
              <button type="button" className="btn ghost" onClick={() => rate("not yet")}>
                {t.not}
              </button>
            </p>
          ) : (
            <>
              <p className="muted">{t.saved}</p>
              <p className="rvq-actions">
                {goal.links.slice(0, 3).map((l) => (
                  <a key={l.href} className="btn ghost" href={l.href}>
                    {t.go2}: {l.label[ui]}
                  </a>
                ))}
              </p>
              <History />
            </>
          )}
        </div>
      )}
    </section>
  );
}
