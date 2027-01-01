"use client";
/**
 * The front door's one big button: carry on where you left off. The first module not yet passed after the last one
 * started (lib/results.ts moduleRows), or module 1 on a first visit, with the placement check offered beside it.
 */
import { useEffect, useState } from "react";
import { CORE_LESSONS } from "@/lib/lessons-list";
import { moduleRows, results } from "@/lib/results";
import { loadAttempts, loadSettings } from "@/lib/store";
import { CARRY_ES, DIALECT_WATCH } from "@/lib/smart-coach";
import { WEEK_GOAL, weekSessions } from "@/lib/streak";
import { readPlace } from "@/lib/resume";

export default function Continue() {
  const [next, setNext] = useState<{ id: string; module: number; titleEs: string; first: boolean } | null>(null);
  const [week, setWeek] = useState<{ n: number; run: number } | null>(null);
  // One thing to listen for today: the weakest habit so far, or the one this Spanish tends to bring, before any history.
  const [cue, setCue] = useState<string | null>(null);
  useEffect(() => {
    const all = loadAttempts();
    const rows = moduleRows(all, CORE_LESSONS);
    const going = [...rows].reverse().find((r) => r.status === "going");
    const pick = going ?? rows.find((r) => r.status === "next") ?? rows.find((r) => r.status !== "passed") ?? rows[0]!;
    setNext({ id: pick.id, module: pick.module, titleEs: pick.titleEs, first: !all.length });
    if (all.length) setWeek({ n: weekSessions(all), run: 0 });
    const weak = (all.length ? results(all, CORE_LESSONS).weakTags[0] : undefined) ?? DIALECT_WATCH[loadSettings().flavour];
    setCue(weak ? CARRY_ES[weak] : null);
  }, []);
  const n = next ?? { id: "l01", module: 1, titleEs: CORE_LESSONS[0]!.titleEs, first: true };
  // 1 Jan: the exact part you stopped at, not just the lesson.
  const [part, setPart] = useState(0);
  const [phrase, setPhrase] = useState("");
  useEffect(() => {
    try {
      setPart(Number(localStorage.getItem(`loopdeck.resume.${n.id}`) || 0));
      setPhrase(readPlace(`/lesson/${n.id}`)?.phrase ?? "");
    } catch {
      /* private mode */
    }
  }, [n.id]);
  return (
    <div className="continue">
      <a className="go" href={`/lesson/${n.id}`} aria-label={`${n.first ? "Empezar" : "Continuar"}: módulo ${n.module}, ${n.titleEs}`}>
        <span className="play">▶</span>
        <strong>{n.first ? "Empezar" : "Continuar"}</strong>
        <small>
          Módulo {n.module} · {n.titleEs}
          {part > 0 ? ` · sigues en la parte ${part + 1}${phrase ? `: «${phrase}»` : ""}` : ""}
        </small>
      </a>
      {n.first && (
        <p className="note">
          Antes de empezar: <a href="/sound-check">prueba tus auriculares y el micrófono (30 s)</a>. ¿Ya sabes algo de inglés? <a href="/lesson/placement">Comprobación rápida de nivel (1 minuto)</a>.
        </p>
      )}
      {cue && <p className="cue">👂 {cue}</p>}
      {/* Four sessions a week, not every day: a missed day never breaks anything. */}
      {week && (
        <p className="note">
          {/* 1 Jan (#44): consistency without a streak: this week's sessions only, no run to break. */}
          Esta semana: {Math.min(week.n, WEEK_GOAL)}/{WEEK_GOAL} sesiones
        </p>
      )}
    </div>
  );
}
