"use client";
/**
 * Mis resultados: where the learner stands and what's next, as a six-slide deck to swipe through and, with one tap, the
 * same picture spoken by the Guide (with the coach's face), ending in a quick spoken drill on the weakest sound.
 * Everything from the learner's own attempts on this phone. The goal and its pass mark are the learner's own; the
 * readiness against it is Loop Deck's estimate, and every place it appears says so.
 */
import { useEffect, useMemo, useRef, useState } from "react";
import Player from "@/components/Player";
import { ALL_LESSONS, CORE_LESSONS } from "@/lib/lessons-list";
import { GOAL_PRESETS, accentProfile, counters, daysUntil, highlights, stamps } from "@/lib/growth";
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
    const h = highlights(loadAttempts());
    return spokenBriefing(r, (t) => TAG_ES[t], practice ?? null, { best: h.best, delta: h.delta, daysLeft: daysUntil(goal.date) });
  }, [r]);
  const extras = useMemo(() => {
    if (!r) return null;
    const all = loadAttempts();
    return { profile: accentProfile(all), stamps: stamps(all, ALL_LESSONS), counts: counters(all), high: highlights(all) };
  }, [r]);
  const daysLeft = daysUntil(goal.date);

  if (!r) return <p className="note">Calculando…</p>;
  return (
    <>
      <h1>Mis resultados</h1>
      <p className="note">Dónde estás y qué hacer ahora. Desliza las diapositivas, o escúchalo todo sin leer nada.</p>

      {daysLeft !== null && (
        <section className="card">
          <strong className="bigstat">{daysLeft === 0 ? "¡Hoy!" : `${daysLeft} días`}</strong>
          <p>
            {daysLeft === 0 ? `Hoy es el día: ${goal.name}.` : `para ${goal.name}.`} {daysLeft > 0 && daysLeft <= 14 ? "Estas dos semanas: los rescates de 3 minutos y las escenas de Vida en Londres, todos los días." : daysLeft > 14 ? "Una lección y un laboratorio corto, cuatro días por semana, te llegan." : ""}
          </p>
        </section>
      )}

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

      {extras && (
        <>
          <section className="card">
            <h3>Lo que ya sabes decir</h3>
            <div className="row">
              <strong className="bigstat">{extras.counts.phrases}</strong> frases con un 80% o más
              {extras.counts.cognates > 0 && (
                <>
                  {" "}
                  · <strong>{extras.counts.cognates}</strong> palabras parecidas al español, ya a la inglesa
                </>
              )}
            </div>
            {extras.high.best && (
              <p className="note">
                Tu mejor frase este mes: «{extras.high.best.target}» ({extras.high.best.score}%).
                {extras.high.delta !== null && extras.high.delta > 0 ? ` Desde tu primer día: +${extras.high.delta} puntos de media.` : ""}
              </p>
            )}
          </section>
          <section className="card">
            <h3>Tu acento, en seis ejes</h3>
            <p className="note">Cuanto más lejos del centro, más cerca de Londres. Sale de tus respuestas; un eje vacío necesita más intentos.</p>
            <Radar axes={extras.profile} />
          </section>
          {extras.stamps.length > 0 && (
            <section className="card">
              <h3>Tus sellos</h3>
              <p className="note">Un sello por cada lección terminada, por zonas, como el metro.</p>
              <div className="stamps">
                {extras.stamps.map((s) => (
                  <div key={s.id} className="stamp" title={s.titleEs}>
                    <div>
                      <strong>{s.zone}</strong>
                      {s.titleEs.slice(0, 28)}
                      <br />
                      <small>{s.at.slice(5).split("-").reverse().join("/")}</small>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </>
      )}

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
          <a className="btn ghost" href="/playlist?min=15">
            Lista de 15 minutos
          </a>
        </div>
      </section>

      <section className="card">
        <h3>Mi objetivo</h3>
        <p className="note">Pon el nombre de tu objetivo (una prueba de acceso, una entrevista, un nivel) y la nota que te pide. Calculamos lo cerca que estás con tus respuestas: es una estimación, no una nota oficial.</p>
        <div className="row">
          {GOAL_PRESETS.map((p) => (
            <button key={p.name} className={`btn ${goal.name === p.name ? "" : "ghost"}`} onClick={() => saveGoal({ ...goal, name: p.name, pass: p.pass })}>
              {p.es}
            </button>
          ))}
        </div>
        <label className="row">
          Objetivo
          <input type="text" value={goal.name} maxLength={60} onChange={(e) => setGoal({ ...goal, name: e.target.value })} onBlur={() => saveGoal(goal)} />
        </label>
        <label className="row">
          Nota para aprobar: {goal.pass}%
          <input type="range" min={50} max={100} step={5} value={goal.pass} onChange={(e) => saveGoal({ ...goal, pass: Number(e.target.value) })} />
        </label>
        <label className="row">
          Fecha (opcional: tu viaje, tu entrevista)
          <input type="date" value={goal.date || ""} onChange={(e) => saveGoal({ ...goal, date: e.target.value || undefined })} />
        </label>
      </section>
    </>
  );
}

/** The six-axis accent profile as a radar: each axis 0–100 from the centre. */
function Radar({ axes }: { axes: { key: string; es: string; score: number | null }[] }) {
  const c = 110;
  const R = 80;
  const pt = (i: number, v: number) => {
    const ang = -Math.PI / 2 + (i * 2 * Math.PI) / axes.length;
    return [c + Math.cos(ang) * R * v, c + Math.sin(ang) * R * v] as const;
  };
  const poly = axes.map((a, i) => pt(i, (a.score ?? 0) / 100).join(",")).join(" ");
  return (
    <svg className="radar" viewBox="0 0 220 220" width="100%" style={{ maxWidth: 320 }} role="img" aria-label={axes.map((a) => `${a.es}: ${a.score === null ? "sin datos" : `${a.score}%`}`).join(", ")}>
      {[0.25, 0.5, 0.75, 1].map((k) => (
        <polygon key={k} points={axes.map((_, i) => pt(i, k).join(",")).join(" ")} fill="none" stroke="var(--line)" />
      ))}
      {axes.map((a, i) => {
        const [x, y] = pt(i, 1);
        const [lx, ly] = pt(i, 1.22);
        return (
          <g key={a.key}>
            <line x1={c} y1={c} x2={x} y2={y} stroke="var(--line)" />
            <text x={lx} y={ly} textAnchor="middle" dominantBaseline="middle">
              {a.es}
              {a.score === null ? "" : ` ${a.score}`}
            </text>
          </g>
        );
      })}
      <polygon points={poly} fill="color-mix(in srgb, var(--acc) 35%, transparent)" stroke="var(--acc)" strokeWidth={2} />
    </svg>
  );
}
