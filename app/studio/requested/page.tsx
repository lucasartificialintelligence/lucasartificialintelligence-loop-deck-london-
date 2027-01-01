"use client";
/** Packs from learner requests (1 Jan, the ninth set #20). Studio PIN. Pick requests, write the model lines, copy a pack section. Nothing is published from here. */
import { useState } from "react";
import { groupRequests } from "@/lib/usage-view";
import { requestPackSnippet } from "@/lib/studio-ninth";

export default function Page() {
  const [pin, setPin] = useState("");
  const [note, setNote] = useState("");
  const [groups, setGroups] = useState<ReturnType<typeof groupRequests>>([]);
  const [pick, setPick] = useState<Record<string, string>>({});
  const [id, setId] = useState("requested");
  const [title, setTitle] = useState("From your requests");
  const load = async () => {
    const r = await fetch("/api/requests", { headers: { "x-studio-pin": pin } });
    const j = (await r.json().catch(() => ({}))) as { requests?: { text: string }[]; error?: string };
    if (!r.ok) return setNote(j.error ?? "Couldn't load.");
    setGroups(groupRequests(j.requests ?? []));
    setNote((j.requests ?? []).length ? "" : "No requests yet (or no database connected).");
  };
  const chosen = Object.entries(pick).map(([ask, model]) => ({ ask, model }));
  const snippet = requestPackSnippet({ id, title, lines: chosen });
  return (
    <section className="mk">
      <h1>📬 Packs from learner requests</h1>
      <p className="lead">The phrases learners asked for, most asked first. Tick the ones to teach, write the line the way a local would say it, and copy a pack section for content/life-packs.ts.</p>
      <p className="row">
        <input type="password" value={pin} onChange={(e) => setPin(e.target.value)} placeholder="PIN" aria-label="Studio PIN" onKeyDown={(e) => e.key === "Enter" && void load()} />
        <button className="btn" onClick={() => void load()}>Load</button>
      </p>
      {note && <p className="card">{note}</p>}
      {groups.length > 0 && (
        <table className="log">
          <thead><tr><th>Use</th><th>Request</th><th>Asked</th><th>Model line (you write it)</th></tr></thead>
          <tbody>
            {groups.map((g) => {
              const on = g.text in pick;
              return (
                <tr key={g.text}>
                  <td><input type="checkbox" aria-label={`Use: ${g.text}`} checked={on} onChange={() => { const n = { ...pick }; if (on) delete n[g.text]; else n[g.text] = ""; setPick(n); }} /></td>
                  <td>{g.text}</td>
                  <td>{g.n}</td>
                  <td>{on && <input aria-label={`Model line for: ${g.text}`} value={pick[g.text]} onChange={(e) => setPick({ ...pick, [g.text]: e.target.value })} />}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
      {chosen.length > 0 && (
        <>
          <p className="row">
            <label>Section id <input value={id} onChange={(e) => setId(e.target.value.replace(/[^a-z0-9-]/g, ""))} /></label>
            <label>Title <input value={title} onChange={(e) => setTitle(e.target.value)} /></label>
          </p>
          <pre className="card">{snippet}</pre>
          <button className="btn" onClick={() => void navigator.clipboard?.writeText(snippet)} disabled={chosen.some((c) => !c.model.trim())}>Copy the section</button>
          <p className="small muted">Every model line needs a native check before it ships. Then list the pack on /requested.</p>
        </>
      )}
    </section>
  );
}
