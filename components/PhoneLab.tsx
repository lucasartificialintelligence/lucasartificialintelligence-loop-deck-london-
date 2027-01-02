"use client";
/**
 * The Phone Lab (2 Jan 2027, review #16): for advanced learners, the line, what the phone heard, the score, and the
 * sounds and slips that keep coming back. From this phone only. The phone's recogniser sometimes tidies up what you
 * said, so this is evidence to look at, not a verdict.
 */
import { useEffect, useState } from "react";
import { readCoach, readHeard, type Heard } from "@/lib/practice-log";
import { loadAttempts } from "@/lib/store";
import { TAG_ES } from "@/lib/tags-es";
import { SLIPS } from "@/content/ninth";

type C = "en" | "es";
const t2 = (c: C, en: string, es: string) => (c === "es" ? en : es);

export default function PhoneLab({ course }: { course: C }) {
  const [rows, setRows] = useState<Heard[]>([]);
  const [sounds, setSounds] = useState<[string, number][]>([]);
  const [slips, setSlips] = useState<[string, number][]>([]);
  useEffect(() => {
    const lesson = course === "en" ? loadAttempts().slice(-40).map((a) => ({ c: "en" as const, target: a.target, heard: a.heard, s: a.scores.overall, at: a.at })) : [];
    setRows([...readHeard().filter((h) => h.c === course), ...lesson].sort((a, b) => b.at.localeCompare(a.at)).slice(0, 40));
    if (course === "en") {
      const n = new Map<string, number>();
      for (const a of loadAttempts()) for (const f of a.flags) n.set(f.tag, (n.get(f.tag) ?? 0) + 1);
      setSounds([...n].sort((a, b) => b[1] - a[1]).slice(0, 6).map(([t, k]) => [(TAG_ES as Record<string, string>)[t] ?? t, k]));
    }
    const c = readCoach(course);
    setSlips(Object.entries(c).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([id, k]) => [SLIPS[course].find((s) => s.id === id)?.title ?? id, k]));
  }, [course]);
  return (
    <>
      {(sounds.length > 0 || slips.length > 0) && (
        <section className="card">
          <h2>{t2(course, "What keeps coming back", "Lo que se repite")}</h2>
          <ul className="plain">
            {sounds.map(([t, k]) => (
              <li key={t}>
                🔊 {t} ×{k}
              </li>
            ))}
            {slips.map(([t, k]) => (
              <li key={t}>
                🧩 {t} ×{k}
              </li>
            ))}
          </ul>
        </section>
      )}
      {rows.length === 0 ? (
        <p className="note">{t2(course, "Nothing yet. Say a few lines in any drill and they appear here.", "Aún nada. Di unas frases en cualquier ejercicio y aparecerán aquí.")}</p>
      ) : (
        <div className="table-wrap">
          <table className="log">
            <thead>
              <tr>
                <th scope="col">{t2(course, "Target", "Frase")}</th>
                <th scope="col">{t2(course, "Heard", "Lo que oyó")}</th>
                <th scope="col">{t2(course, "Estimate", "Estimación")}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i}>
                  <td lang={course}>{r.target}</td>
                  <td lang={course}>{r.heard || "—"}</td>
                  <td>{Math.min(95, Math.round(r.s))}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <p className="small muted">{t2(course, "The phone's estimate, from this phone only. The recogniser sometimes tidies up what you said.", "Estimación del móvil, solo de este móvil. El reconocedor a veces corrige lo que dices.")}</p>
    </>
  );
}
