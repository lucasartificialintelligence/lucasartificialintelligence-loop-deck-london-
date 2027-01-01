"use client";
/** A/B lesson versions (1 Jan, the ninth set #22). Studio PIN. Counts only, from the usage beacons (off until USAGE_COUNTS is on). */
import { useState } from "react";
import { abCounts } from "@/lib/studio-ninth";
import { AB_TESTS } from "@/content/ab-tests";

export default function Page() {
  const [pin, setPin] = useState("");
  const [rows, setRows] = useState<ReturnType<typeof abCounts> | null>(null);
  const [note, setNote] = useState("");
  const load = async () => {
    const r = await fetch("/api/studio/usage", { headers: { "x-studio-pin": pin } });
    const j = (await r.json().catch(() => ({}))) as { rows?: { page: string; views: number }[]; error?: string; off?: boolean };
    if (!r.ok) return setNote(j.error ?? "Couldn't load.");
    setNote(j.off ? "No database connected." : j.error ? "Usage counts aren't switched on, so there's nothing to compare yet." : "");
    setRows(abCounts(j.rows ?? []));
  };
  return (
    <section className="mk">
      <h1>🅰️🅱️ A/B lesson versions</h1>
      <p className="lead">Each device gets version A or B of a test lesson and keeps it. We count starts and finishes per version: no id, no cookie, nothing about anyone.</p>
      <p className="row">
        <input type="password" value={pin} onChange={(e) => setPin(e.target.value)} placeholder="PIN" aria-label="Studio PIN" onKeyDown={(e) => e.key === "Enter" && void load()} />
        <button className="btn" onClick={() => void load()}>Load</button>
      </p>
      {note && <p className="card">{note}</p>}
      <table className="log">
        <thead><tr><th>Test</th><th>What differs</th><th>A: started / finished</th><th>B: started / finished</th></tr></thead>
        <tbody>
          {AB_TESTS.map((t) => {
            const r = rows?.find((x) => x.test === t.id);
            const cell = (x?: { start: number; done: number; rate: number | null }) => (x ? `${x.start} / ${x.done}${x.rate === null ? "" : ` (${x.rate}%)`}` : "—");
            return (
              <tr key={t.id}>
                <td><a href={`/ab/${t.id}${t.course === "es" ? "?c=es" : ""}`}>{t.id}</a></td>
                <td>{t.differs}</td>
                <td>{cell(r?.a)}</td>
                <td>{cell(r?.b)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p className="small muted">A few dozen finishes per side before reading anything into a difference.</p>
    </section>
  );
}
