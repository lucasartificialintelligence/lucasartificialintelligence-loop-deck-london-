"use client";
/**
 * The course map (26 Dec, #1). Five stages from A1 to C1, each with plain can-do goals and the activities that teach
 * them. A goal is ✓ once you've finished one of its activities on this phone; a stage glows once half its goals are.
 * Nothing is sent anywhere. An estimate of where you are, never a certificate.
 */
import { useEffect, useState } from "react";
import { COURSE_MAP } from "@/content/course-map";
import { doneSteps } from "@/lib/where";

const T = {
  en: { title: "Your course map", lead: "Five stages from your first words to fine shades of meaning. Each goal says what you'll be able to do, and links to the activities that teach it.", goal: "goals done", here: "You're about here", note: "Ticks come from what you've finished on this phone. It's a guide to where you are, not a certificate.", none: "Nothing ticked yet: start anywhere on the first stage.", check: "Not sure where you are? Take the 5-minute check" },
  es: { title: "El mapa de tu curso", lead: "Cinco etapas, de tus primeras palabras a los matices. Cada meta dice lo que sabrás hacer y lleva a las actividades que lo enseñan.", goal: "metas hechas", here: "Vas por aquí", note: "Los ✓ salen de lo que has terminado en este móvil. Es una guía de por dónde vas, no un certificado.", none: "Aún no hay nada marcado: empieza por cualquier actividad de la primera etapa.", check: "¿No sabes por dónde vas? Haz la prueba de 5 minutos" },
};
const ICON = ["🌱", "🏙️", "🧭", "🗣️", "🎭"];

export default function CourseMap({ course }: { course: "en" | "es" }) {
  const ui = course === "es" ? "en" : "es";
  const t = T[ui];
  const stages = COURSE_MAP[course];
  const [done, setDone] = useState<Set<string>>(new Set());
  useEffect(() => setDone(doneSteps(stages.flatMap((s) => s.cando.flatMap((d) => d.links.map((l) => l.href))))), [stages]);
  const goalDone = (links: { href: string }[]) => links.some((l) => done.has(l.href));
  const counts = stages.map((s) => s.cando.filter((d) => goalDone(d.links)).length);
  // "About here": the first stage with fewer than half its goals ticked.
  const here = Math.max(0, counts.findIndex((n, i) => n < Math.ceil(stages[i]!.cando.length / 2)));
  const any = counts.some((n) => n > 0);
  return (
    <section className="cmap" aria-label={t.title}>
      <header className="cmap-head">
        <h1>🗺️ {t.title}</h1>
        <p>{t.lead}</p>
        <p className="muted">{any ? t.note : t.none}</p>
        <p>
          <a className="btn ghost" href={`/placement${course === "es" ? "?c=es" : ""}`}>📍 {t.check}</a>
        </p>
      </header>
      <ol className="cmap-road">
        {stages.map((s, i) => (
          <li key={s.id} className={`cmap-stage${counts[i]! >= Math.ceil(s.cando.length / 2) ? " cmap-lit" : ""}${i === here ? " cmap-here" : ""}`}>
            <div className="cmap-badge" aria-hidden>
              <span>{ICON[i]}</span>
            </div>
            <h2>
              <span className="cmap-cefr">{s.cefr}</span> {s.title[ui]}
            </h2>
            {i === here && <p className="cmap-you">📍 {t.here}</p>}
            <p className="muted">{s.blurb[ui]}</p>
            <p className="cmap-count" aria-label={`${counts[i]} / ${s.cando.length} ${t.goal}`}>
              <span className="cmap-bar">
                <span style={{ width: `${(counts[i]! / s.cando.length) * 100}%` }} />
              </span>{" "}
              {counts[i]}/{s.cando.length} {t.goal}
            </p>
            <ul className="cmap-goals">
              {s.cando.map((d) => {
                const ok = goalDone(d.links);
                return (
                  <li key={d.id} className={ok ? "cmap-ok" : ""}>
                    <b>
                      <span aria-hidden>{ok ? "✓" : "○"}</span> {d.goal[ui]}
                      {ok && <span className="sr-only"> ({ui === "es" ? "hecho" : "done"})</span>}
                    </b>
                    <span className="cmap-links">
                      {d.links.map((l) => (
                        <a key={l.href} href={l.href} className={done.has(l.href) ? "cmap-did" : ""}>
                          {done.has(l.href) ? "✓ " : ""}
                          {l.label[ui]}
                        </a>
                      ))}
                    </span>
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
