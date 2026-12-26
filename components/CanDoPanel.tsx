"use client";
/**
 * Progress as skills (26 Dec, #33): the can-do goals you've reached, from what you've actually finished on this phone,
 * stage by stage. Shown above the stars and counts. A guide, not a certificate.
 */
import { useEffect, useState } from "react";
import { COURSE_MAP } from "@/content/course-map";
import { doneSteps } from "@/lib/where";

export default function CanDoPanel({ course }: { course: "en" | "es" }) {
  const ui = course === "es" ? "en" : "es";
  const stages = COURSE_MAP[course];
  const [done, setDone] = useState<Set<string> | null>(null);
  useEffect(() => setDone(doneSteps(stages.flatMap((s) => s.cando.flatMap((d) => d.links.map((l) => l.href))))), [stages]);
  if (!done) return null;
  const can = stages.flatMap((s) => s.cando.filter((d) => d.links.some((l) => done.has(l.href))).map((d) => ({ s, d })));
  const nextStage = stages.find((s) => s.cando.some((d) => !d.links.some((l) => done.has(l.href))));
  const nextGoal = nextStage?.cando.find((d) => !d.links.some((l) => done.has(l.href)));
  return (
    <section className="cando">
      <h2>{ui === "en" ? "What you can do now" : "Lo que ya sabes hacer"}</h2>
      {can.length ? (
        <ul className="cando-list">
          {can.map(({ s, d }) => (
            <li key={s.id + d.id}>
              <span className="cmap-cefr">{s.cefr}</span> ✓ {d.goal[ui]}
            </li>
          ))}
        </ul>
      ) : (
        <p className="muted">{ui === "en" ? "Nothing ticked yet. Finish one activity and your first can-do appears here." : "Aún no hay nada. Termina una actividad y aquí aparecerá lo primero que sabes hacer."}</p>
      )}
      {nextGoal && nextStage && (
        <p className="cando-next">
          {ui === "en" ? "Next:" : "Lo siguiente:"} <b>{nextGoal.goal[ui]}</b> ·{" "}
          <a href={nextGoal.links[0]!.href}>{nextGoal.links[0]!.label[ui]} →</a>
        </p>
      )}
      <p className="muted small">
        <a href={`/map${course === "es" ? "?c=es" : ""}`}>{ui === "en" ? "See the whole course map" : "Ver el mapa del curso"}</a> ·{" "}
        {ui === "en" ? "A guide to where you are, not a certificate." : "Una guía de por dónde vas, no un certificado."}
      </p>
    </section>
  );
}
