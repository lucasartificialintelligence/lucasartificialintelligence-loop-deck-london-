"use client";
/** Hard-line alerts (1 Jan, the ninth set #21). Studio PIN. From scores learners chose to share: the lines most of them miss. */
import { useState } from "react";
import { hardLines } from "@/lib/studio-ninth";
import type { Insight } from "@/lib/insights";

export default function Page() {
  const [pin, setPin] = useState("");
  const [rows, setRows] = useState<Insight[] | null>(null);
  const [note, setNote] = useState("");
  const [min, setMin] = useState(5);
  const [below, setBelow] = useState(55);
  const load = async () => {
    const r = await fetch("/api/studio/insights", { headers: { "x-studio-pin": pin } });
    const j = (await r.json().catch(() => ({}))) as { rows?: Insight[]; error?: string };
    if (!r.ok) return setNote(j.error ?? "Couldn't load.");
    setNote("");
    setRows(j.rows ?? []);
  };
  const alerts = rows ? hardLines(rows, { minAttempts: min, below }) : [];
  return (
    <section className="mk">
      <h1>🚨 Hard-line alerts</h1>
      <p className="lead">Lines most learners miss, worst first, so you can add a tip card, slow the model down or split the line. Only learners who chose to share scores count.</p>
      <p className="row">
        <input type="password" value={pin} onChange={(e) => setPin(e.target.value)} placeholder="PIN" aria-label="Studio PIN" onKeyDown={(e) => e.key === "Enter" && void load()} />
        <button className="btn" onClick={() => void load()}>Load</button>
        <label>At least <input type="number" min={2} max={100} value={min} onChange={(e) => setMin(Number(e.target.value) || 5)} style={{ width: "4em" }} /> attempts</label>
        <label>Average under <input type="number" min={10} max={95} value={below} onChange={(e) => setBelow(Number(e.target.value) || 55)} style={{ width: "4em" }} />%</label>
      </p>
      {note && <p className="card">{note}</p>}
      {rows && !alerts.length && <p className="card">No line is under {below}% with {min}+ attempts. {rows.length ? "" : "No shared scores yet (Supabase and learner sharing need to be on)."}</p>}
      {alerts.length > 0 && (
        <table className="log">
          <thead><tr><th>Lesson</th><th>Line</th><th>Attempts</th><th>Average</th><th>Most common problem</th></tr></thead>
          <tbody>
            {alerts.map((a) => (
              <tr key={`${a.lesson}|${a.segment}`}>
                <td>{a.lesson}</td><td>{a.segment}</td><td>{a.attempts}</td><td>{a.average}%</td><td>{a.topFlag ?? "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
