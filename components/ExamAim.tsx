"use client";
/** On the exams page: which level to look at, from Loop Deck's own stage estimate on this phone. */
import { useEffect, useState } from "react";
import { COURSE_MAP } from "@/content/course-map";
import { readBadges } from "@/lib/course-progress";
import { aimFor } from "@/content/exams";

export default function ExamAim({ course }: { course: "en" | "es" }) {
  const en = course === "es";
  const [lvl, setLvl] = useState<string | null>(null);
  useEffect(() => {
    try {
      const b = readBadges();
      const done = COURSE_MAP[course].filter((s) => b[`${course}:${s.id}`]);
      const placed = JSON.parse(localStorage.getItem(`loopdeck.placed.${course}`) || "null") as { stage?: number } | null;
      const fromPlace = typeof placed?.stage === "number" ? COURSE_MAP[course][placed.stage]?.cefr : undefined;
      setLvl(done.length ? aimFor(done[done.length - 1]!.cefr) : (fromPlace ?? ""));
    } catch {
      setLvl("");
    }
  }, [course]);
  if (lvl === null) return null;
  return (
    <p className="card">
      🎯{" "}
      {lvl
        ? en
          ? `From what you've done here, ${lvl} is a sensible level to look at first. It's Loop Deck's estimate, not a prediction that you'll pass: try the exam's free sample papers before you book.`
          : `Por lo que has hecho aquí, ${lvl} es un nivel razonable para mirar primero. Es una estimación de Loop Deck, no una predicción de que vayas a aprobar: prueba los modelos de examen gratuitos antes de reservar.`
        : en
          ? "Not sure which level? Take the 5-minute placement first; then try the exam's free sample papers."
          : "¿No sabes qué nivel? Haz antes la comprobación rápida de nivel (5 minutos) y luego los modelos de examen gratuitos."}{" "}
      {!lvl && <a href={`/placement${course === "es" ? "?c=es" : ""}`}>{en ? "Quick level check →" : "Comprobación de nivel →"}</a>}
    </p>
  );
}
