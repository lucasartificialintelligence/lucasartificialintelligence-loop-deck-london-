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

function Meter({ value, mark, label, ui, kind }: { value: number | null; mark: number; label: string; ui: "en" | "es"; kind: "done" | "scores" }) {
  const en = ui === "en";
  const ok = value !== null && value >= mark;
  const shown = value === null ? (en ? "No scores yet" : "Sin notas aún") : `${value}%`;
  return (
    <div className={`lr-meter${ok ? " ok" : ""}`}>
      <span className="lr-meter-label">{label}</span>
      <span className="cgoal-mini lr-bar" role="img" aria-label={`${label}: ${shown}. ${en ? "Goal" : "Meta"} ${mark}%`}>
        <span style={{ width: `${Math.min(100, value ?? 0)}%`, background: ok ? "var(--ok)" : undefined }} />
        <i style={{ left: `${mark}%` }} />
        <em style={{ left: `${mark}%` }}>{mark}%</em>
      </span>
      <b>
        {kind === "done" ? (en ? "Done " : "Hecho ") : en ? "Scores " : "Notas "}
        {shown}
        {ok ? " ✓" : ""}
      </b>
    </div>
  );
}

export default function LevelReport({ course }: { course: "en" | "es" }) {
  const ui = course === "es" ? "en" : "es";
  const en = ui === "en";
  const [r, setR] = useState<R | null>(null);
  useEffect(() => setR(levelReport(course, doneSteps(courseHrefs(course)), readScores(course), readBadges())), [course]);
  // Printing shows every folded section, then puts them back as they were.
  useEffect(() => {
    let shut: HTMLDetailsElement[] = [];
    const before = () => {
      shut = [...document.querySelectorAll<HTMLDetailsElement>(".lr details:not([open])")];
      shut.forEach((d) => (d.open = true));
    };
    const after = () => shut.forEach((d) => (d.open = false));
    window.addEventListener("beforeprint", before);
    window.addEventListener("afterprint", after);
    return () => {
      window.removeEventListener("beforeprint", before);
      window.removeEventListener("afterprint", after);
    };
  }, []);
  if (!r) return null;
  const pass = Math.round(PASS * 100);
  const q = course === "es" ? "?c=es" : "";
  const nx = r.next;
  const nextIdx = nx ? r.stages.findIndex((s) => s.id === nx.id) : r.stages.length - 1;
  const later = r.stages.slice(nextIdx + 1);
  const today = new Date().toLocaleDateString(en ? "en-GB" : "es-ES", { day: "numeric", month: "long", year: "numeric" });
  return (
    <section className="lr" lang={ui}>
      <p className="lr-printhead">
        Loop Deck · {course === "es" ? (en ? "Spanish course" : "curso de español") : en ? "English course" : "curso de inglés"} · {en ? "Level report" : "Informe de nivel"} · {today} · {en ? "Estimated level" : "Nivel estimado"}: {r.level ?? (en ? "Starting out" : "Empezando")}
      </p>
      <div className="lr-top card">
        <div>
          <p className="lr-kicker">{en ? "Estimated level" : "Nivel estimado"}</p>
          <p className="lr-level">{r.level ?? (en ? "Starting out" : "Empezando")}</p>
          <p className="muted small">{en ? "Loop Deck's estimate from what you've done on this device: the highest stage whose badge you've earned. Not a certificate: for an official one, you'd take a recognised exam." : "Estimación de Loop Deck con lo que has hecho en este dispositivo: la etapa más alta cuya insignia tienes. No es un certificado: para uno oficial, harías un examen reconocido."}</p>
        </div>
        <div className="lr-next">
          {nx ? (
            <>
              <p className="lr-kicker">{en ? `To reach ${nx.cefr} · ${nx.title.en}` : `Para llegar a ${nx.cefr} · ${nx.title.es}`}</p>
              <Meter ui={ui} kind="done" value={nx.pct} mark={pass} label={en ? `${nx.done} of ${nx.total} activities · ${nx.left ? `${nx.left} more for the badge (at ${nx.need})` : "badge reached"}` : `${nx.done} de ${nx.total} actividades · ${nx.left ? `faltan ${nx.left} para la insignia (con ${nx.need})` : "insignia conseguida"}`} />
              <Meter ui={ui} kind="scores" value={nx.accuracy} mark={AIM} label={en ? `Average score (aim ${AIM}%)` : `Nota media (objetivo ${AIM} %)`} />
              <p className="lr-verdict">{verdict(nx, ui)}</p>
            </>
          ) : (
            <p className="lr-verdict">🏆 {en ? "Every stage done: you've finished the course." : "Todas las etapas hechas: has terminado el curso."}</p>
          )}
        </div>
      </div>
      <div className="row no-print">
        <button className="btn" onClick={() => window.print()}>
          🖨️ {en ? "Print or save as PDF" : "Imprimir o guardar en PDF"}
        </button>
        <a className="btn ghost" href={`/stars${q}`}>
          ⭐ {en ? "Your library" : "Tu biblioteca"}
        </a>
      </div>
      <p className="muted small">{en ? `Two numbers for each stage: how much you've done (the badge needs ${pass}% of the stage's activities) and how well (the average of your scores in its lessons; aim for ${AIM}%). Scores are your device's estimate.` : `Dos números por etapa: cuánto has hecho (la insignia pide el ${pass} % de las actividades de la etapa) y qué tal (la media de tus notas en sus lecciones; apunta al ${AIM} %). Las notas son una estimación de tu dispositivo.`}</p>
      {r.stages.filter((_, i) => i <= nextIdx).map((s, i) => (
        <details key={s.id} className={`lr-stage card${s.badge ? " won" : ""}`} open={s.id === nx?.id || (s.done > 0 && !s.badge)}>
          <summary>
            <span className="cgoal-badge" aria-hidden="true">
              {s.badge ? ICON[i] : "🔒"}
            </span>
            <b>
              {s.cefr} · {s.title[ui]}
            </b>
            <span className="lr-sum">
              {en ? `Done ${s.pct}%` : `Hecho ${s.pct} %`}
              {s.accuracy !== null ? (en ? ` · Scores ${s.accuracy}%` : ` · Notas ${s.accuracy} %`) : ""}
              {s.badge ? (en ? " · Badge earned" : " · Insignia conseguida") : ""}
            </span>
          </summary>
          <div className="lr-body">
            <Meter ui={ui} kind="done" value={s.pct} mark={pass} label={en ? `${s.done} of ${s.total} activities · ${s.left ? `${s.left} more for the badge (at ${s.need})` : "badge reached"}` : `${s.done} de ${s.total} actividades · ${s.left ? `faltan ${s.left} para la insignia (con ${s.need})` : "insignia conseguida"}`} />
            <Meter ui={ui} kind="scores" value={s.accuracy} mark={AIM} label={en ? `Average score${s.scored ? ` over ${s.scored} answers` : ""} (aim ${AIM}%)` : `Nota media${s.scored ? ` en ${s.scored} respuestas` : ""} (objetivo ${AIM} %)`} />
            <p className="lr-verdict">{verdict(s, ui)}</p>
            <h3>{en ? "Skills in this stage" : "Lo que se aprende en esta etapa"}</h3>
            <ul className="lr-goals">
              {s.goals.map((g) => (
                <li key={g.id} className={g.done === g.total ? "ok" : g.done > 0 ? "part" : ""}>
                  <span aria-hidden="true">{g.done === g.total ? "✓" : g.done > 0 ? "▸" : "○"}</span> {g.goal[ui]}{" "}
                  <small>
                    {g.done === g.total ? (en ? "done" : "hecho") : g.done > 0 ? (en ? `in progress · ${g.done}/${g.total}` : `en marcha · ${g.done}/${g.total}`) : en ? `not started · 0/${g.total}` : `sin empezar · 0/${g.total}`}
                  </small>
                </li>
              ))}
            </ul>
            {!s.badge && s.todo.length > 0 && (
              <>
                <h3>{en ? `Do next, for the ${s.cefr} badge` : `Haz ahora, para la insignia ${s.cefr}`}</h3>
                <ol className="lr-todo">
                  {s.todo.slice(0, 5).map((t) => (
                    <li key={t.href}>
                      <a href={t.href}>{t.label[ui]} →</a>
                    </li>
                  ))}
                </ol>
                {s.todo.length > 5 && (
                  <details className="lr-more">
                    <summary>{en ? `Show all ${s.todo.length} activities the badge needs` : `Ver las ${s.todo.length} actividades que pide la insignia`}</summary>
                    <ol className="lr-todo" start={6}>
                      {s.todo.slice(5).map((t) => (
                        <li key={t.href}>
                          <a href={t.href}>{t.label[ui]} →</a>
                        </li>
                      ))}
                    </ol>
                  </details>
                )}
              </>
            )}
            {s.weak.length > 0 && (
              <>
                <h3>{en ? "To improve" : "Para mejorar"}</h3>
                <ul className="lr-weak">
                  {s.weak.map((w) => (
                    <li key={w.href}>
                      <a href={w.href}>{w.label[ui]}</a>: {en ? `average ${w.avg}% over ${w.tries} ${w.tries === 1 ? "answer" : "answers"}. Play it again and aim for ${AIM}%.` : `media de ${w.avg} % en ${w.tries} ${w.tries === 1 ? "respuesta" : "respuestas"}. Repítela y apunta al ${AIM} %.`}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </details>
      ))}
      {later.length > 0 && (
        <section className="card lr-later">
          <h3>{en ? "Later stages" : "Etapas siguientes"}</h3>
          <p className="muted small">{en ? `Each one works the same way: ${pass}% of its activities for the badge. They're open now if you want to look ahead.` : `Todas funcionan igual: el ${pass} % de sus actividades para la insignia. Ya están abiertas si quieres adelantarte.`}</p>
          <ul>
            {later.map((s) => (
              <li key={s.id}>
                <b>
                  {s.cefr} · {s.title[ui]}
                </b>
                <span>{en ? `${s.total} activities · badge at ${s.need} · done ${s.done}` : `${s.total} actividades · insignia con ${s.need} · hechas ${s.done}`}</span>
                <a href={`/map${q}#${s.id}`}>{en ? "See on the map →" : "Ver en el mapa →"}</a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </section>
  );
}
