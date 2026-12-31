"use client";
/**
 * The monthly progress report (27 Dec, growth #10). Reads this phone's scores and review queue, for the course the page
 * is about, and shows the month: how much was said, on how many days, what got better, what's still tricky and
 * what's next. Print or save as PDF. Nothing leaves the phone.
 */
import { useEffect, useMemo, useState } from "react";
import { buildReport, monthName, monthOf, prevMonth, type Row } from "@/lib/month-report";
import { readCards } from "@/lib/review";
import { ALL_LESSONS } from "@/lib/lessons-list";
import { ES_ALL } from "@/content/spanish";

const read = <T,>(k: string, d: T): T => {
  try {
    const v = JSON.parse(localStorage.getItem(k) || "null") as T | null;
    return v ?? d;
  } catch {
    return d;
  }
};

export function rowsFor(course: "en" | "es"): Row[] {
  if (course === "en") {
    const titles = new Map(ALL_LESSONS.map((l) => [l.id, (l as { titleEs?: string }).titleEs ?? l.title]));
    return read<{ lessonId: string; target: string; at: string; scores?: { overall: number } }[]>("loopdeck.attempts", [])
      .filter((a) => a && typeof a.at === "string" && a.scores)
      .map((a) => ({ lesson: titles.get(a.lessonId) ?? a.lessonId, line: a.target, score: a.scores!.overall, at: a.at }));
  }
  const by = new Map<string, { title: string; lines: Map<string, string> }>();
  for (const l of ES_ALL) by.set(l.id, { title: l.title, lines: new Map(l.segments.flatMap((s) => (s.kind === "prompt" ? [[s.id, s.answers[0] ?? s.cue] as [string, string]] : []))) });
  return read<{ lessonId: string; promptId: string; score: number; at: string }[]>("loopdeck.es.attempts", [])
    .filter((a) => a && typeof a.at === "string" && typeof a.score === "number")
    .map((a) => ({ lesson: by.get(a.lessonId)?.title ?? a.lessonId, line: by.get(a.lessonId)?.lines.get(a.promptId) ?? a.promptId, score: a.score, at: a.at }));
}

export default function MonthReport({ course }: { course: "en" | "es" }) {
  const ui = course === "en" ? "es" : "en";
  const en = ui === "en";
  const [rows, setRows] = useState<Row[] | null>(null);
  const [due, setDue] = useState(0);
  const [month, setMonth] = useState("");
  useEffect(() => {
    setRows(rowsFor(course));
    const today = new Date().toISOString().slice(0, 10);
    setDue(readCards().filter((c) => c.course === course && c.due.slice(0, 10) <= today).length);
    setMonth(monthOf(new Date().toISOString()));
  }, [course]);
  const r = useMemo(() => (rows && month ? buildReport(rows, month, due) : null), [rows, month, due]);
  if (!r) return null;
  const home = course === "es" ? "/spanish" : "/";
  const diff = r.avg !== null && r.avgBefore !== null ? r.avg - r.avgBefore : null;
  return (
    <section className="month-report printsheet" lang={ui}>
      <div className="row no-print">
        <button className={`rp-chip${month === monthOf(new Date().toISOString()) ? " on" : ""}`} onClick={() => setMonth(monthOf(new Date().toISOString()))}>
          {en ? "This month" : "Este mes"}
        </button>
        <button className={`rp-chip${month === prevMonth(monthOf(new Date().toISOString())) ? " on" : ""}`} onClick={() => setMonth(prevMonth(monthOf(new Date().toISOString())))}>
          {en ? "Last month" : "El mes pasado"}
        </button>
        <button className="btn ghost" onClick={() => window.print()}>
          🖨️ {en ? "Print or save as PDF" : "Imprimir o guardar en PDF"}
        </button>
      </div>
      <h2>📈 {monthName(r.month, ui)}</h2>
      {r.said === 0 ? (
        <p className="note">
          {en ? "Nothing said out loud this month yet. Five minutes today puts the first line in this report." : "Este mes todavía no has dicho nada en voz alta. Con cinco minutos hoy, la primera línea entra en este informe."}{" "}
          <a href={home}>{en ? "Start a lesson →" : "Empieza una lección →"}</a>
        </p>
      ) : (
        <>
          <div className="report-stats">
            <div>
              <b>{r.said}</b>
              <span>{en ? "sentences said out loud" : "frases dichas en voz alta"}</span>
              {r.saidBefore > 0 && <small>{en ? `${r.saidBefore} the month before` : `${r.saidBefore} el mes anterior`}</small>}
            </div>
            <div>
              <b>{r.days}</b>
              <span>{en ? (r.days === 1 ? "day of practice" : "days of practice") : r.days === 1 ? "día de práctica" : "días de práctica"}</span>
            </div>
            <div>
              <b>{r.lessons.length}</b>
              <span>{en ? (r.lessons.length === 1 ? "lesson" : "lessons") : r.lessons.length === 1 ? "lección" : "lecciones"}</span>
            </div>
            {r.avg !== null && (
              <div>
                <b>{r.avg}%</b>
                <span>{en ? "average score (the phone's estimate)" : "nota media (estimación del móvil)"}</span>
                {diff !== null && <small>{diff >= 0 ? (en ? `+${diff} on the month before` : `+${diff} respecto al mes anterior`) : en ? `${diff} on the month before` : `${diff} respecto al mes anterior`}</small>}
              </div>
            )}
          </div>
          {r.improved.length > 0 && (
            <>
              <h3>🌱 {en ? "Got better this month" : "Ha mejorado este mes"}</h3>
              <ul>
                {r.improved.map((l) => (
                  <li key={l.lesson + l.line}>
                    <span lang={course}>{l.line}</span>: {l.first}% → <b>{l.best}%</b> <small>({l.lesson})</small>
                  </li>
                ))}
              </ul>
            </>
          )}
          {r.tricky.length > 0 && (
            <>
              <h3>🧩 {en ? "Still tricky" : "Todavía cuesta"}</h3>
              <ul>
                {r.tricky.map((l) => (
                  <li key={l.lesson + l.line}>
                    <span lang={course}>{l.line}</span>: {en ? "best" : "mejor nota"} {l.best}% <small>({l.lesson})</small>
                  </li>
                ))}
              </ul>
            </>
          )}
          <h3>➡️ {en ? "Next" : "Lo siguiente"}</h3>
          <p>
            {r.due > 0 ? (en ? `${r.due} lines are waiting in your review. ` : `Tienes ${r.due} frases esperando en tu repaso. `) : ""}
            <a href={course === "es" ? "/review?c=es" : "/review"}>{en ? "Open your review →" : "Abre tu repaso →"}</a>{" "}
            · <a href={course === "es" ? "/level?c=es" : "/level"}>{en ? "Your level report →" : "Tu informe de nivel →"}</a>
          </p>
          <p className="note">{en ? "Built on this device from your own scores. Scores are your device's estimate, not a certificate." : "Hecho en este dispositivo con tus notas. Las notas son una estimación de tu dispositivo, no un certificado."}</p>
        </>
      )}
    </section>
  );
}
