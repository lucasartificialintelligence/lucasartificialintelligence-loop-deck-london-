"use client";
/**
 * Your course goal (27 Dec, the owner: make it completely clear how much of the course you need to finish, the
 * percentage, and that the reward goes into your library). One rule (lib/course-progress.ts): do 80% of a stage's
 * activities for its badge; all 5 badges for the course trophy. Shows where you are, what's next and how many to go,
 * and celebrates a new badge once. Compact on course homes, full on the course map and in the library.
 */
import { useEffect, useState } from "react";
import { courseHrefs, courseProgress, newBadges, readBadges, saveBadges, PASS, type CourseProgress } from "@/lib/course-progress";
import { doneSteps } from "@/lib/where";
import "@/styles/feat-goal.css";

const ICON = ["🌱", "🏙️", "🧭", "🗣️", "🎭"];

export default function CourseGoal({ course, compact = false }: { course: "en" | "es"; compact?: boolean }) {
  const ui = course === "es" ? "en" : "es";
  const en = ui === "en";
  const [p, setP] = useState<CourseProgress | null>(null);
  const [earned, setEarned] = useState<Record<string, string>>({});
  const [fresh, setFresh] = useState<string[]>([]);
  useEffect(() => {
    const before = readBadges();
    const prog = courseProgress(course, doneSteps(courseHrefs(course)), before);
    const nw = newBadges(prog, before);
    setEarned(nw.length ? saveBadges(nw) : before);
    setFresh(nw);
    setP(prog);
  }, [course]);
  if (!p) return null;
  const q = course === "es" ? "?c=es" : "";
  const pass = Math.round(PASS * 100);
  const date = (k: string) => (earned[k] ? new Date(earned[k]!).toLocaleDateString(en ? "en-GB" : "es-ES", { day: "numeric", month: "short", year: "numeric" }) : "");
  return (
    <section className={`cgoal${compact ? " compact" : ""}`} lang={ui} aria-label={en ? "Your course goal" : "Tu meta del curso"}>
      {fresh.length > 0 && (
        <p className="cgoal-new" role="status">
          🎉{" "}
          {fresh.includes(`${course}:trophy`)
            ? en
              ? "You've finished the course! Your course trophy is in your library."
              : "¡Has terminado el curso! Tu trofeo del curso está en tu biblioteca."
            : en
              ? `New badge: ${fresh.map((k) => p.stages.find((s) => `${course}:${s.id}` === k)?.cefr).filter(Boolean).join(", ")}. It's in your library.`
              : `Nueva insignia: ${fresh.map((k) => p.stages.find((s) => `${course}:${s.id}` === k)?.cefr).filter(Boolean).join(", ")}. Ya está en tu biblioteca.`}{" "}
          <a href={`/stars${q}`}>{en ? "See it →" : "Verla →"}</a>
        </p>
      )}
      <div className="cgoal-head">
        <h2>🏁 {en ? "Your course goal" : "Tu meta del curso"}</h2>
        <p className="cgoal-rule">
          {en
            ? `The course has 5 stages (${p.total} activities). Do ${pass}% of a stage's activities (the yellow mark) and its badge goes into your library. Earn all 5 badges and you've finished the course: the course trophy is yours.`
            : `El curso tiene 5 etapas (${p.total} actividades). Haz el ${pass} % de las actividades de una etapa (la marca amarilla) y su insignia pasa a tu biblioteca. Consigue las 5 insignias y habrás terminado el curso: el trofeo del curso es tuyo.`}
        </p>
      </div>
      <div className="cgoal-total">
        <div className="cgoal-bar" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={p.pct} aria-label={en ? "Course finished" : "Curso hecho"}>
          <span style={{ width: `${p.pct}%` }} />
        </div>
        <p>
          <b>{p.pct}%</b> {en ? `of the course · ${p.done} of ${p.total} activities · ${p.badges} of 5 badges` : `del curso · ${p.done} de ${p.total} actividades · ${p.badges} de 5 insignias`}
        </p>
      </div>
      <ol className="cgoal-stages">
        {p.stages.map((s, i) => (
          <li key={s.id} className={s.complete ? "won" : p.next?.id === s.id ? "next" : ""}>
            <span className="cgoal-badge" aria-hidden="true">
              {s.complete ? ICON[i] : "🔒"}
            </span>
            <b>
              {s.cefr} · {s.title[ui]}
            </b>
            <span className="cgoal-mini" aria-hidden="true">
              <span style={{ width: `${Math.min(100, s.pct)}%` }} />
              <i style={{ left: `${pass}%` }} />
            </span>
            <small>
              {s.complete
                ? en
                  ? `✓ Badge earned${date(`${course}:${s.id}`) ? ` · ${date(`${course}:${s.id}`)}` : ""}`
                  : `✓ Insignia conseguida${date(`${course}:${s.id}`) ? ` · ${date(`${course}:${s.id}`)}` : ""}`
                : en
                  ? `${s.pct}% · ${s.done}/${s.total} · ${s.left} more for the badge`
                  : `${s.pct} % · ${s.done}/${s.total} · faltan ${s.left} para la insignia`}
            </small>
          </li>
        ))}
        <li className={`trophy${p.trophy ? " won" : ""}`}>
          <span className="cgoal-badge" aria-hidden="true">
            {p.trophy ? "🏆" : "🔒"}
          </span>
          <b>{en ? "Course trophy" : "Trofeo del curso"}</b>
          <small>{p.trophy ? (en ? `✓ Course finished${date(`${course}:trophy`) ? ` · ${date(`${course}:trophy`)}` : ""}` : `✓ Curso terminado${date(`${course}:trophy`) ? ` · ${date(`${course}:trophy`)}` : ""}`) : en ? `All 5 badges · ${p.badges}/5 so far` : `Las 5 insignias · llevas ${p.badges}/5`}</small>
        </li>
      </ol>
      <p className="cgoal-links">
        {p.next && (
          <a className="btn" href={`/map${q}#${p.next.id}`}>
            {en ? `Next: ${p.next.cefr} ${p.next.title.en} →` : `Lo siguiente: ${p.next.cefr} ${p.next.title.es} →`}
          </a>
        )}
        <a className="btn ghost" href={`/stars${q}`}>
          ⭐ {en ? "Your library" : "Tu biblioteca"}
        </a>
        <a className="btn ghost" href={`/level${q}`}>
          📋 {en ? "Your level report" : "Tu informe de nivel"}
        </a>
      </p>
      {!compact && (
        <p className="muted small">
          {en
            ? "Extra labs, podcasts, films and songs earn stars too, but aren't needed for the badges. Badges are this device's own record of what you've done, never taken away, and not a certificate."
            : "Los laboratorios extra, pódcasts, cortos y canciones también dan estrellas, pero no hacen falta para las insignias. Las insignias son el registro de este dispositivo de lo que has hecho: nunca se pierden y no son un certificado."}
        </p>
      )}
    </section>
  );
}
