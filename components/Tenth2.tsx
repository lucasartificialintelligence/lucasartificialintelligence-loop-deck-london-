"use client";
/**
 * The tenth set (1 Jan 2027, late): job interviews for every job (#14), and the teacher (#12, #25–27) and studio
 * (#28–29) tools. Seat numbers only; everything stays in this browser.
 */
import "@/styles/feat-ninth.css";
import { useEffect, useState } from "react";
import { BranchTalk } from "@/components/Eighth";
import { WORK } from "@/content/more-3";
import { interviewFor } from "@/content/tenth";
import { SUBJECTS } from "@/content/subjects";
import { CRIT } from "@/lib/teach-ninth";
import { contentGaps, mergeTerm, parseTerm, reviewItems, type TermFile } from "@/lib/tenth";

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

export function Interview({ course }: { course: C }) {
  const jobs = WORK[course];
  const [j, setJ] = useState(0);
  const en = course === "es";
  const job = jobs[j]!;
  return (
    <>
      <label>
        {en ? "The job" : "El trabajo"}{" "}
        <select value={j} onChange={(e) => setJ(Number(e.target.value))}>
          {jobs.map((x, i) => (
            <option key={x.id} value={i}>
              {x.icon} {x.title}
            </option>
          ))}
        </select>
      </label>
      <p className="small">
        <a href={`/work/${job.id}${en ? "?c=es" : ""}`}>{en ? `The phrases for this job first →` : `Primero, las frases de este trabajo →`}</a>
      </p>
      <BranchTalk key={job.id} course={course} branches={[interviewFor(course, job.title)]} />
    </>
  );
}

/* #12 Topic of the week card */
export function TopicCard() {
  const [s, setS] = useState(0);
  const [t, setT] = useState(0);
  const sub = SUBJECTS[s]!;
  const topics = [...sub.ks3.map((x) => ({ ks: "KS3", x })), ...sub.ks4.map((x) => ({ ks: "KS4", x }))];
  const tp = topics[t] ?? topics[0]!;
  return (
    <>
      <div className="row no-print">
        <label>
          Subject{" "}
          <select value={s} onChange={(e) => (setS(Number(e.target.value)), setT(0))}>
            {SUBJECTS.map((x, i) => (
              <option key={x.id} value={i}>
                {x.title[1]}
              </option>
            ))}
          </select>
        </label>
        <label>
          Topic{" "}
          <select value={t} onChange={(e) => setT(Number(e.target.value))}>
            {topics.map((x, i) => (
              <option key={x.x.id} value={i}>
                {x.ks} · {x.x.title[1]}
              </option>
            ))}
          </select>
        </label>
        <button className="btn" onClick={() => window.print()}>
          🖨️ Print
        </button>
      </div>
      <section className="card term-card">
        <h2>
          {sub.icon} Topic of the week · {tp.ks} · {tp.x.title[1]} / <span lang="es">{tp.x.title[0]}</span>
        </h2>
        <table className="log">
          <tbody>
            {tp.x.words.map(([es, en]) => (
              <tr key={en}>
                <td>{en}</td>
                <td lang="es">{es}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <h3>Say it this week</h3>
        <ul>
          {tp.x.lines.map(([es, en]) => (
            <li key={en}>
              {en} · <span lang="es">{es}</span>
            </li>
          ))}
        </ul>
        <p className="small">
          Practise at home: lucasartificialintelligence-loop-de.vercel.app/subjects/{sub.id}
        </p>
      </section>
    </>
  );
}

/* #25 Seat-code class quiz: spoken answers, marked by the teacher */
export function ClassQuiz() {
  const key = "loopdeck.teach.quiz";
  const [st, setSt] = useState<{ seats: number; q: string[]; marks: Record<string, 0 | 1 | 2> }>({ seats: 30, q: ["", "", "", "", ""], marks: {} });
  const [at, setAt] = useState(0);
  const [seat, setSeat] = useState(1);
  useEffect(() => setSt(get(key, { seats: 30, q: ["", "", "", "", ""], marks: {} })), []);
  const save = (n: typeof st) => (setSt(n), put(key, n));
  const mark = (v: 1 | 2) => {
    save({ ...st, marks: { ...st.marks, [`${at}:${seat}`]: v } });
    setSeat(1 + Math.floor(Math.random() * st.seats));
  };
  const right = Object.entries(st.marks).filter(([k, v]) => k.startsWith(`${at}:`) && v === 1).length;
  const asked = Object.keys(st.marks).filter((k) => k.startsWith(`${at}:`)).length;
  return (
    <>
      <div className="row">
        <label>
          Seats <input type="number" min={1} max={40} value={st.seats} onChange={(e) => save({ ...st, seats: Math.max(1, Math.min(40, Number(e.target.value) || 1)) })} style={{ width: "5em" }} />
        </label>
        <button className="btn ghost small" onClick={() => save({ ...st, marks: {} })}>
          Clear marks
        </button>
      </div>
      <ol>
        {st.q.map((q, i) => (
          <li key={i}>
            <input aria-label={`Question ${i + 1}`} value={q} placeholder="Type a question to ask aloud" onChange={(e) => save({ ...st, q: st.q.map((x, k) => (k === i ? e.target.value : x)) })} style={{ width: "100%" }} />{" "}
            <button className={`btn small ${at === i ? "" : "ghost"}`} onClick={() => setAt(i)}>
              Ask this
            </button>
          </li>
        ))}
      </ol>
      <section className="card big-line">
        <p className="say-big">{st.q[at] || `Question ${at + 1}`}</p>
        <p>
          Cold call: <strong>seat {seat}</strong>{" "}
          <button className="btn ghost small" onClick={() => setSeat(1 + Math.floor(Math.random() * st.seats))}>
            Another seat
          </button>
        </p>
        <div className="row">
          <button className="btn" onClick={() => mark(1)}>
            ✓ Got it
          </button>
          <button className="btn ghost" onClick={() => mark(2)}>
            Not yet
          </button>
        </div>
        <p className="small">
          This question: {right} of {asked} asked got it. Marks by seat number only, on this device.
        </p>
      </section>
    </>
  );
}

/* #26 Lesson starter generator from a subject topic */
export function StarterMaker() {
  const [s, setS] = useState(0);
  const [t, setT] = useState(0);
  const [seed, setSeed] = useState(1);
  const sub = SUBJECTS[s]!;
  const topics = [...sub.ks3, ...sub.ks4];
  const tp = topics[t] ?? topics[0]!;
  const rot = <X,>(xs: X[], n: number) => xs.map((_, i) => xs[(i + n) % xs.length]!);
  const words = rot(tp.words, seed).slice(0, 3);
  const line = rot(tp.lines, seed)[0]!;
  return (
    <>
      <div className="row no-print">
        <label>
          Subject{" "}
          <select value={s} onChange={(e) => (setS(Number(e.target.value)), setT(0))}>
            {SUBJECTS.map((x, i) => (
              <option key={x.id} value={i}>
                {x.title[1]}
              </option>
            ))}
          </select>
        </label>
        <label>
          Topic{" "}
          <select value={t} onChange={(e) => setT(Number(e.target.value))}>
            {topics.map((x, i) => (
              <option key={x.id} value={i}>
                {x.title[1]}
              </option>
            ))}
          </select>
        </label>
        <button className="btn ghost" onClick={() => setSeed(seed + 1)}>
          🔀 Another
        </button>
        <button className="btn" onClick={() => window.print()}>
          🖨️ Print
        </button>
      </div>
      <section className="card term-card">
        <h2>5-minute starter · {tp.title[1]}</h2>
        <ol>
          <li>
            <strong>Hear and repeat (1 min):</strong> {words.map(([es, en]) => `${en} / ${es}`).join(" · ")}
          </li>
          <li>
            <strong>Say it in pairs (2 min):</strong> {line[1]} <span lang="es">· {line[0]}</span>
          </li>
          <li>
            <strong>Cold call by seat number (2 min):</strong> “What does <em>{words[0]![1]}</em> mean? Use it in a sentence.”
          </li>
        </ol>
      </section>
    </>
  );
}

/* #27 Department term pack: merge each class's term-report export */
export function DepartmentTerm() {
  const [files, setFiles] = useState<{ label: string; file: TermFile }[]>([]);
  const [bad, setBad] = useState<string[]>([]);
  const add = async (list: FileList | null) => {
    if (!list) return;
    const ok: typeof files = [];
    const no: string[] = [];
    for (const f of Array.from(list)) {
      const t = parseTerm(await f.text());
      if (t) ok.push({ label: `Class ${files.length + ok.length + 1}`, file: t });
      else no.push(f.name);
    }
    setFiles([...files, ...ok]);
    setBad(no);
  };
  const rows = mergeTerm(files);
  return (
    <>
      <p>Each teacher exports their marks (“Export for the department” on /teach/term-report). Add the files here: they're read in this browser, nothing is uploaded.</p>
      <label className="btn">
        Add term files <input type="file" accept=".json,application/json" multiple className="sr-only" onChange={(e) => add(e.target.files)} />
      </label>
      {bad.length > 0 && <p className="note">Not a Loop Deck term file: {bad.join(", ")}</p>}
      {rows.length > 0 && (
        <table className="log">
          <thead>
            <tr>
              <th scope="col">Class</th>
              <th scope="col">Seats marked</th>
              {CRIT.map((c) => (
                <th key={c} scope="col">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.label}>
                <th scope="row">{r.label}</th>
                <td>{r.seats}</td>
                {CRIT.map((c) => (
                  <td key={c}>{r.avg[c] ?? "—"}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <p className="small muted">Averages of teachers' own marks (1–4), by class. No seat or pupil appears here.</p>
    </>
  );
}

/* #28 Native-review queue */
export function NativeReview() {
  const key = "loopdeck.studio.nativeReview";
  const items = reviewItems();
  const [ok, setOk] = useState<Record<string, boolean>>({});
  const [pack, setPack] = useState(items[0]?.pack ?? "");
  useEffect(() => setOk(get(key, {})), []);
  const packs = [...new Set(items.map((i) => i.pack))];
  const toggle = (id: string) => {
    const n = { ...ok, [id]: !ok[id] };
    setOk(n);
    put(key, n);
  };
  const count = (p: string) => {
    const xs = items.filter((i) => i.pack === p);
    return `${xs.filter((i) => ok[i.id]).length}/${xs.length}`;
  };
  const exportIt = () => {
    const blob = new Blob([JSON.stringify(Object.keys(ok).filter((k) => ok[k]))], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "native-review.json";
    a.click();
    URL.revokeObjectURL(a.href);
  };
  return (
    <>
      <div className="chips">
        {packs.map((p) => (
          <button key={p} className={`rp-chip small ${p === pack ? "on" : ""}`} aria-pressed={p === pack} onClick={() => setPack(p)}>
            {p} · {count(p)}
          </button>
        ))}
      </div>
      <table className="log">
        <thead>
          <tr>
            <th scope="col">Checked</th>
            <th scope="col">Line</th>
            <th scope="col">Meaning</th>
          </tr>
        </thead>
        <tbody>
          {items
            .filter((i) => i.pack === pack)
            .map((i) => (
              <tr key={i.id}>
                <td>
                  <input type="checkbox" checked={!!ok[i.id]} onChange={() => toggle(i.id)} aria-label={`Checked by a native speaker: ${i.say}`} />
                </td>
                <td>{i.say}</td>
                <td className="muted">{i.means}</td>
              </tr>
            ))}
        </tbody>
      </table>
      <button className="btn ghost" onClick={exportIt}>
        ⬇️ Export the checked list
      </button>
      <p className="small muted">Ticks are kept in this browser. Hand the phone or laptop to the native reviewer, or export the list.</p>
    </>
  );
}

/* #29 Content gap report */
export function ContentGaps() {
  const rows = contentGaps();
  return (
    <>
      <table className="log">
        <thead>
          <tr>
            <th scope="col">Area</th>
            <th scope="col">Topic</th>
            <th scope="col">Spanish course</th>
            <th scope="col">English course</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={`${r.area}|${r.topic}`}>
              <td>{r.area}</td>
              <td>{r.topic}</td>
              <td className={r.es < 6 ? "warn" : ""}>{r.es}</td>
              <td className={r.en < 6 ? "warn" : ""}>{r.en}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="small muted">Lines per topic, fewest first. Fewer than 6 is flagged.</p>
    </>
  );
}
