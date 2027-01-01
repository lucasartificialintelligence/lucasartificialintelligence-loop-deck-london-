"use client";
/**
 * Repair phrases first (1 Jan 2027, review #10): before any conversation, the three lines that get you out of trouble
 * — slower, again, I don't understand — said once each. Not skippable, but never a dead end: where the phone can't
 * score, "I said it" counts. Done once per course, remembered on this phone.
 */
import { useEffect, useState, type ReactNode } from "react";
import { SayCheck } from "@/components/MakePlay";

type C = "en" | "es";
export const REPAIR_LINES: Record<C, string[]> = {
  es: ["Más despacio, por favor.", "¿Puedes repetirlo, por favor?", "Perdona, no entiendo."],
  en: ["Could you speak more slowly, please?", "Sorry, could you say that again?", "Sorry, I don't understand."],
};
export const repairKey = (c: C) => `loopdeck.repairReady.${c}`;

export default function RepairGate({ course, children }: { course: C; children: ReactNode }) {
  const en = course === "es";
  const lines = REPAIR_LINES[course];
  const [ready, setReady] = useState<boolean | null>(null);
  const [done, setDone] = useState<Record<number, boolean>>({});
  useEffect(() => {
    try {
      setReady(localStorage.getItem(repairKey(course)) === "1");
    } catch {
      setReady(false);
    }
  }, [course]);
  const mark = (i: number) => {
    const n = { ...done, [i]: true };
    setDone(n);
    if (lines.every((_, k) => n[k])) {
      try {
        localStorage.setItem(repairKey(course), "1");
      } catch {
        /* not kept: asked again next time */
      }
      setReady(true);
    }
  };
  if (ready === null) return null;
  if (ready) return <>{children}</>;
  return (
    <section className="card" aria-label={en ? "Rescue phrases first" : "Primero, las frases de rescate"}>
      <h2>🛟 {en ? "First, three lines that get you out of trouble" : "Primero, tres frases que te sacan de apuros"}</h2>
      <p className="small">{en ? "Say each one once. Then every conversation is open." : "Di cada una una vez. Después, todas las conversaciones quedan abiertas."}</p>
      {lines.map((l, i) => (
        <div key={l} className="big-line">
          <p className="say-big">
            {done[i] ? "✅ " : ""}
            {l}
          </p>
          <SayCheck target={l} lang={course} ui={en ? "en" : "es"} onScore={(n) => n >= 60 && mark(i)} />
          {!done[i] && (
            <button className="btn ghost small" onClick={() => mark(i)}>
              {en ? "I said it" : "Ya lo he dicho"}
            </button>
          )}
        </div>
      ))}
    </section>
  );
}
