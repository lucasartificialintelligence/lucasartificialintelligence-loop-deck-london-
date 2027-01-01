"use client";
/**
 * The course map (26 Dec, #1). Five stages from A1 to C1, each with plain can-do goals and the activities that teach
 * them. A goal is ✓ once you've finished one of its activities on this phone; a stage glows once half its goals are.
 * Nothing is sent anywhere. An estimate of where you are, never a certificate.
 */
import { useEffect, useState } from "react";
import { COURSE_MAP, kindOf } from "@/content/course-map";
import { lastPlace } from "@/lib/resume";
import { doneSteps } from "@/lib/where";
import { courseProgress, readBadges, PASS } from "@/lib/course-progress";

const T = {
  en: { title: "Your course map", lead: "Five stages from your first words to fine shades of meaning. Each goal says what you'll be able to do, and links to the activities that teach it.", goal: "goals done", here: "You're about here", note: "Ticks come from what you've finished on this device. It's a guide to where you are, not a certificate.", none: "Nothing ticked yet: start anywhere on the first stage.", voices: "The voices speak Spanish from Spain (z and ce sound like th). Latin American Spanish is accepted in every answer, and you can hear it in the Listening room.", exit: "Exit task", goals: (n: number) => `${n} activities`, check: "Not sure where you are? Take the 5-minute check" },
  es: { title: "El mapa de tu curso", lead: "Cinco etapas, de tus primeras palabras a los matices. Cada meta dice lo que sabrás hacer y lleva a las actividades que lo enseñan.", goal: "metas hechas", here: "Vas por aquí", note: "Los ✓ salen de lo que has terminado en este móvil. Es una guía de por dónde vas, no un certificado.", none: "Aún no hay nada marcado: empieza por cualquier actividad de la primera etapa.", voices: "", exit: "Prueba de salida", goals: (n: number) => `${n} actividades`, check: "¿No sabes por dónde vas? Haz la prueba de 5 minutos" },
};
const ICON = ["🌱", "🏙️", "🧭", "🗣️", "🎭"];

export default function CourseMap({ course }: { course: "en" | "es" }) {
  const ui = course === "es" ? "en" : "es";
  const t = T[ui];
  const stages = COURSE_MAP[course];
  const [done, setDone] = useState<Set<string>>(new Set());
  const [resume, setResume] = useState<{ path: string; label: string } | null>(null);
  useEffect(() => setResume(lastPlace(course)), [course]);
  useEffect(() => setDone(doneSteps(stages.flatMap((s) => s.cando.flatMap((d) => d.links.map((l) => l.href))))), [stages]);
  const goalDone = (links: { href: string }[]) => links.some((l) => done.has(l.href));
  const [earned, setEarned] = useState<Record<string, string>>({});
  useEffect(() => setEarned(readBadges()), [done]);
  // Second 30 #7: the placement's result. Stages before it are "tested out": open and optional, not locked.
  const [placed, setPlaced] = useState<number | null>(null);
  const [boss, setBoss] = useState<Record<string, string>>({});
  useEffect(() => {
    try {
      const p = JSON.parse(localStorage.getItem(`loopdeck.placed.${course}`) || "null") as { stage: number } | null;
      setPlaced(typeof p?.stage === "number" ? p.stage : null);
      setBoss(JSON.parse(localStorage.getItem("loopdeck.boss") || "{}") as Record<string, string>);
    } catch {
      /* nothing saved */
    }
  }, [course]);
  const prog = courseProgress(course, done, earned);
  const counts = stages.map((s) => s.cando.filter((d) => goalDone(d.links)).length);
  // "About here": the first stage with fewer than half its goals ticked.
  const found = counts.findIndex((n, i) => n < Math.ceil(stages[i]!.cando.length / 2));
  const here = Math.max(0, placed ?? 0, found);
  const any = counts.some((n) => n > 0);
  return (
    <section className="cmap" aria-label={t.title}>
      <header className="cmap-head">
        <h1>🗺️ {t.title}</h1>
        <p>{t.lead}</p>
        <p className="muted">{any ? t.note : t.none}</p>
        {resume && (
          <p>
            <a className="btn cmap-resume" href={resume.path}>
              ↪ {ui === "en" ? "Carry on" : "Sigue con"}: {resume.label}
            </a>
          </p>
        )}
        {course === "es" && <p className="muted small">{t.voices}</p>}
        <p>
          <a className="btn ghost" href={`/placement${course === "es" ? "?c=es" : ""}`}>📍 {t.check}</a>
        </p>
      </header>
      <ol className="cmap-road">
        {stages.map((s, i) => (
          <li key={s.id} id={s.id} className={`cmap-stage${counts[i]! >= Math.ceil(s.cando.length / 2) ? " cmap-lit" : ""}${i === here ? " cmap-here" : ""}`}>
            <div className="cmap-badge" aria-hidden>
              <span>{ICON[i]}</span>
            </div>
            <h2>
              <span className="cmap-cefr">{s.cefr}</span> {s.title[ui]}
            </h2>
            {i === here && <p className="cmap-you">📍 {t.here}</p>}
            {placed !== null && i < placed && <p className="cmap-tested">✓ {ui === "en" ? "Covered by your level check: dip in if you like." : "Cubierta por tu comprobación de nivel: entra si quieres repasar."}</p>}
            <p className="small">
              <a href={`/boss/${s.id}${course === "es" ? "?c=es" : ""}`}>
                {boss[`${course}:${s.id}`] ? "🏆" : "⚔️"} {ui === "en" ? "Boss level for this stage" : "Nivel final de esta etapa"}
              </a>
            </p>
            <p className="muted">{s.blurb[ui]}</p>
            <p className="cmap-count" aria-label={`${counts[i]} / ${s.cando.length} ${t.goal}`}>
              <span className="cmap-segs" aria-hidden>
                {s.cando.map((d) => (
                  <i key={d.id} className={goalDone(d.links) ? "on" : ""} />
                ))}
              </span>
              {counts[i]}/{s.cando.length} {t.goal}
            </p>
            {(() => {
              // 27 Dec: the badge rule on every stage (lib/course-progress.ts): 80% of the stage's activities.
              const sp = prog.stages[i]!;
              return (
                <p className="cmap-badge-rule">
                  {sp.complete
                    ? ui === "en"
                      ? `🏅 Stage badge earned · ${sp.done}/${sp.total} activities`
                      : `🏅 Insignia de la etapa conseguida · ${sp.done}/${sp.total} actividades`
                    : ui === "en"
                      ? `🔒 Badge at ${Math.round(PASS * 100)}%: ${sp.done}/${sp.total} activities (${sp.pct}%) · ${sp.left} more to go`
                      : `🔒 Insignia al ${Math.round(PASS * 100)} %: ${sp.done}/${sp.total} actividades (${sp.pct} %) · faltan ${sp.left}`}
                </p>
              );
            })()}
            <ul className="cmap-goals">
              {s.cando.map((d) => {
                const ok = goalDone(d.links);
                return (
                  <li key={d.id} className={ok ? "cmap-ok" : ""}>
                    {/* 27 Dec (review #1): goals fold away; the activities show when you open one. */}
                    <details>
                      <summary>
                        <span aria-hidden>{ok ? "✓" : "○"}</span> {d.goal[ui]}
                        {ok && <span className="sr-only"> ({ui === "es" ? "hecho" : "done"})</span>}
                        <small className="cmap-n">{t.goals(d.links.length)}</small>
                      </summary>
                      <span className="cmap-links">
                        {d.links.map((l) => {
                          const k = kindOf(l.href, ui);
                          return (
                            <a key={l.href} href={l.href} className={done.has(l.href) ? "cmap-did" : ""}>
                              <span aria-hidden>{done.has(l.href) ? "✓" : k.icon}</span> <small>{k.label}</small> {l.label[ui]}
                            </a>
                          );
                        })}
                      </span>
                    </details>
                  </li>
                );
              })}
            </ul>
            {s.proof && (
              <p className="cmap-proof">
                <b>🎯 {t.exit}:</b> {s.proof[ui]}
              </p>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
