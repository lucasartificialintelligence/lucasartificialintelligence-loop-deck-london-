"use client";
/**
 * The level report (27 Dec). How you did at each stage, in percentages: how much you've done (the badge needs 80%)
 * and how well (aim for 75%), your estimated level, and exactly what the next level still needs and what to improve.
 * Built on this phone from its own records; print or save as PDF. Loop Deck's estimate, never a certificate.
 */
import { useEffect, useState } from "react";
import { AIM, aboutMinutes, headline, levelReport, minutesFor, verdict, type LevelReport as R, type Scores } from "@/lib/level-report";
import { courseHrefs, readBadges, PASS } from "@/lib/course-progress";
import { doneSteps } from "@/lib/where";
import "@/styles/feat-goal.css";

const ICON = ["🌱", "🏙️", "🧭", "🗣️", "🎭"];

function lastPractice(course: "en" | "es"): string | null {
  try {
    const xs = JSON.parse(localStorage.getItem(course === "en" ? "loopdeck.attempts" : "loopdeck.es.attempts") || "[]") as { at?: string }[];
    return xs.reduce<string | null>((m, a) => (a?.at && (!m || a.at > m) ? a.at : m), null);
  } catch {
    return null;
  }
}

function readScores(course: "en" | "es"): Scores {
  const m: Scores = new Map();
  const add = (id: string, n: number) => (m.get(id) ?? m.set(id, []).get(id)!).push(n);
  try {
    if (course === "en")
      for (const a of JSON.parse(localStorage.getItem("loopdeck.attempts") || "[]") as { lessonId: string; scores?: { overall: number } }[]) a?.scores && add(a.lessonId, a.scores.overall);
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
  useEffect(() => setR(levelReport(course, doneSteps(courseHrefs(course)), readScores(course), readBadges(), lastPractice(course))), [course]);
  // Two ways to print (27 Dec): the one-page summary, or everything.
  const printAs = (mode: "summary" | "full") => {
    document.body.classList.toggle("lr-print-summary", mode === "summary");
    window.print();
    setTimeout(() => document.body.classList.remove("lr-print-summary"), 500);
  };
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
        Loop Deck · {course === "es" ? (en ? "Spanish course" : "curso de español") : en ? "English course" : "curso de inglés"} · {en ? "Level report" : "Informe de nivel"} · {today} ·{" "}
        {en ? "Estimated level" : "Nivel estimado"}: {r.level ?? (en ? "Starting out" : "Empezando")}
        <br />
        <small>
          {en
            ? "Scope: the activities on the course map, from this device's own records. Loop Deck's estimate, not a certificate."
            : "Alcance: las actividades del mapa del curso, con los registros de este dispositivo. Estimación de Loop Deck, no un certificado."}
        </small>
      </p>
      <h2 className="lr-headline">{headline(r, ui)}</h2>
      <div className="lr-strip">
        <div>
          <span className="lr-kicker">{en ? "Estimated level" : "Nivel estimado"}</span>
          <b className="lr-level">{r.level ?? (en ? "Starting out" : "Empezando")}</b>
          <span
            className="lr-pill"
            title={
              en
                ? "Loop Deck's estimate from what you've done on this device: the highest stage whose badge you've earned. For an official certificate, you'd take a recognised exam."
                : "Estimación de Loop Deck con lo que has hecho en este dispositivo: la etapa más alta cuya insignia tienes. Para un certificado oficial, harías un examen reconocido."
            }
          >
            {en ? "Estimate · not a certificate" : "Estimación · no es un certificado"}
          </span>
        </div>
        <div>
          <span className="lr-kicker">{nx ? (en ? `Next badge: ${nx.cefr}` : `Próxima insignia: ${nx.cefr}`) : en ? "Course" : "Curso"}</span>
          <b className="lr-stat">{nx ? (en ? `${nx.left} to go` : `faltan ${nx.left}`) : "🏆"}</b>
          <span className="muted small">
            {nx ? (en ? `of ${nx.need} needed · about ${aboutMinutes(nx.minutesLeft)} min` : `de ${nx.need} necesarias · unos ${aboutMinutes(nx.minutesLeft)} min`) : en ? "finished" : "terminado"}
          </span>
        </div>
        <div>
          <span className="lr-kicker">{en ? "What's holding you back" : "Qué te frena"}</span>
          <b className="lr-stat">
            {!nx || nx.blocker === "none"
              ? en
                ? "Nothing"
                : "Nada"
              : nx.blocker === "volume"
                ? en
                  ? "Doing more"
                  : "Hacer más"
                : nx.blocker === "accuracy"
                  ? en
                    ? "Your scores"
                    : "Tus notas"
                  : en
                    ? "Both"
                    : "Las dos cosas"}
          </b>
          <span className="muted small">
            {!nx
              ? ""
              : nx.blocker === "volume"
                ? en
                  ? "Your scores are fine: keep doing activities."
                  : "Tus notas van bien: sigue haciendo actividades."
                : nx.blocker === "both"
                  ? en
                    ? `Do more, and replay what scored under ${AIM}%.`
                    : `Haz más y repite lo que sacó menos del ${AIM} %.`
                  : nx.blocker === "accuracy"
                    ? en
                      ? `Replay what scored under ${AIM}%.`
                      : `Repite lo que sacó menos del ${AIM} %.`
                    : ""}
          </span>
        </div>
        <div>
          <span className="lr-kicker">{en ? "Weakest point" : "Punto más flojo"}</span>
          <b className="lr-stat small">{r.weakest ? r.weakest.href ? <a href={r.weakest.href}>{r.weakest.label[ui]}</a> : r.weakest.label[ui] : "—"}</b>
          <span className="muted small">
            {r.weakest ? (r.weakest.why === "score" ? (en ? `average ${r.weakest.avg}%` : `media de ${r.weakest.avg} %`) : en ? "not started yet" : "sin empezar") : ""}
          </span>
        </div>
      </div>
      <div className="lr-toolbar no-print">
        {nx?.quick[0] && (
          <a className="btn" href={nx.quick[0].href}>
            ▶ {en ? "Continue" : "Sigue"}: {nx.quick[0].label[ui]}
          </a>
        )}
        <button className="btn ghost" onClick={() => printAs("summary")}>
          🖨️ {en ? "Print summary (1 page)" : "Imprimir resumen (1 página)"}
        </button>
        <button className="btn ghost" onClick={() => printAs("full")}>
          🖨️ {en ? "Print everything" : "Imprimir todo"}
        </button>
        <a className="btn ghost" href={`/stars${q}`}>
          ⭐ {en ? "Your library" : "Tu biblioteca"}
        </a>
      </div>
      {nx && (
        <div className="lr-top lr-one card">
          <div className="lr-next">
            <p className="lr-kicker">{en ? `To reach ${nx.cefr} · ${nx.title.en}` : `Para llegar a ${nx.cefr} · ${nx.title.es}`}</p>
            <Meter
              ui={ui}
              kind="done"
              value={nx.pct}
              mark={pass}
              label={
                en
                  ? `${nx.done} of ${nx.total} activities · ${nx.left ? `${nx.left} more for the badge (at ${nx.need})` : "badge reached"}`
                  : `${nx.done} de ${nx.total} actividades · ${nx.left ? `faltan ${nx.left} para la insignia (con ${nx.need})` : "insignia conseguida"}`
              }
            />
            <Meter
              ui={ui}
              kind="scores"
              value={nx.accuracy}
              mark={AIM}
              label={en ? `Average score${nx.scored ? ` over ${nx.scored} answers` : ""} (aim ${AIM}%)` : `Nota media${nx.scored ? ` en ${nx.scored} respuestas` : ""} (objetivo ${AIM} %)`}
            />
            <p className="lr-verdict">{verdict(nx, ui)}</p>
          </div>
        </div>
      )}
      <p className="muted small lr-recency">
        {r.answers
          ? en
            ? `Built just now from ${r.answers} scored answers${r.lastAt ? `; last practice ${new Date(r.lastAt).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}` : ""}. The badge needs ${pass}% of a stage's activities, rounded up; aim for ${AIM}% in your scores.`
            : `Hecho ahora mismo con ${r.answers} respuestas puntuadas${r.lastAt ? `; última práctica el ${new Date(r.lastAt).toLocaleDateString("es-ES", { day: "numeric", month: "short" })}` : ""}. La insignia pide el ${pass} % de las actividades de una etapa, redondeando hacia arriba; apunta al ${AIM} % en tus notas.`
          : en
            ? `No scored answers yet. The badge needs ${pass}% of a stage's activities, rounded up.`
            : `Aún no hay respuestas puntuadas. La insignia pide el ${pass} % de las actividades de una etapa, redondeando hacia arriba.`}
      </p>
      {r.stages
        .filter((_, i) => i <= nextIdx)
        .map((s, i) => (
          <details key={s.id} className={`lr-stage card${s.badge ? " won" : ""}`} open={s.id === nx?.id || (s.done > 0 && !s.badge)}>
            <summary>
              <span className="cgoal-badge" aria-hidden="true">
                {s.badge ? ICON[i] : "🔒"}
              </span>
              <b>
                {s.cefr} · {s.title[ui]}
              </b>
              <span className={`lr-status ${s.badge ? "won" : s.done > 0 ? "part" : "none"}`}>
                {s.badge ? (en ? "Badge earned" : "Insignia conseguida") : s.done > 0 ? (en ? "In progress" : "En marcha") : en ? "Not started" : "Sin empezar"}
              </span>
              <span className="lr-sum">
                {en ? `Done ${s.pct}%` : `Hecho ${s.pct} %`}
                {s.accuracy !== null ? (en ? ` · Scores ${s.accuracy}%` : ` · Notas ${s.accuracy} %`) : ""}
              </span>
            </summary>
            <div className="lr-body">
              <Meter
                ui={ui}
                kind="done"
                value={s.pct}
                mark={pass}
                label={
                  en
                    ? `${s.done} of ${s.total} activities · ${s.left ? `${s.left} more for the badge (at ${s.need})` : "badge reached"}`
                    : `${s.done} de ${s.total} actividades · ${s.left ? `faltan ${s.left} para la insignia (con ${s.need})` : "insignia conseguida"}`
                }
              />
              <Meter
                ui={ui}
                kind="scores"
                value={s.accuracy}
                mark={AIM}
                label={en ? `Average score${s.scored ? ` over ${s.scored} answers` : ""} (aim ${AIM}%)` : `Nota media${s.scored ? ` en ${s.scored} respuestas` : ""} (objetivo ${AIM} %)`}
              />
              <p className="lr-verdict">{verdict(s, ui)}</p>
              <h3>{en ? "Skills in this stage" : "Lo que se aprende en esta etapa"}</h3>
              <ul className="lr-goals">
                {s.goals.map((g) => (
                  <li key={g.id} className={g.done === g.total ? "ok" : g.done > 0 ? "part" : ""}>
                    <span aria-hidden="true">{g.done === g.total ? "✓" : g.done > 0 ? "▸" : "○"}</span> {g.goal[ui]}{" "}
                    <small>
                      {g.done === g.total
                        ? en
                          ? "done"
                          : "hecho"
                        : g.done > 0
                          ? en
                            ? `in progress · ${g.done}/${g.total}`
                            : `en marcha · ${g.done}/${g.total}`
                          : en
                            ? `not started · 0/${g.total}`
                            : `sin empezar · 0/${g.total}`}
                    </small>
                  </li>
                ))}
              </ul>
              {!s.badge && s.todo.length > 0 && (
                <>
                  <h3>
                    {en
                      ? `Do next, for the ${s.cefr} badge (about ${aboutMinutes(s.minutesLeft)} min in all)`
                      : `Haz ahora, para la insignia ${s.cefr} (unos ${aboutMinutes(s.minutesLeft)} min en total)`}
                  </h3>
                  {s.quick.length > 0 && (
                    <p className="lr-quick">
                      ⚡ {en ? "Quickest wins: " : "Lo más rápido: "}
                      {s.quick.map((x, k) => (
                        <span key={x.href}>
                          {k > 0 && " · "}
                          <a href={x.href}>{x.label[ui]}</a> <small>(~{x.min} min)</small>
                        </span>
                      ))}
                    </p>
                  )}
                  <ol className="lr-todo">
                    {s.todo.slice(0, 5).map((t) => (
                      <li key={t.href}>
                        <a href={t.href}>{t.label[ui]} →</a> <small className="muted">~{minutesFor(t.href)} min</small>
                      </li>
                    ))}
                  </ol>
                  {s.todo.length > 5 && (
                    <details className="lr-more">
                      <summary>{en ? `Show all ${s.todo.length} activities the badge needs` : `Ver las ${s.todo.length} actividades que pide la insignia`}</summary>
                      <ol className="lr-todo" start={6}>
                        {s.todo.slice(5).map((t) => (
                          <li key={t.href}>
                            <a href={t.href}>{t.label[ui]} →</a> <small className="muted">~{minutesFor(t.href)} min</small>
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
                  {(s.blocker === "accuracy" || s.blocker === "both") && (
                    <p className="lr-recover">
                      {en
                        ? "Before new topics: replay these, then do your review, where the lines you missed come back."
                        : "Antes de temas nuevos: repite estas y luego haz tu repaso, donde vuelven las frases que fallaste."}{" "}
                      <a href={`/review${q}`}>{en ? "Open your review →" : "Abre tu repaso →"}</a>
                    </p>
                  )}
                  <ul className="lr-weak">
                    {s.weak.map((w) => (
                      <li key={w.href}>
                        <a href={w.href}>{w.label[ui]}</a>:{" "}
                        {en
                          ? `average ${w.avg}% over ${w.tries} ${w.tries === 1 ? "answer" : "answers"}. Play it again and aim for ${AIM}%.`
                          : `media de ${w.avg} % en ${w.tries} ${w.tries === 1 ? "respuesta" : "respuestas"}. Repítela y apunta al ${AIM} %.`}{" "}
                        <a className="lr-go no-print" href={w.href}>
                          ▶ {en ? `Replay (~${minutesFor(w.href)} min)` : `Repetir (~${minutesFor(w.href)} min)`}
                        </a>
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
          <p className="muted small">
            {en
              ? `Each one works the same way: ${pass}% of its activities for the badge. They're open now if you want to look ahead.`
              : `Todas funcionan igual: el ${pass} % de sus actividades para la insignia. Ya están abiertas si quieres adelantarte.`}
          </p>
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
