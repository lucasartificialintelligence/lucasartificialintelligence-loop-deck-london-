"use client";
/** Course insights: which lines learners find hardest, from the scores they chose to share. Studio PIN required. */
import { useState } from "react";
import type { Insight } from "@/lib/insights";

export default function Insights() {
  const [pin, setPin] = useState("");
  const [data, setData] = useState<{ total: number; rows: Insight[]; lost: { lesson: string; segment: string; count: number }[] } | null>(null);
  const [msg, setMsg] = useState("");
  const load = async () => {
    const r = await fetch("/api/studio/insights", { headers: { "x-studio-pin": pin } });
    const j = (await r.json()) as { total?: number; rows?: Insight[]; lost?: { lesson: string; segment: string; count: number }[]; error?: string };
    if (j.error) return setMsg(j.error);
    setData({ total: j.total || 0, rows: j.rows || [], lost: j.lost || [] });
  };
  return (
    <>
      <h1>Lo más difícil del curso</h1>
      <p className="note">De las notas que los alumnos eligieron compartir (sin audio ni nombres). Solo líneas con 3 intentos o más.</p>
      {!data ? (
        <section className="card">
          <input type="password" value={pin} onChange={(e) => setPin(e.target.value)} placeholder="PIN" onKeyDown={(e) => e.key === "Enter" && void load()} />
          <div className="row">
            <button className="btn" onClick={() => void load()}>
              Ver
            </button>
          </div>
          {msg && <p className="flag">{msg}</p>}
        </section>
      ) : (
        <section className="card">
          <p className="note">{data.total} intentos compartidos.</p>
          {!data.rows.length && <p>Todavía no hay suficientes intentos.</p>}
          {data.rows.map((r) => (
            <div key={`${r.lesson}${r.segment}`} className="seg">
              <div>
                <strong>
                  {r.lesson} · {r.segment}
                </strong>
                <small>
                  {" "}
                  {r.attempts} intentos · {r.flagged}% con un hábito marcado{r.topFlag ? ` (${r.topFlag})` : ""}
                </small>
              </div>
              <strong style={{ color: r.average < 60 ? "var(--bad)" : r.average < 75 ? "var(--near)" : "var(--ok)" }}>{r.average}%</strong>
            </div>
          ))}
          <h3 style={{ marginTop: 18 }}>Dónde dicen que se perdieron</h3>
          {!data.lost.length && <p className="note">Nadie todavía.</p>}
          {data.lost.map((r) => (
            <div key={`${r.lesson}${r.segment}`} className="seg">
              <div>
                {r.lesson} · {r.segment}
              </div>
              <strong>{r.count}</strong>
            </div>
          ))}
        </section>
      )}
    </>
  );
}
