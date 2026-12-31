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
import { COURSE_MAP } from "@/content/course-map";
import { enIndex, esIndex } from "@/lib/traps";
import { band, bySkill, improved, lockState, milestones, practiceDays, readAnswers, readConfidence, saveConfidence, SKILL_NAME, trend, type Answer, type Confidence } from "@/lib/report-extras";
import { demoData } from "@/lib/demo-report";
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
      <span className="cgoal-mini lr-bar" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={value ?? undefined} aria-valuetext={shown} aria-label={`${label}. ${en ? "Goal" : "Meta"} ${mark}%`}>
        <span style={{ width: `${Math.min(100, value ?? 0)}%`, background: ok ? "var(--ok)" : undefined }} />
        <i style={{ left: `${mark}%` }} />
        <em style={{ left: `${mark}%` }}>{mark}%</em>
      </span>
      <b>
        {kind === "done" ? (en ? "Done " : "Hecho ") : value === null ? "" : en ? "Scores " : "Notas "}
        {shown}
        {ok ? " ✓" : ""}
      </b>
    </div>
  );
}

export default function LevelReport({ course, demo = false }: { course: "en" | "es"; demo?: boolean }) {
  const ui = course === "es" ? "en" : "es";
  const en = ui === "en";
  const [r, setR] = useState<R | null>(null);
  const [note, setNote] = useState("");
  // The learner's own weekly plan (30 Dec, #16): 3, 4 or 5 practice days.
  const [weekTarget, setWeekTarget] = useState(4);
  useEffect(() => {
    try {
      const n = Number(localStorage.getItem("loopdeck.weektarget"));
      if (n >= 3 && n <= 5) setWeekTarget(n);
    } catch {
      /* private mode */
    }
  }, []);
  const chooseWeek = (n: number) => {
    setWeekTarget(n);
    try {
      localStorage.setItem("loopdeck.weektarget", String(n));
    } catch {
      /* private mode */
    }
  };
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [conf, setConf] = useState<Confidence[]>([]);
  const [done, setDone] = useState<Set<string>>(new Set());
  useEffect(() => {
    if (demo) {
      const x = demoData(course);
      setDone(x.done);
      setAnswers(x.answers);
      setConf(x.conf);
      setR(levelReport(course, x.done, x.scores, x.earned, x.lastAt));
      return;
    }
    const d = doneSteps(courseHrefs(course));
    setDone(d);
    setAnswers(readAnswers(course));
    setConf(readConfidence());
    setR(levelReport(course, d, readScores(course), readBadges(), lastPractice(course)));
  }, [course, demo]);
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
  // 28 Dec (the owner's 30 points): where am I, what does it mean, what do I do next.
  const stagesMap = COURSE_MAP[course];
  const curStage = r.level ? stagesMap.find((s) => s.cefr === r.level) : null;
  const nextStage = nx ? stagesMap.find((s) => s.id === nx.id) : null;
  const soFar = [...new Set(stagesMap.slice(0, nextIdx + 1).flatMap((s) => s.cando.flatMap((d) => d.links.map((l) => l.href))))];
  const skills = bySkill(soFar, done);
  const tr = trend(answers);
  const days = practiceDays(answers);
  const better = improved(answers);
  // The line itself, else the lesson's name: never a code.
  const lessonName = (key: string) => {
    const id = key.split(":")[0]!;
    const l = stagesMap.flatMap((s) => s.cando.flatMap((d) => d.links)).find((x) => x.href.split("?")[0]!.endsWith(`/${id}`));
    return l ? l.label[ui] : en ? "a line" : "una frase";
  };
  const lineText = (key: string) => {
    if (course === "es") return esIndex().get(key)?.p.answers[0] ?? lessonName(key);
    const a = enIndex().get(key)?.p.answers[0] as { text?: string } | string | undefined;
    return typeof a === "string" ? a : (a?.text ?? lessonName(key));
  };
  const doneCount = soFar.filter((h) => done.has(h)).length + stagesMap.slice(nextIdx + 1).flatMap((s) => s.cando.flatMap((d) => d.links)).filter((l) => done.has(l.href)).length;
  const marks = milestones(answers, doneCount, conf);
  const fresh = !r.answers && doneCount === 0;
  // The plan: three steps at most.
  const plan: { href: string; text: string; after?: string }[] = [];
  if (fresh && !demo) plan.push({ href: `/start?learn=${course}`, text: en ? "Say your first phrase out loud (about a minute)." : "Di tu primera frase en voz alta (un minuto, más o menos).", after: en ? "Afterwards: you've heard yourself say real Spanish." : "Después: te habrás oído decir inglés de verdad." });
  if (nx?.quick[0]) plan.push({ href: nx.quick[0].href, text: en ? `Do «${nx.quick[0].label.en}» (~${nx.quick[0].min} min): the quickest step to ${nx.cefr}.` : `Haz «${nx.quick[0].label.es}» (~${nx.quick[0].min} min): el paso más rápido hacia ${nx.cefr}.`, after: en ? `Afterwards: ${Math.min(nx.done + 1, nx.need)} of ${nx.need} for the ${nx.cefr} badge.` : `Después: ${Math.min(nx.done + 1, nx.need)} de ${nx.need} para la insignia ${nx.cefr}.` });
  if (r.weakest?.why === "score" && r.weakest.href) plan.push({ href: r.weakest.href, text: en ? `Replay «${r.weakest.label.en}» and aim for ${AIM}% (it's at ${r.weakest.avg}%).` : `Repite «${r.weakest.label.es}» y apunta al ${AIM} % (va por el ${r.weakest.avg} %).`, after: en ? "Afterwards: your average moves towards the target, and the report shows the before and after." : "Después: tu media se acerca al objetivo y el informe muestra el antes y el después." });
  else if (nx?.quick[1]) plan.push({ href: nx.quick[1].href, text: en ? `Then «${nx.quick[1].label.en}» (~${nx.quick[1].min} min).` : `Luego «${nx.quick[1].label.es}» (~${nx.quick[1].min} min).` });
  if (r.answers) plan.push({ href: `/review${q}`, text: en ? "Finish with your review (~5 min): the lines you missed come back." : "Acaba con tu repaso (~5 min): vuelven las frases que fallaste.", after: en ? "Afterwards: the lines you get right come back less often." : "Después: las frases que aciertas vuelven con menos frecuencia." });
  else if (nx?.quick[2]) plan.push({ href: nx.quick[2].href, text: en ? `And «${nx.quick[2].label.en}» (~${nx.quick[2].min} min).` : `Y «${nx.quick[2].label.es}» (~${nx.quick[2].min} min).` });
  const strong = skills.filter((k) => k.done > 0)[0];
  const weakSkill = [...skills].reverse()[0];
  const summary = fresh
    ? en
      ? "Welcome. Nothing done yet on this device, so there's nothing to measure: start with step 1 below and this report fills in as you go."
      : "Bienvenido. Aún no hay nada hecho en este dispositivo, así que no hay nada que medir: empieza por el paso 1 y este informe se irá llenando."
    : !nx
      ? en ? "You've finished the course. Keep your review going so it stays fresh." : "Has terminado el curso. Sigue con el repaso para no perderlo."
      : nx.blocker === "volume"
        ? en ? `You're progressing well: your scores are on target. Focus on doing more${weakSkill && weakSkill.pct < 50 ? `, especially ${SKILL_NAME[weakSkill.skill].en.toLowerCase()}` : ""}.` : `Vas bien: tus notas están en el objetivo. Céntrate en hacer más${weakSkill && weakSkill.pct < 50 ? `, sobre todo ${SKILL_NAME[weakSkill.skill].es.toLowerCase()}` : ""}.`
        : nx.blocker === "accuracy"
          ? en ? `You've done enough for the ${nx.cefr} badge. Focus on your scores: replay what's under ${AIM}%.` : `Ya has hecho bastante para la insignia ${nx.cefr}. Céntrate en tus notas: repite lo que está por debajo del ${AIM} %.`
          : en ? `Keep going, and replay what scored under ${AIM}% as you go.` : `Sigue adelante y repite lo que sacó menos del ${AIM} %.`;
  const goalsSoFar = r.stages.filter((_, i) => i <= nextIdx).flatMap((st) => st.goals);
  const canNow = goalsSoFar.filter((g) => g.total > 0 && g.done === g.total).map((g) => g.goal);
  const nearly = goalsSoFar.filter((g) => g.done > 0 && g.done < g.total).map((g) => g.goal).slice(0, 3);
  const WEEK_TARGET = weekTarget;
  const locks = lockState(answers);
  const weekDays = new Set(answers.filter((a) => Date.parse(a.at) > Date.now() - 7 * 86_400_000).map((a) => a.at.slice(0, 10))).size;
  const minutesDone = [...done].filter((h) => stagesMap.some((st) => st.cando.some((d) => d.links.some((l) => l.href === h)))).reduce((t, h) => t + minutesFor(h), 0);
  const pctFmt = (n: number | null) => (n === null ? "—" : `${n}%`);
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
      {demo && (
        <p className="lr-demo" role="note">
          🧪 {en ? "Sample report: an invented learner after three weeks, to show what you get. Your own report is built from your own practice." : "Informe de muestra: un alumno inventado tras tres semanas, para que veas lo que recibes. Tu informe se hace con tu propia práctica."}{" "}
          <a href={course === "es" ? "/level?c=es" : "/level"}>{en ? "Your report →" : "Tu informe →"}</a>
        </p>
      )}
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
          <a className="lr-pill no-print" href={`/exams${course === "es" ? "?c=es" : ""}`}>
            🎓 {en ? "Official exams" : "Exámenes oficiales"}
          </a>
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
      {!demo && days.sinceLast !== null && days.sinceLast >= 4 && (
        <p className="lr-nudge no-print" role="status">
          👋 {en ? `It's been ${days.sinceLast} days since your last practice. A five-minute review is the quickest way back.` : `Han pasado ${days.sinceLast} días desde tu última práctica. Un repaso de cinco minutos es la forma más rápida de volver.`}{" "}
          <a href={`/comeback${q}`}>{en ? "Start the 5-minute warm-up →" : "Empieza el calentamiento de 5 minutos →"}</a>
        </p>
      )}
      <div className="lr-means">
        <section className="card">
          <h3>{en ? "What it means" : "Qué significa"}</h3>
          <p className="lr-band">
            <b>{band(r.level, ui)}</b>
            {curStage ? ` · ${curStage.cefr}: ${curStage.blurb[ui]}` : nextStage ? (en ? ` · working towards ${nextStage.cefr}: ${nextStage.blurb.en}` : ` · camino de ${nextStage.cefr}: ${nextStage.blurb.es}`) : ""}
          </p>
          <ol className="lr-bands" aria-label={en ? "The path" : "El camino"}>
            {(en ? ["Starting out", "Developing", "Confident", "Advanced"] : ["Empezando", "En desarrollo", "Con soltura", "Avanzado"]).map((b) => (
              <li key={b} className={b === band(r.level, ui) ? "on" : ""} aria-current={b === band(r.level, ui) ? "step" : undefined}>
                {b}
              </li>
            ))}
          </ol>
          <p className="lr-summary">{summary}</p>
          {(canNow.length > 0 || nearly.length > 0) && (
            <div className="lr-cannow">
              {canNow.length > 0 && (
                <p>
                  <b>{en ? "You can now: " : "Ya sabes: "}</b>
                  {canNow.map((g) => g[ui].charAt(0).toLowerCase() + g[ui].slice(1)).join("; ")}.
                </p>
              )}
              {nearly.length > 0 && (
                <p className="muted">
                  <b>{en ? "Nearly there: " : "Casi: "}</b>
                  {nearly.map((g) => g[ui].charAt(0).toLowerCase() + g[ui].slice(1)).join("; ")}.
                </p>
              )}
            </div>
          )}
          {nx && (
            <details className="lr-how">
              <summary>{en ? "How is this worked out?" : "¿Cómo se calcula?"}</summary>
              <p>
                {en
                  ? `The ${nx.cefr} badge: ${nx.total} activities × ${pass}% = ${((nx.total * pass) / 100).toFixed(1)}, rounded up to ${nx.need}. You've done ${nx.done}, so ${nx.left} to go.`
                  : `La insignia ${nx.cefr}: ${nx.total} actividades × ${pass} % = ${((nx.total * pass) / 100).toFixed(1).replace(".", ",")}, redondeado hacia arriba a ${nx.need}. Has hecho ${nx.done}: faltan ${nx.left}.`}
              </p>
              <p>
                {en
                  ? `Scores: the average of your ${nx.scored} scored ${nx.scored === 1 ? "answer" : "answers"} in this stage's lessons${nx.accuracy !== null ? ` = ${nx.accuracy}%` : ""}, rounded to the nearest whole number. The aim is ${AIM}%. A score doesn't stop a badge; it tells you what to replay.`
                  : `Notas: la media de tus ${nx.scored} ${nx.scored === 1 ? "respuesta puntuada" : "respuestas puntuadas"} en las lecciones de esta etapa${nx.accuracy !== null ? ` = ${nx.accuracy} %` : ""}, redondeada al número entero más cercano. El objetivo es el ${AIM} %. Una nota no te quita la insignia: te dice qué repetir.`}
              </p>
              <p className="muted small">{en ? "Every report, badge and stage uses this same rule." : "Todos los informes, insignias y etapas usan esta misma regla."}</p>
            </details>
          )}
        </section>
        <section className="card lr-plan">
          <h3>{en ? "What to do next" : "Qué hacer ahora"}</h3>
          <ol>
            {plan.slice(0, 3).map((p) => (
              <li key={p.href}>
                <a href={p.href}>{p.text}</a>
                {p.after && <small className="lr-after">{p.after}</small>}
              </li>
            ))}
          </ol>
        </section>
      </div>
      <div className="lr-toolbar no-print">
        {nx?.quick[0] && (
          <a className="btn" href={nx.quick[0].href}>
            ▶ {en ? "Practise this now" : "Practica ahora"}: {nx.quick[0].label[ui]}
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
      {!fresh && (
        <div className="lr-grid2">
          <section className="card">
            <h3>{en ? "Your practice by skill" : "Tu práctica por destreza"}</h3>
            <p className="muted small">{en ? "Activities done, by what they mostly train (stages up to your next badge)." : "Actividades hechas, según lo que más entrenan (etapas hasta tu próxima insignia)."}</p>
            <ul className="lr-skills">
              {skills.map((k) => (
                <li key={k.skill}>
                  <span>
                    {SKILL_NAME[k.skill].icon} {SKILL_NAME[k.skill][ui]}
                    {k === strong && k !== weakSkill ? <em className="lr-tag ok">{en ? "strongest" : "más fuerte"}</em> : null}
                    {k === weakSkill && k !== strong ? <em className="lr-tag low">{en ? "practise next" : "practica ahora"}</em> : null}
                  </span>
                  <span className="cgoal-mini lr-bar" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={k.pct} aria-label={`${SKILL_NAME[k.skill][ui]}: ${k.done} / ${k.total}`}>
                    <span style={{ width: `${k.pct}%` }} />
                  </span>
                  <b>
                    {k.done}/{k.total}
                  </b>
                </li>
              ))}
            </ul>
          </section>
          <section className="card">
            <h3>{en ? "Over time" : "Con el tiempo"}</h3>
            <table className="lr-trend">
              <thead>
                <tr>
                  <th />
                  <th>{en ? "Answers" : "Respuestas"}</th>
                  <th>{en ? "Average" : "Media"}</th>
                </tr>
              </thead>
              <tbody>
                {([["week", en ? "This week" : "Esta semana"], ["lastWeek", en ? "Last week" : "La semana pasada"], ["month", en ? "Last 30 days" : "Últimos 30 días"], ["all", en ? "Since you started" : "Desde que empezaste"]] as const).map(([k, label]) => (
                  <tr key={k}>
                    <th scope="row">{label}</th>
                    <td>{tr[k].answers}</td>
                    <td>{pctFmt(tr[k].avg)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="lr-week">
              <b>{en ? `This week: ${Math.min(weekDays, WEEK_TARGET)} of ${WEEK_TARGET} practice days` : `Esta semana: ${Math.min(weekDays, WEEK_TARGET)} de ${WEEK_TARGET} días de práctica`}</b>
              {weekDays >= WEEK_TARGET ? " ✓" : ""}
              <span className="row no-print lr-weekpick" role="radiogroup" aria-label={en ? "My plan: days a week" : "Mi plan: días por semana"}>
                {[3, 4, 5].map((n) => (
                  <button key={n} role="radio" aria-checked={weekTarget === n} disabled={demo} className={`rp-chip small ${weekTarget === n ? "on" : ""}`} onClick={() => chooseWeek(n)}>
                    {en ? `${n} days` : `${n} días`}
                  </button>
                ))}
              </span>
              <span className="cgoal-mini lr-bar" role="progressbar" aria-valuemin={0} aria-valuemax={WEEK_TARGET} aria-valuenow={Math.min(weekDays, WEEK_TARGET)} aria-label={en ? "Practice days this week" : "Días de práctica esta semana"}>
                <span style={{ width: `${(Math.min(weekDays, WEEK_TARGET) / WEEK_TARGET) * 100}%` }} />
              </span>
            </p>
            <p className="small">
              {en ? `Lines locked in: ${locks.locked} · still settling: ${locks.settling}` : `Frases fijadas: ${locks.locked} · aún asentándose: ${locks.settling}`}{" "}
              <span className="muted">{en ? "(locked in = the last two answers were clean, 85%+)" : "(fijada = las dos últimas respuestas limpias, 85 % o más)"}</span>
            </p>
            <p className="muted small">
              {en
                ? `${days.days} ${days.days === 1 ? "day" : "days"} of practice in all${days.run > 1 ? ` · ${days.run} days in a row` : ""} · about ${minutesDone} min of activities finished. Missed a day? Nothing is lost: pick up where you left off.`
                : `${days.days} ${days.days === 1 ? "día" : "días"} de práctica en total${days.run > 1 ? ` · ${days.run} días seguidos` : ""} · unos ${minutesDone} min de actividades terminadas. ¿Un día sin practicar? No se pierde nada: sigue donde lo dejaste.`}
            </p>
          </section>
          <section className="card">
            <h3>{en ? "What improved" : "Qué ha mejorado"}</h3>
            {better.length ? (
              <ul className="lr-better">
                {better.map((b) => (
                  <li key={b.key}>
                    <span lang={course}>«{lineText(b.key)}»</span>{" "}
                    <b>
                      {b.first}% → {b.latest}%
                    </b>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="muted small">{en ? "Nothing yet: say a line again another day and any gain shows here, first try → latest." : "Aún nada: repite una frase otro día y lo que mejores sale aquí, primer intento → último."}</p>
            )}
          </section>
          <section className="card">
            <h3>{en ? "What to practise" : "Qué practicar"}</h3>
            {nx && (nx.weak.length || nx.quick.length) ? (
              <ul>
                {(nx.weak.length ? nx.weak.map((w) => ({ href: w.href, label: w.label, why: `${w.avg}%` })) : nx.quick.map((x) => ({ href: x.href, label: x.label, why: `~${x.min} min` }))).map((x) => (
                  <li key={x.href}>
                    <a href={x.href}>{x.label[ui]}</a> <small className="muted">({x.why})</small>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="muted small">{en ? "Nothing to fix right now." : "Nada que arreglar ahora."}</p>
            )}
          </section>
        </div>
      )}
      <section className="card lr-miles-card">
        <h3>{en ? "Milestones" : "Hitos"}</h3>
        <ul className="lr-miles">
          {marks.map((m) => (
            <li key={m.id} className={m.got ? "got" : ""}>
              <span aria-hidden="true">{m.got ? m.icon : "🔒"}</span>
              <b>{m.title[ui]}</b>
              <small>{m.got ? (en ? "Earned" : "Conseguido") : m.how[ui]}</small>
            </li>
          ))}
        </ul>
      </section>
      <section className="card no-print">
        <h3>{en ? "How able do you feel to speak?" : "¿Cuánto te sientes capaz de hablar?"}</h3>
        <p className="muted small">{en ? "Your own answer, kept on this device. Ask yourself once a week: feeling able to speak matters as much as the score." : "Tu propia respuesta, guardada en este dispositivo. Pregúntatelo una vez por semana: sentirte capaz cuenta tanto como la nota."}</p>
        <div className="row" role="group" aria-label={en ? "1 not at all, 5 very" : "1 nada, 5 mucho"}>
          {[1, 2, 3, 4, 5].map((n) => (
            <button key={n} className={`rp-chip small ${conf[conf.length - 1]?.n === n ? "on" : ""}`} aria-pressed={conf[conf.length - 1]?.n === n} disabled={demo} onClick={() => setConf(saveConfidence(n))}>
              {n} {n === 1 ? (en ? "not yet" : "aún no") : n === 5 ? (en ? "very" : "mucho") : ""}
            </button>
          ))}
        </div>
        {conf.length > 1 && (
          <p className="small">
            {en ? "Your answers so far: " : "Tus respuestas hasta ahora: "}
            {conf.slice(-6).map((c) => c.n).join(" → ")}
          </p>
        )}
      </section>
      {conf.length > 0 && (
        <p className="print-only small">
          {en ? "Feels able to speak (own rating, 1–5): " : "Se siente capaz de hablar (su propia nota, 1–5): "}
          {conf.slice(-6).map((c) => c.n).join(" → ")}
        </p>
      )}
      <section className={`card lr-note${note.trim() ? "" : " no-print"}`}>
        <h3>{en ? "Teacher's note (optional)" : "Nota del profesor (opcional)"}</h3>
        <p className="muted small no-print">{en ? "Type a note to print with the report. It isn't saved or sent anywhere: it goes when you leave the page." : "Escribe una nota para imprimirla con el informe. No se guarda ni se envía: desaparece al salir de la página."}</p>
        <textarea className="no-print" value={note} maxLength={600} rows={3} onChange={(e) => setNote(e.target.value)} aria-label={en ? "Teacher's note" : "Nota del profesor"} />
        <p className="lr-note-print print-only">{note}</p>
      </section>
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
      <p className="print-only lr-foot">
        Loop Deck · lucasdeck.com · {today} · {en ? "Loop Deck's estimate from this device's own records, not a certificate." : "Estimación de Loop Deck con los registros de este dispositivo, no un certificado."}
      </p>
    </section>
  );
}
