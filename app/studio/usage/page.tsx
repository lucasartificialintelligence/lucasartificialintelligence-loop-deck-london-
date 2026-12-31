"use client";
/** Usage counts and lesson drop-off (31 Dec, the sixth set #20). Studio PIN. Counts only, when switched on. */
import { useState } from "react";
import { dropOff, refCounts, type Count } from "@/lib/usage-view";
import { ALL_LESSONS } from "@/lib/lessons-list";

export default function Page() {
  const [pin, setPin] = useState("");
  const [rows, setRows] = useState<Count[] | null>(null);
  const [note, setNote] = useState("");
  const load = async () => {
    const r = await fetch("/api/studio/usage", { headers: { "x-studio-pin": pin } });
    const j = (await r.json().catch(() => ({}))) as { rows?: Count[]; error?: string; off?: boolean };
    if (!r.ok) return setNote(j.error ?? "Couldn't load.");
    setNote(j.off ? "No database connected." : j.error ? "Usage counts aren't set up: run supabase/usage.sql and switch USAGE_COUNTS and NEXT_PUBLIC_USAGE_COUNTS on." : "");
    setRows(j.rows ?? []);
  };
  const order = ALL_LESSONS.filter((l) => /^l\d+$/.test(l.id)).map((l) => `/lesson/${l.id}`);
  return (
    <section className="mk">
      <h1>📊 Usage and drop-off</h1>
      <p className="lead">Page views from the last 30 days, counted with no id, no cookie and no IP. Off until you switch it on.</p>
      <p className="row">
        <input type="password" value={pin} onChange={(e) => setPin(e.target.value)} placeholder="PIN" aria-label="Studio PIN" onKeyDown={(e) => e.key === "Enter" && void load()} />
        <button className="btn" onClick={() => void load()}>Load</button>
      </p>
      {note && <p className="card">{note}</p>}
      {rows && (
        <>
          <h2>Lessons in order: who carries on</h2>
          <table className="log">
            <thead><tr><th>Lesson</th><th>Views</th><th>Kept from the one before</th></tr></thead>
            <tbody>{dropOff(rows, order).map((r) => <tr key={r.page}><td>{r.page}</td><td>{r.views}</td><td>{r.kept === null ? "—" : `${r.kept}%`}</td></tr>)}</tbody>
          </table>
          <h2>Ambassador links</h2>
          <ul>{refCounts(rows).map((r) => <li key={r.code}>{r.code}: {r.views}</li>)}</ul>
          <h2>Top pages</h2>
          <ol>{rows.slice(0, 40).map((r) => <li key={r.page}>{r.page}: {r.views}</li>)}</ol>
        </>
      )}
    </section>
  );
}
