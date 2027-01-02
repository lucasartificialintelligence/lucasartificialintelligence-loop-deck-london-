"use client";
/**
 * The ninth set (1 Jan 2027), teacher side: a class challenge week (#17), the department overview (#18) and the
 * end-of-term speaking report (#19). Seat numbers only, kept on the teacher's device. No league tables.
 */
import "@/styles/feat-ninth.css";
import { useEffect, useState } from "react";
import { challengeTotal, CRIT, mergeHeat, parseHeat, termReport, type HeatFile } from "@/lib/teach-ninth";

type C = "en" | "es";
const get = <X,>(k: string, d: X): X => {
  try {
    const v = localStorage.getItem(k);
    return v ? (JSON.parse(v) as X) : d;
  } catch {
    return d;
  }
};
const put = (k: string, v: unknown) => {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch {
    /* not kept */
  }
};

export function ChallengeWeek() {
  const key = "loopdeck.teach.challenge";
  const [st, setSt] = useState<{ target: number; seats: number; tallies: Record<string, number> }>({ target: 300, seats: 30, tallies: {} });
  useEffect(() => setSt(get(key, { target: 300, seats: 30, tallies: {} })), []);
  const save = (n: typeof st) => (setSt(n), put(key, n));
  const bump = (s: number, d: number) => save({ ...st, tallies: { ...st.tallies, [s]: Math.max(0, (st.tallies[s] ?? 0) + d) } });
  const t = challengeTotal(st.tallies, st.target);
  return (
    <>
      <div className="row">
        <label>
          Class target (phrases said){" "}
          <input type="number" min={10} max={5000} value={st.target} onChange={(e) => save({ ...st, target: Math.max(10, Number(e.target.value) || 10) })} style={{ width: "6em" }} />
        </label>
        <label>
          Seats <input type="number" min={1} max={40} value={st.seats} onChange={(e) => save({ ...st, seats: Math.max(1, Math.min(40, Number(e.target.value) || 1)) })} style={{ width: "5em" }} />
        </label>
        <button className="btn ghost small" onClick={() => save({ ...st, tallies: {} })}>
          New week
        </button>
      </div>
      <div className="ch-meter" role="progressbar" aria-label="Class total" aria-valuemin={0} aria-valuemax={st.target} aria-valuenow={t.total}>
        <span style={{ width: `${t.share}%` }} />
      </div>
      <p className="say-big">
        {t.total} / {st.target} {t.done ? "🎉 Target reached together!" : ""}
      </p>
      <p className="small">One shared total for the whole class. Seats are in seat order; there's no ranking and no one is singled out.</p>
      <div className="seat-grid">
        {Array.from({ length: st.seats }, (_, i) => i + 1).map((s) => (
          <div key={s} className="seat-tile">
            <span>Seat {s}</span>
            <button className="btn small" onClick={() => bump(s, 1)} aria-label={`Seat ${s}: add one`}>
              +1
            </button>
            <button className="btn ghost small" onClick={() => bump(s, -1)} aria-label={`Seat ${s}: take one away`}>
              −1
            </button>
          </div>
        ))}
      </div>
    </>
  );
}

export function DepartmentOverview() {
  const [files, setFiles] = useState<{ label: string; file: HeatFile }[]>([]);
  const [bad, setBad] = useState<string[]>([]);
  const add = async (list: FileList | null) => {
    if (!list) return;
    const ok: { label: string; file: HeatFile }[] = [];
    const no: string[] = [];
    for (const f of Array.from(list)) {
      const h = parseHeat(await f.text());
      if (h) ok.push({ label: `Class ${files.length + ok.length + 1}`, file: h });
      else no.push(f.name);
    }
    setFiles([...files, ...ok]);
    setBad(no);
  };
  const rows = mergeHeat(files);
  return (
    <>
      <p>Each teacher exports their class heatmap (“Export for the department” on /teach/heatmap) and sends you the file. Add them all here. Nothing is uploaded: the files are read in this browser.</p>
      <label className="btn">
        Add heatmap files <input type="file" accept="application/json,.json" multiple onChange={(e) => add(e.target.files)} className="sr-only" />
      </label>
      {bad.length > 0 && <p className="note">Not a Loop Deck heatmap: {bad.join(", ")}</p>}
      {files.length > 0 && (
        <>
          <p className="small">{files.length} class file(s). Classes are numbered in the order you added them.</p>
          <div className="six-scroll" tabIndex={0} role="region" aria-label="Department overview">
            <table className="log">
              <thead>
                <tr>
                  <th scope="col">Lesson</th>
                  <th scope="col">Line</th>
                  <th scope="col">Marked</th>
                  <th scope="col">Got it</th>
                  {files.map((f) => (
                    <th key={f.label} scope="col">
                      {f.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={`${r.lesson}|${r.line}`}>
                    <td>{r.lesson}</td>
                    <td lang="es">{r.line}</td>
                    <td>{r.marked}</td>
                    <td>{r.gotShare === null ? "—" : `${r.gotShare}%`}</td>
                    {files.map((f) => {
                      const c = r.classes.find((x) => x.label === f.label);
                      return <td key={f.label}>{c && c.marked ? `${c.got}✓ ${c.nearly}~ ${c.not}✗` : "—"}</td>;
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </>
  );
}

export function TermReport({ course }: { course: C }) {
  const [rows, setRows] = useState<ReturnType<typeof termReport>>([]);
  useEffect(() => setRows(termReport(get(`loopdeck.teach.assess.${course}`, {}))), [course]);
  if (!rows.length) return <p className="note">No marks yet. Mark seats on /teach/assess first; this report is built from those marks.</p>;
  return (
    <>
      <p className="no-print">
        <button className="btn" onClick={() => window.print()}>
          🖨️ Print the reports
        </button>{" "}
        <button
          className="btn ghost"
          onClick={() => {
            // 1 Jan 2027 (#27): seat numbers and marks only, for the department term pack.
            const blob = new Blob([JSON.stringify({ kind: "loopdeck-term", course, marks: get(`loopdeck.teach.assess.${course}`, {}) })], { type: "application/json" });
            const a = document.createElement("a");
            a.href = URL.createObjectURL(blob);
            a.download = `term-${course}.json`;
            a.click();
            URL.revokeObjectURL(a.href);
          }}
        >
          Export for the department
        </button>
      </p>
      <p className="small muted">One card per seat, from your marks (1–4). Write the pupil's name by hand on the printout if you need to: Loop Deck never stores it.</p>
      <div className="term-cards">
        {rows.map((r) => (
          <section key={r.seat} className="card term-card">
            <h2>Seat {r.seat} · speaking this term</h2>
            <table className="log">
              <tbody>
                {CRIT.map((c) => (
                  <tr key={c}>
                    <th scope="row">{c}</th>
                    <td>{r.marks[c] ?? "—"} / 4</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p>
              <strong>Strength:</strong> {r.strength}.
            </p>
            <p>
              <strong>Next step:</strong> {r.next}.
            </p>
            <p className="small muted">Average {r.avg} / 4 · teacher's marks, not an exam grade.</p>
          </section>
        ))}
      </div>
    </>
  );
}
