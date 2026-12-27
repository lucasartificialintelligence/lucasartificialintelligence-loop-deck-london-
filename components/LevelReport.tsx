"use client";
/**
 * The level report (27 Dec). How you did at each stage, in percentages: how much you've done (the badge needs 80%)
 * and how well (aim for 75%), your estimated level, and exactly what the next level still needs and what to improve.
 * Built on this phone from its own records; print or save as PDF. Loop Deck's estimate, never a certificate.
 */
import { useEffect, useState } from "react";
import { AIM, levelReport, verdict, type LevelReport as R, type Scores } from "@/lib/level-report";
import { courseHrefs, readBadges, PASS } from "@/lib/course-progress";
import { doneSteps } from "@/lib/where";
import "@/styles/feat-goal.css";

const ICON = ["🌱", "🏙️", "🧭", "🗣️", "🎭"];

function readScores(course: "en" | "es"): Scores {
  const m: Scores = new Map();
  const add = (id: string, n: number) => (m.get(id) ?? m.set(id, []).get(id)!).push(n);
  try {
    if (course === "en") for (const a of JSON.parse(localStorage.getItem("loopdeck.attempts") || "[]") as { lessonId: string; scores?: { overall: number } }[]) a?.scores && add(a.lessonId, a.scores.overall);
    else for (const a of JSON.parse(localStorage.getItem("loopdeck.es.attempts") || "[]") as { lessonId: string; score: number }[]) typeof a?.score === "number" && add(a.lessonId, a.score);
  } catch {
    /* nothing saved */
  }
  return m;
}

function Meter({ value, mark, label }: { value: number | null; mark: number; label: string }) {
  return (
    <div className="lr-meter">
      <span className="lr-meter-label">{label}</span>
      <span className="cgoal-mini lr-bar" role="img" aria-label={`${label}: ${value === null ? "—" : `${value}%`} (${mark}%)`}>
        <span style={{ width: `${Math.min(100, value ?? 0)}%`, background: value !== null && value >= mark ? "var(--ok)" : undefined }} />
        <i style={{ left: `${mark}%` }} />
      </span>
      <b>{value === null ? "—" : `${value}%`}</b>
    </div>
  );
}

export default function LevelReport({ course }: { course: "en" | "es" }) {
  const ui = course === "es" ? "en" : "es";
  const en = ui === "en";
  const [r, setR] = useState<R | null>(null);
  useEffect(() => setR(levelReport(course, doneSteps(courseHrefs(course)), readScores(course), readBadges())), [course]);
  if (!r) return null;
  const pass = Math.round(PASS * 100);
  const q = course === "es" ? "?c=es" : "";
  const nx = r.next;
  return (
    <section className="lr printsheet" lang={ui}>
      <div className="lr-top card">
        <div>
          <p className="lr-kicker">{en ? "Estimated level" : "Nivel estimado"}</p>
          <p className="lr-level">{r.level ?? (en ? "Starting out" : "Empezando")}</p>
          <p className="muted small">{en ? "Loop Deck's estimate from what you've done on this phone: the highest stage whose badge you've earned. Not a certificate: for an official one, you'd take a recognised exam." : "Estimación de Loop Deck con lo que has hecho en este móvil: la etapa más alta cuya insignia tienes. No es un certificado: para uno oficial, harías un examen reconocido."}</p>
        </div>
        <div className="lr-next">
          {nx ? (
            <>
              <p className="lr-kicker">{en ? `To reach ${nx.cefr} · ${nx.title.en}` : `Para llegar a ${nx.cefr} · ${nx.title.es}`}</p>
              <Meter value={nx.pct} mark={pass} label={en ? `Done (need ${pass}%)` : `Hecho (hace falta el ${pass} %)`} />
              <Meter value={nx.accuracy} mark={AIM} label={en ? `Scores (aim ${AIM}%)` : `Notas (objetivo ${AIM} %)`} />
              <p className="lr-verdict">{verdict(nx, ui)}</p>
            </>
          ) : (
            <p className="lr-verdict">🏆 {en ? "Every stage done: you've finished the course." : "Todas las etapas hechas: has terminado el curso."}</p>
          )}
        </div>
      </div>
      <div className="row no-print">
        <button className="btn ghost" onClick={() => window.print()}>
          🖨️ {en ? "Print or save as PDF" : "Imprimir o guardar en PDF"}
        </button>
        <a className="btn ghost" href={`/stars${q}`}>
          ⭐ {en ? "Your library" : "Tu biblioteca"}
        </a>
      </div>
      <p className="muted small">{en ? `Two numbers for each stage: how much you've done (the badge needs ${pass}% of the stage's activities) and how well (the average of your scores in its lessons; aim for ${AIM}%). Scores are the phone's estimate.` : `Dos números por etapa: cuánto has hecho (la insignia pide el ${pass} % de las actividades de la etapa) y qué tal (la media de tus notas en sus lecciones; apunta al ${AIM} %). Las notas son una estimación del móvil.`}</p>
      {r.stages.map((s, i) => (
        <details key={s.id} className={`lr-stage card${s.badge ? " won" : ""}`} open={s.id === nx?.id || (s.done > 0 && !s.badge)}>
          <summary>
            <span className="cgoal-badge" aria-hidden="true">
              {s.badge ? ICON[i] : "🔒"}
            </span>
            <b>
              {s.cefr} · {s.title[ui]}
            </b>
            <span className="lr-sum">
              {s.pct}% {en ? "done" : "hecho"}
              {s.accuracy !== null ? ` · ${en ? "scores" : "notas"} ${s.accuracy}%` : ""}
              {s.badge ? ` · ✓ ${en ? "badge" : "insignia"}` : ""}
            </span>
          </summary>
          <div className="lr-body">
            <Meter value={s.pct} mark={pass} label={en ? `Done: ${s.done}/${s.total} (need ${s.need})` : `Hecho: ${s.done}/${s.total} (hacen falta ${s.need})`} />
            <Meter value={s.accuracy} mark={AIM} label={en ? `Scores${s.scored ? ` (${s.scored} answers)` : ""}` : `Notas${s.scored ? ` (${s.scored} respuestas)` : ""}`} />
            <p className="lr-verdict">{verdict(s, ui)}</p>
            <h3>{en ? "What you can do" : "Lo que sabes hacer"}</h3>
            <ul className="lr-goals">
              {s.goals.map((g) => (
                <li key={g.id} className={g.done > 0 ? "ok" : ""}>
                  {g.done > 0 ? "✓" : "○"} {g.goal[ui]}{" "}
                  <small>
                    ({g.done}/{g.total})
                  </small>
                  {g.next && (
                    <>
                      {" "}
                      <a href={g.next.href}>{g.next.label[ui]} →</a>
                    </>
                  )}
                </li>
              ))}
            </ul>
            {!s.badge && s.todo.length > 0 && (
              <>
                <h3>{en ? `Next, for the ${s.cefr} badge` : `Lo siguiente, para la insignia ${s.cefr}`}</h3>
                <ol className="lr-todo">
                  {s.todo.map((t) => (
                    <li key={t.href}>
                      <a href={t.href}>{t.label[ui]}</a>
                    </li>
                  ))}
                </ol>
              </>
            )}
            {s.weak.length > 0 && (
              <>
                <h3>{en ? "To improve" : "Para mejorar"}</h3>
                <ul className="lr-weak">
                  {s.weak.map((w) => (
                    <li key={w.href}>
                      <a href={w.href}>{w.label[ui]}</a>: {en ? `average ${w.avg}% over ${w.tries} answers. Play it again and aim for ${AIM}%.` : `media de ${w.avg} % en ${w.tries} respuestas. Repítela y apunta al ${AIM} %.`}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </details>
      ))}
    </section>
  );
}
