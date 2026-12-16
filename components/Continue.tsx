"use client";
/**
 * The front door's one big button: carry on where you left off. The first module not yet passed after the last one
 * started (lib/results.ts moduleRows), or module 1 on a first visit, with the placement check offered beside it.
 */
import { useEffect, useState } from "react";
import { CORE_LESSONS } from "@/lib/lessons-list";
import { moduleRows } from "@/lib/results";
import { loadAttempts } from "@/lib/store";

export default function Continue() {
  const [next, setNext] = useState<{ id: string; module: number; titleEs: string; first: boolean } | null>(null);
  useEffect(() => {
    const all = loadAttempts();
    const rows = moduleRows(all, CORE_LESSONS);
    const going = [...rows].reverse().find((r) => r.status === "going");
    const pick = going ?? rows.find((r) => r.status === "next") ?? rows.find((r) => r.status !== "passed") ?? rows[0]!;
    setNext({ id: pick.id, module: pick.module, titleEs: pick.titleEs, first: !all.length });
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
          ¿Ya sabes algo de inglés? <a href="/lesson/placement">Haz la prueba de nivel (1 minuto)</a>.
        </p>
      )}
    </div>
  );
}
