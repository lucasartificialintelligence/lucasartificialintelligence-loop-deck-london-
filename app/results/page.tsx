"use client";
/**
 * Mis resultados: where the learner stands and what's next, as a six-slide deck to swipe through and, with one tap, the
 * same picture spoken by the Guide (with the coach's face), ending in a quick spoken drill on the weakest sound.
 * Everything from the learner's own attempts on this phone. The goal and its pass mark are the learner's own; the
 * readiness against it is Loop Deck's estimate, and every place it appears says so.
 */
import { useEffect, useMemo, useRef, useState } from "react";
import Player from "@/components/Player";
import { CORE_LESSONS } from "@/lib/lessons-list";
import { loadAttempts } from "@/lib/store";
import { DEFAULT_GOAL, buckets, results, slidesWithTargets, spokenBriefing, targets, type Goal, type Results } from "@/lib/results";
import { dueNow } from "@/lib/recall";
import { TAG_ES } from "@/lib/tags-es";
import type { PromptSegment } from "@/lib/types";

const GOAL_KEY = "loopdeck.goal";

export default function ResultsPage() {
  const [r, setR] = useState<Results | null>(null);
  const [goal, setGoal] = useState<Goal>(DEFAULT_GOAL);
  const [listen, setListen] = useState(false);
  const [onSlide, setOnSlide] = useState<number | null>(null);
  const slideRefs = useRef<(HTMLElement | null)[]>([]);
  // Coach mode: each spoken line brings its slide under the face.
  const SLIDE_FOR: Record<string, number> = { b1: 1, b2: 3, b3: 4, b4: 2, b5: 5 };
  const follow = (id: string) => {
    const k = SLIDE_FOR[id];
    if (k === undefined) return;
    setOnSlide(k);
    slideRefs.current[k]?.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
  };
  useEffect(() => {
    let g = DEFAULT_GOAL;
    try {
      g = { ...DEFAULT_GOAL, ...(JSON.parse(localStorage.getItem(GOAL_KEY) || "{}") as Partial<Goal>) };
    } catch {
      /* default */
    }
    setGoal(g);
    setR(results(loadAttempts(), CORE_LESSONS, g));
  }, []);
  const saveGoal = (g: Goal) => {
    setGoal(g);
    try {
      localStorage.setItem(GOAL_KEY, JSON.stringify(g));
    } catch {
      /* private mode */
    }
    setR(results(loadAttempts(), CORE_LESSONS, g));
  };
  const plan = useMemo(() => {
    if (!r) return null;
    const b = buckets(loadAttempts(), dueNow(20), (t) => TAG_ES[t]);
    return { b, t: targets(r, b, (t) => TAG_ES[t]) };
  }, [r]);
  const deck = useMemo(() => (r && plan ? slidesWithTargets(r, plan.b, plan.t, (t) => TAG_ES[t]) : []), [r, plan]);
  const briefing = useMemo(() => {
    if (!r) return null;
    const weak = r.weakTags[0];
    const practice = weak ? (CORE_LESSONS.flatMap((l) => l.segments).find((s) => s.kind === "prompt" && s.tags.includes(weak) && s.answers[0]!.text.split(" ").length <= 6) as PromptSegment | undefined) : undefined;
    return spokenBriefing(r, (t) => TAG_ES[t], practice ?? null);
  }, [r]);

  if (!r) return <p className="note">Calculando…</p>;
  return (
    <>
      <h1>Mis resultados</h1>
      <p className="note">Dónde estás y qué hacer ahora. Desliza las diapositivas, o escúchalo todo sin leer nada.</p>

      <section className="card">
        {listen && briefing ? (
          <Player lesson={briefing} stems={{}} face onSegment={follow} />
        ) : (
          <button className="btn" onClick={() => setListen(true)}>
            ▶ Escuchar mis resultados
          </button>
        )}
      </section>

      <div className="deck" role="region" aria-label="Mis resultados en diapositivas">
        {deck.map((d, i) => (
          <article key={d.title} className={`slide ${onSlide === i ? "now" : ""}`} ref={(el) => {
            slideRefs.current[i] = el;
          }}>
            <small>
              {i + 1} / {deck.length}
            </small>
            <h3>{d.title}</h3>
            <strong className="bigstat">{d.big}</strong>
            {i === 1 && (
              <div className="pillars">
                {(
                  [
                    ["Hablar", r.meters.speaking],
                    ["Ritmo", r.meters.rhythm],
                    ["Oído", r.meters.ear],
                    ["Hábitos", r.meters.habits],
                  ] as const
                ).map(([k, v]) => (
                  <div key={k}>
                    {k} <strong>{v === null ? "—" : `${v}%`}</strong>
                    <i>
                      <b style={{ width: `${v ?? 0}%` }} />
                    </i>
                  </div>
                ))}
              </div>
            )}
            {i === 3 && (
              <div className="pillars">
                {r.modules.map((m) => (
                  <div key={m.id}>
                    {m.module}. {m.status === "passed" ? "✓" : m.status === "next" ? "siguiente" : m.score === null ? "—" : `${m.score}%`}
                    <i>
                      <b style={{ width: `${m.score ?? 0}%`, background: m.status === "passed" ? "var(--ok)" : undefined }} />
                    </i>
                  </div>
                ))}
              </div>
            )}
            <ul>
              {d.lines.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
            {i === 5 && plan && (
              <div className="row">
                {plan.t.map((a, k) => (
                  <a key={a.href + k} className="btn ghost" href={a.href}>
                    Objetivo {k + 1} →
                  </a>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>

      <div className="row noprint">
        <button className="btn ghost" onClick={() => window.print()}>
          Descargar en PDF / imprimir
        </button>
      </div>

      <section className="card">
        <h3>Cómo vas en el tiempo</h3>
        <div className="trend">
          {r.trend.weeks.map((w, i) => (
            <div key={w.label}>
              <i style={{ height: `${w.score ?? 0}%` }} />
              <small>{i === 3 ? "Esta semana" : `−${3 - i} sem`}</small>
              <strong>{w.score === null ? "—" : `${w.score}%`}</strong>
            </div>
          ))}
        </div>
        <p className="note">Por meses: {r.trend.months.map((m) => `${m.label.slice(5)}/${m.label.slice(2, 4)} ${m.score === null ? "—" : `${m.score}%`}`).join(" · ")}</p>
      </section>

      <section className="card">
        <h3>Pruebas</h3>
        <div className="row">
          <a className="btn" href="/test/week">
            Prueba de la semana
          </a>
          <a className="btn ghost" href="/test/month">
            Prueba del mes
          </a>
          <a className="btn ghost" href="/tap">
            Modo tocar (sin hablar)
          </a>
        </div>
      </section>

      <section className="card">
        <h3>Mi objetivo</h3>
        <p className="note">Pon el nombre de tu objetivo (una prueba de acceso, una entrevista, un nivel) y la nota que te pide. Calculamos lo cerca que estás con tus respuestas: es una estimación, no una nota oficial.</p>
        <label className="row">
          Objetivo
          <input type="text" value={goal.name} maxLength={60} onChange={(e) => setGoal({ ...goal, name: e.target.value })} onBlur={() => saveGoal(goal)} />
        </label>
        <label className="row">
          Nota para aprobar: {goal.pass}%
          <input type="range" min={50} max={100} step={5} value={goal.pass} onChange={(e) => saveGoal({ ...goal, pass: Number(e.target.value) })} />
        </label>
      </section>
    </>
  );
}
