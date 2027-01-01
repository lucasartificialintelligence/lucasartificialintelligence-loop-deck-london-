"use client";
/**
 * Teacher tools from the seventh set (1 Jan): result codes (#18), a timed speaking assessment by seat number (#19),
 * five-minute starters (#20) and printable speaking mats (#21). Seat numbers only; kept on the teacher's device.
 */
import { useEffect, useState } from "react";
import { decodeResult, encodeResult } from "@/lib/result-code";
import { MATS, STARTERS } from "@/content/seventh";

type C = "en" | "es";
const get = <X,>(k: string, d: X): X => {
  try {
    return (JSON.parse(localStorage.getItem(k) || "null") as X) ?? d;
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

/** On the pupil's device: seat number in, a code out for each recent lesson. */
export function MyCode({ course }: { course: C }) {
  const en = course === "es";
  const [seat, setSeat] = useState(0);
  const [rows, setRows] = useState<{ lesson: string; score: number }[]>([]);
  useEffect(() => {
    setSeat(get("loopdeck.seat", 0));
    const at = get<{ lessonId?: string; scores?: { overall?: number }; score?: number }[]>(course === "es" ? "loopdeck.es.attempts" : "loopdeck.attempts", []);
    const best = new Map<string, number>();
    for (const a of at) {
      const id = a.lessonId ?? "";
      const s = a.scores?.overall ?? a.score ?? 0;
      if (id) best.set(id, Math.max(best.get(id) ?? 0, s));
    }
    setRows([...best].slice(-5).map(([lesson, score]) => ({ lesson, score })));
  }, [course]);
  return (
    <>
      <label>
        {en ? "Your seat number" : "Tu número de asiento"}{" "}
        <input type="number" min={1} max={99} value={seat || ""} onChange={(e) => (setSeat(Number(e.target.value)), put("loopdeck.seat", Number(e.target.value)))} style={{ width: "5em" }} />
      </label>
      {seat > 0 && rows.length > 0 ? (
        <ul className="pack-list">
          {rows.map((r) => (
            <li key={r.lesson}>
              {r.lesson}: <b className="mk-huge">{encodeResult(seat, r.lesson, r.score)}</b>
            </li>
          ))}
        </ul>
      ) : (
        <p className="small">{en ? "Do a lesson, then your codes appear here." : "Haz una lección y aquí aparecerán tus códigos."}</p>
      )}
      <p className="note">{en ? "Show the code to your teacher. It holds your seat number, the lesson and the phone's best estimate: no name, nothing sent." : "Enséñale el código a tu profe. Lleva tu número de asiento, la lección y la mejor estimación del móvil: sin nombre y sin enviar nada."}</p>
    </>
  );
}

/** On the teacher's device: type the codes in, see a table by seat. */
export function CodeReader() {
  const [text, setText] = useState("");
  useEffect(() => setText(get("loopdeck.teach.codes", "")), []);
  const lines = text.split(/[\s,;]+/).filter(Boolean);
  const ok = lines.map((l) => ({ l, r: decodeResult(l) }));
  const good = ok.filter((x) => x.r).map((x) => x.r!).sort((a, b) => a.seat - b.seat || a.lesson.localeCompare(b.lesson));
  const bad = ok.filter((x) => !x.r).map((x) => x.l);
  return (
    <>
      <label>
        Type or paste the codes pupils show you (any order)
        <textarea rows={5} value={text} onChange={(e) => (setText(e.target.value), put("loopdeck.teach.codes", e.target.value))} style={{ width: "100%" }} />
      </label>
      {bad.length > 0 && <p className="small">⚠️ These don&apos;t check out (a typo?): {bad.join(", ")}</p>}
      {good.length > 0 && (
        <table className="log">
          <thead>
            <tr>
              <th>Seat</th>
              <th>Lesson</th>
              <th>Best estimate</th>
            </tr>
          </thead>
          <tbody>
            {good.map((g) => (
              <tr key={`${g.seat}-${g.lesson}`}>
                <td>{g.seat}</td>
                <td>{g.lesson}</td>
                <td>{g.score}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <p className="note">Codes stay on this device. The estimate is the pupil&apos;s phone&apos;s, not a mark.</p>
    </>
  );
}

/** A timed speaking assessment, teacher-led, by seat number. */
const CRIT = ["Fluency", "Accuracy", "Range", "Pronunciation"];
export function Assess({ course }: { course: C }) {
  const prompts = MATS[course].flatMap((m) => m.prompts);
  const [seat, setSeat] = useState(1);
  const [p, setP] = useState(0);
  const [left, setLeft] = useState(0);
  const [marks, setMarks] = useState<Record<string, number>>({});
  const [all, setAll] = useState<Record<string, Record<string, number>>>({});
  useEffect(() => setAll(get(`loopdeck.teach.assess.${course}`, {})), [course]);
  useEffect(() => {
    if (left <= 0) return;
    const t = setTimeout(() => setLeft(left - 1), 1000);
    return () => clearTimeout(t);
  }, [left]);
  const save = () => {
    const n = { ...all, [String(seat)]: marks };
    setAll(n);
    put(`loopdeck.teach.assess.${course}`, n);
    setMarks({});
    setSeat(seat + 1);
  };
  return (
    <>
      <div className="row">
        <label>
          Seat <input type="number" min={1} max={40} value={seat} onChange={(e) => setSeat(Number(e.target.value))} style={{ width: "5em" }} />
        </label>
        <label>
          Prompt{" "}
          <select value={p} onChange={(e) => setP(Number(e.target.value))}>
            {prompts.map((x, k) => (
              <option key={x} value={k}>
                {x}
              </option>
            ))}
          </select>
        </label>
        <button className="btn" onClick={() => setLeft(60)} disabled={left > 0}>
          ⏱️ {left > 0 ? `${left}s` : "Start 60 seconds"}
        </button>
      </div>
      <p className="mk-huge" lang={course}>
        {prompts[p]}
      </p>
      <table className="log">
        <tbody>
          {CRIT.map((c) => (
            <tr key={c}>
              <th>{c}</th>
              {[1, 2, 3, 4].map((n) => (
                <td key={n}>
                  <button className={`heat-cell ${marks[c] === n ? "m1" : ""}`} aria-label={`${c} ${n}`} onClick={() => setMarks({ ...marks, [c]: n })}>
                    {n}
                  </button>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <button className="btn" onClick={save} disabled={Object.keys(marks).length < CRIT.length}>
        Save seat {seat} and next
      </button>
      {Object.keys(all).length > 0 && (
        <table className="log">
          <thead>
            <tr>
              <th>Seat</th>
              {CRIT.map((c) => (
                <th key={c}>{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Object.entries(all)
              .sort((a, b) => Number(a[0]) - Number(b[0]))
              .map(([s, m]) => (
                <tr key={s}>
                  <td>{s}</td>
                  {CRIT.map((c) => (
                    <td key={c}>{m[c] ?? "–"}</td>
                  ))}
                </tr>
              ))}
          </tbody>
        </table>
      )}
      <p className="note">Your marks, 1–4 on each, in your own judgement; adapt the criteria to your exam board&apos;s wording. Kept on this device; no recordings, no names.</p>
    </>
  );
}

export function Starters({ course }: { course: C }) {
  const [i, setI] = useState(0);
  const s = STARTERS[course][i % STARTERS[course].length]!;
  return (
    <div className="card">
      <h2>{s.title}</h2>
      <p>{s.how}</p>
      <ul className="pack-list" lang={course}>
        {s.lines.map((l) => (
          <li key={l}>{l}</li>
        ))}
      </ul>
      <button className="btn" onClick={() => setI(i + 1)}>
        Another starter →
      </button>
    </div>
  );
}

export function Mats({ course }: { course: C }) {
  return (
    <>
      {MATS[course].map((m) => (
        <section key={m.id} className="card unit-page speaking-mat">
          <h2>{m.topic}</h2>
          <div className="mk-grid" lang={course}>
            <div>
              <h3>❓</h3>
              <ul>{m.prompts.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
            <div>
              <h3>🗣️</h3>
              <ul>{m.starters.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
            <div>
              <h3>🔗</h3>
              <ul>{m.connectors.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
