"use client";
/**
 * The front door's one big button: carry on where you left off. The first module not yet passed after the last one
 * started (lib/results.ts moduleRows), or module 1 on a first visit, with the placement check offered beside it.
 */
import { useEffect, useState } from "react";
import { CORE_LESSONS } from "@/lib/lessons-list";
import { moduleRows } from "@/lib/results";
import { loadAttempts } from "@/lib/store";
import { WEEK_GOAL, weekSessions, weeksInARow } from "@/lib/streak";

export default function Continue() {
  const [next, setNext] = useState<{ id: string; module: number; titleEs: string; first: boolean } | null>(null);
  const [week, setWeek] = useState<{ n: number; run: number } | null>(null);
  useEffect(() => {
    const all = loadAttempts();
    const rows = moduleRows(all, CORE_LESSONS);
    const going = [...rows].reverse().find((r) => r.status === "going");
    const pick = going ?? rows.find((r) => r.status === "next") ?? rows.find((r) => r.status !== "passed") ?? rows[0]!;
    setNext({ id: pick.id, module: pick.module, titleEs: pick.titleEs, first: !all.length });
    if (all.length) setWeek({ n: weekSessions(all), run: weeksInARow(all) });
  }, []);
  const n = next ?? { id: "l01", module: 1, titleEs: CORE_LESSONS[0]!.titleEs, first: true };
  return (
    <div className="continue">
      <a className="go" href={`/lesson/${n.id}`} aria-label={`${n.first ? "Empezar" : "Continuar"}: módulo ${n.module}, ${n.titleEs}`}>
        <span className="play">▶</span>
        <strong>{n.first ? "Empezar" : "Continuar"}</strong>
        <small>
          Módulo {n.module} · {n.titleEs}
        </small>
      </a>
      {n.first && (
        <p className="note">
          Antes de empezar: <a href="/sound-check">prueba tus auriculares y el micrófono (30 s)</a>. ¿Ya sabes algo de inglés? <a href="/lesson/placement">Prueba de nivel (1 minuto)</a>.
        </p>
      )}
      {/* Four sessions a week, not every day: a missed day never breaks anything. */}
      {week && (
        <p className="note">
          Esta semana: {Math.min(week.n, WEEK_GOAL)}/{WEEK_GOAL} sesiones{week.run > 1 ? ` · ${week.run} semanas seguidas` : ""}
        </p>
      )}
    </div>
  );
}
