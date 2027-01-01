"use client";
/** CSV import of lessons as drafts (1 Jan, the ninth set #23). Studio PIN. Each lesson is checked, then saved unpublished. */
import { useState } from "react";
import { csvLessons, CSV_COLUMNS } from "@/lib/studio-ninth";
import { checkLesson } from "@/lib/validate";

const EXAMPLE = `lesson,title,title_es,goal_es,module,prompt_es,answer,also
cafe-extra,Café extras,Extras en la cafetería,Pedir extras en una cafetería.,0,Pide leche de avena.,Could I have oat milk?,Can I get oat milk?
cafe-extra,,,,,Pide sin azúcar.,No sugar, please.,`;

export default function Page() {
  const [pin, setPin] = useState("");
  const [text, setText] = useState("");
  const [log, setLog] = useState<string[]>([]);
  const parsed = text.trim() ? csvLessons(text) : { lessons: [], errors: [] };
  const checks = parsed.lessons.map((l) => ({ l, c: checkLesson(l) }));
  const save = async () => {
    const out: string[] = [];
    for (const { l, c } of checks) {
      if ("error" in c) {
        out.push(`${l.id}: ${c.error}`);
        continue;
      }
      const r = await fetch("/api/studio/lesson", { method: "POST", headers: { "content-type": "application/json", "x-studio-pin": pin }, body: JSON.stringify({ script: c.lesson, publish: false }) });
      const j = (await r.json().catch(() => ({}))) as { error?: string };
      out.push(r.ok ? `${l.id}: saved as a draft` : `${l.id}: ${j.error ?? "not saved"}`);
    }
    setLog(out);
  };
  return (
    <section className="mk">
      <h1>📥 Import lessons from a spreadsheet</h1>
      <p className="lead">Paste a CSV (or open one). Every lesson is saved as a draft: nothing is published from here. Record and review in the studio, then publish there.</p>
      <p className="small">Columns: {CSV_COLUMNS.join(", ")}. One row per prompt; the first row of each lesson carries its title. «also» takes more accepted answers, separated by |.</p>
      <p className="row">
        <label className="btn ghost">Open a CSV file <input type="file" accept=".csv,text/csv" className="sr-only" onChange={async (e) => { const f = e.target.files?.[0]; if (f) setText(await f.text()); }} /></label>
        <button className="btn ghost" onClick={() => setText(EXAMPLE)}>Fill in an example</button>
      </p>
      <textarea aria-label="CSV" rows={8} value={text} onChange={(e) => setText(e.target.value)} style={{ width: "100%" }} />
      {parsed.errors.length > 0 && <ul className="card">{parsed.errors.map((e) => <li key={e}>{e}</li>)}</ul>}
      {checks.length > 0 && (
        <table className="log">
          <thead><tr><th>Lesson</th><th>Prompts</th><th>Check</th></tr></thead>
          <tbody>{checks.map(({ l, c }) => <tr key={l.id}><td>{l.id} · {l.title}</td><td>{l.segments.length - 1}</td><td>{"error" in c ? `✗ ${c.error}` : "✓ ready"}</td></tr>)}</tbody>
        </table>
      )}
      <p className="row">
        <input type="password" value={pin} onChange={(e) => setPin(e.target.value)} placeholder="PIN" aria-label="Studio PIN" />
        <button className="btn" onClick={() => void save()} disabled={!checks.length || !pin}>Save as drafts</button>
      </p>
      {log.length > 0 && <ul className="card">{log.map((l) => <li key={l}>{l}</li>)}</ul>}
    </section>
  );
}
