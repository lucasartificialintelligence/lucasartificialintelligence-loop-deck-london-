"use client";
/**
 * The thirteenth set (2 Jan 2027): teacher tools (#21–24, seat numbers only) and studio tools (#25–28).
 * Nothing leaves this browser except the recordings the owner uploads with the studio PIN.
 */
import "@/styles/feat-ninth.css";
import { useEffect, useRef, useState } from "react";
import { speak } from "@/lib/audio";
import { BRANCHES } from "@/content/eighth";
import { MORE_BRANCHES } from "@/content/conversations-more";
import { SUBJECTS } from "@/content/subjects";
import { LIFE_PACKS } from "@/content/life-packs";
import { CRIT } from "@/lib/teach-ninth";
import { parseTerm } from "@/lib/tenth";
import { reviewItems } from "@/lib/tenth";
import { agreement, moderate, rareWords } from "@/lib/thirteenth";

type C = "en" | "es";

/* #21 Lesson observation sheet (printable) */
export function ObservationSheet() {
  const slots = ["0–5", "5–10", "10–15", "15–20", "20–25", "25–30", "30–35", "35–40", "40–45", "45–50"];
  return (
    <>
      <p className="no-print">
        <button className="btn" onClick={() => window.print()}>
          🖨️ Print
        </button>
      </p>
      <section className="card term-card">
        <h2>Speaking observation · date ____ · class ____ (no pupil names)</h2>
        <p className="small">Each 5 minutes, tick who was talking most, and roughly how much was in the language being learnt.</p>
        <table className="log obs">
          <thead>
            <tr>
              <th scope="col">Minutes</th>
              <th scope="col">Teacher talk</th>
              <th scope="col">Pupils in pairs/groups</th>
              <th scope="col">One pupil to the class</th>
              <th scope="col">Silence / writing</th>
              <th scope="col">In the target language: 0 / ¼ / ½ / ¾ / all</th>
            </tr>
          </thead>
          <tbody>
            {slots.map((s) => (
              <tr key={s}>
                <th scope="row">{s}</th>
                <td>☐</td>
                <td>☐</td>
                <td>☐</td>
                <td>☐</td>
                <td>0 · ¼ · ½ · ¾ · all</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>
          <strong>Seats that spoke at least once:</strong> ______ of ______
        </p>
        <p>
          <strong>One thing that got pupils talking:</strong> __________________________________________
        </p>
        <p>
          <strong>One thing to try next time:</strong> __________________________________________
        </p>
        <p className="small muted">A supportive peer-observation note, not a grade.</p>
      </section>
    </>
  );
}

/* #22 Moderation helper */
export function Moderation() {
  const [a, setA] = useState<Record<string, Record<string, number>> | null>(null);
  const [b, setB] = useState<Record<string, Record<string, number>> | null>(null);
  const [bad, setBad] = useState("");
  const read = async (f: File | undefined, set: (v: Record<string, Record<string, number>>) => void) => {
    if (!f) return;
    const t = parseTerm(await f.text());
    if (t) (set(t.marks), setBad(""));
    else setBad(`${f.name} isn't a Loop Deck term file.`);
  };
  const diffs = a && b ? moderate(a, b) : [];
  const agree = a && b ? agreement(a, b) : null;
  return (
    <>
      <p>Both teachers mark the same seats on /teach/assess, then use «Export for the department» on /teach/term-report. Add the two files here: they're read in this browser.</p>
      <div className="row">
        <label className="btn ghost">
          Teacher A's file <input type="file" accept=".json" className="sr-only" onChange={(e) => void read(e.target.files?.[0], setA)} />
        </label>
        <label className="btn ghost">
          Teacher B's file <input type="file" accept=".json" className="sr-only" onChange={(e) => void read(e.target.files?.[0], setB)} />
        </label>
      </div>
      {bad && <p className="note">{bad}</p>}
      {a && b && (
        <>
          <p className="say-big">{agree === null ? "No seats marked by both." : `${agree}% of marks within one point`}</p>
          {diffs.length ? (
            <table className="log">
              <thead>
                <tr>
                  <th scope="col">Seat</th>
                  <th scope="col">Criterion</th>
                  <th scope="col">A</th>
                  <th scope="col">B</th>
                </tr>
              </thead>
              <tbody>
                {diffs.map((d, i) => (
                  <tr key={i}>
                    <td>{d.seat}</td>
                    <td>{d.crit}</td>
                    <td>{d.a}</td>
                    <td>{d.b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="note">No mark differs by two or more. Nice agreement.</p>
          )}
          <p className="small muted">Criteria: {CRIT.join(", ")}. Seat numbers only.</p>
        </>
      )}
    </>
  );
}

/* #23 Three-level pair cards */
export function LevelPairCards({ course }: { course: C }) {
  const list = [...BRANCHES[course], ...MORE_BRANCHES[course]];
  const [b, setB] = useState(0);
  const [lvl, setLvl] = useState<"easy" | "standard" | "stretch">("standard");
  const br = list[b]!;
  const A: { t: string; gloss: string }[] = [];
  const B: { t: string; gloss: string }[] = [];
  for (let at = br.start, n = 0; n < 12; n++) {
    const node = br.nodes[at]!;
    B.push({ t: node.them, gloss: node.gloss });
    if (node.end || !node.choices[0]) break;
    A.push({ t: node.choices[0].model, gloss: node.choices[0].gloss });
    at = node.choices[0].next;
  }
  const cut = lvl === "easy" ? 2 : 99;
  const Card = ({ role, lines }: { role: string; lines: { t: string; gloss: string }[] }) => (
    <section className="card term-card">
      <h2>
        {role} · {br.title} · {lvl === "easy" ? "Easy" : lvl === "standard" ? "Standard" : "Stretch"}
      </h2>
      <ol>
        {lines.slice(0, cut).map((l, i) => (
          <li key={i}>
            <span lang={course}>{l.t}</span>
            {lvl === "easy" && <span className="small muted"> · {l.gloss}</span>}
          </li>
        ))}
      </ol>
      {lvl === "stretch" && <p className="small">Stretch: add one extra detail to every line, and ask one question of your own.</p>}
    </section>
  );
  return (
    <>
      <div className="row no-print">
        <select value={b} onChange={(e) => setB(Number(e.target.value))} aria-label="Conversation">
          {list.map((x, i) => (
            <option key={x.id} value={i}>
              {x.title}
            </option>
          ))}
        </select>
        {(["easy", "standard", "stretch"] as const).map((l) => (
          <button key={l} className={`rp-chip small ${lvl === l ? "on" : ""}`} aria-pressed={lvl === l} onClick={() => setLvl(l)}>
            {l === "easy" ? "Easy" : l === "standard" ? "Standard" : "Stretch"}
          </button>
        ))}
        <button className="btn" onClick={() => window.print()}>
          🖨️ Print
        </button>
      </div>
      <div className="term-cards">
        <Card role="Role A" lines={A} />
        <Card role="Role B" lines={B} />
      </div>
    </>
  );
}

/* #24 Class soundboard: tap a line to play it for the room */
export function Soundboard({ course }: { course: C }) {
  const [src, setSrc] = useState("conv:0");
  const ctl = useRef<AbortController | null>(null);
  useEffect(() => () => ctl.current?.abort(), []);
  const convs = [...BRANCHES[course], ...MORE_BRANCHES[course]];
  const lines: string[] = (() => {
    const [kind, n] = src.split(":");
    if (kind === "conv") {
      const br = convs[Number(n)]!;
      const out: string[] = [];
      for (let at = br.start, k = 0; k < 12; k++) {
        const node = br.nodes[at]!;
        out.push(node.them);
        if (node.end || !node.choices[0]) break;
        out.push(node.choices[0].model);
        at = node.choices[0].next;
      }
      return out;
    }
    const s = SUBJECTS[Number(n)]!;
    return [...s.teacher, ...s.ks3.flatMap((t) => t.lines)].map((p) => (course === "es" ? p[0] : p[1]));
  })();
  const play = (t: string, rate: number) => {
    ctl.current?.abort();
    ctl.current = new AbortController();
    void speak(t, { lang: course, voice: "a", sex: "f", flavour: course === "es" ? "spain" : "neutral", rate, signal: ctl.current.signal }).catch(() => {});
  };
  return (
    <>
      <div className="row no-print">
        <select value={src} onChange={(e) => setSrc(e.target.value)} aria-label="Lines to play">
          <optgroup label="Conversations">
            {convs.map((x, i) => (
              <option key={x.id} value={`conv:${i}`}>
                {x.title}
              </option>
            ))}
          </optgroup>
          <optgroup label="Subjects">
            {SUBJECTS.map((x, i) => (
              <option key={x.id} value={`sub:${i}`}>
                {x.title[1]}
              </option>
            ))}
          </optgroup>
        </select>
        <button className="btn ghost small" onClick={() => ctl.current?.abort()}>
          ⏹ Stop
        </button>
      </div>
      <div className="board">
        {lines.map((l, i) => (
          <div key={i} className="board-key">
            <button className="board-play" onClick={() => play(l, 0.95)} lang={course}>
              {l}
            </button>
            <button className="board-slow" onClick={() => play(l, 0.7)} aria-label={`Slow: ${l}`}>
              🐢
            </button>
          </div>
        ))}
      </div>
      <p className="small muted">Phone voices, played out loud for the room. The soundboard only plays: it never uses the microphone.</p>
    </>
  );
}

/* #25 Bulk recording upload: files named lesson__segment__voice.ext */
export function parseStemName(name: string): { lessonId: string; segmentId: string; voice: string } | null {
  const m = name.match(/^([a-z0-9-]{1,20})__([a-z0-9.-]{1,30})__(guide|a|b|local)\.(wav|webm|m4a|mp3|ogg)$/i);
  return m ? { lessonId: m[1]!.toLowerCase(), segmentId: m[2]!, voice: m[3]!.toLowerCase() } : null;
}
export function BulkStems() {
  const [pin, setPin] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [log, setLog] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const upload = async () => {
    setBusy(true);
    const out: string[] = [];
    for (const f of files) {
      const p = parseStemName(f.name);
      if (!p) {
        out.push(`✗ ${f.name}: name should be lesson__segment__voice.wav`);
        continue;
      }
      const fd = new FormData();
      fd.set("lessonId", p.lessonId);
      fd.set("segmentId", p.segmentId);
      fd.set("voice", p.voice);
      fd.set("file", f);
      const r = await fetch("/api/studio/stem", { method: "POST", headers: { "x-studio-pin": pin }, body: fd });
      const j = (await r.json().catch(() => ({}))) as { error?: string };
      out.push(r.ok ? `✓ ${f.name}` : `✗ ${f.name}: ${j.error ?? r.status}`);
      setLog([...out]);
    }
    setLog(out);
    setBusy(false);
  };
  return (
    <>
      <p>
        Name each recording <code>lesson__segment__voice.wav</code>, for example <code>l01__p3__a.wav</code>. Voices: guide, a, b, local. Each file is checked, then becomes that line's current recording. Earlier recordings stay in storage: nothing is deleted.
      </p>
      <p className="row">
        <label className="btn ghost">
          Choose recordings <input type="file" accept="audio/*" multiple className="sr-only" onChange={(e) => setFiles(Array.from(e.target.files ?? []))} />
        </label>
        <input type="password" value={pin} onChange={(e) => setPin(e.target.value)} placeholder="PIN" aria-label="Studio PIN" />
        <button className="btn" onClick={() => void upload()} disabled={!files.length || !pin || busy}>
          {busy ? "Uploading…" : `Upload ${files.length || ""}`}
        </button>
      </p>
      {files.length > 0 && (
        <ul className="plain small">
          {files.map((f) => (
            <li key={f.name}>{parseStemName(f.name) ? "✓" : "✗"} {f.name}</li>
          ))}
        </ul>
      )}
      {log.length > 0 && (
        <ul className="card">
          {log.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
      )}
    </>
  );
}

/* #26 Word-level check */
export function WordLevels() {
  const items = reviewItems();
  const rows = items
    .map((i) => {
      const lang: C = /[áéíóúñ¿¡]/i.test(i.say) || /Spanish|Subjects/.test(i.pack) ? "es" : "en";
      return { ...i, rare: rareWords(i.say, lang) };
    })
    .filter((r) => r.rare.length > 0 && !/Portuguese/.test(r.pack));
  return (
    <>
      <p>{rows.length} lines use a word outside the 1,000 most common. That's fine in subject packs; in beginner packs, think twice.</p>
      <table className="log">
        <thead>
          <tr>
            <th scope="col">Pack</th>
            <th scope="col">Line</th>
            <th scope="col">Less common words</th>
          </tr>
        </thead>
        <tbody>
          {rows.slice(0, 300).map((r) => (
            <tr key={r.id}>
              <td>{r.pack}</td>
              <td>{r.say}</td>
              <td className="warn">{r.rare.join(", ")}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="small muted">From the frequency lists in content/freq (sources in SOURCES.md). Spanish word forms are matched to their dictionary word.</p>
    </>
  );
}

/* #27 Release calendar: pick dates, copy the map into content/releases.ts */
export function ReleaseCalendar() {
  const [dates, setDates] = useState<Record<string, string>>({});
  const snippet = `export const RELEASES: Record<string, string> = ${JSON.stringify(Object.fromEntries(Object.entries(dates).filter(([, v]) => v)), null, 2)};`;
  return (
    <>
      <p>Give a life pack a date and it appears on /life from that day. Leave it empty and it's out now. Copy the result into content/releases.ts and ship.</p>
      <table className="log">
        <thead>
          <tr>
            <th scope="col">Pack</th>
            <th scope="col">Course</th>
            <th scope="col">Shows from</th>
          </tr>
        </thead>
        <tbody>
          {LIFE_PACKS.map((p) => (
            <tr key={p.id}>
              <td>
                {p.flag} {p.title}
              </td>
              <td>{p.course === "es" ? "Spanish" : "English"}</td>
              <td>
                <input type="date" value={dates[p.id] ?? ""} onChange={(e) => setDates({ ...dates, [p.id]: e.target.value })} aria-label={`Release date for ${p.title}`} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <pre className="card">{snippet}</pre>
      <button className="btn" onClick={() => void navigator.clipboard?.writeText(snippet)}>
        Copy
      </button>
    </>
  );
}

/* #28 Tag browser: every line by pack, searchable */
export function TagBrowser() {
  const items = reviewItems();
  const packs = [...new Set(items.map((i) => i.pack))];
  const [pack, setPack] = useState("");
  const [q, setQ] = useState("");
  const rows = items.filter((i) => (!pack || i.pack === pack) && (!q || `${i.say} ${i.means}`.toLowerCase().includes(q.toLowerCase())));
  return (
    <>
      <div className="row">
        <select value={pack} onChange={(e) => setPack(e.target.value)} aria-label="Pack">
          <option value="">All packs ({items.length})</option>
          {packs.map((p) => (
            <option key={p} value={p}>
              {p} ({items.filter((i) => i.pack === p).length})
            </option>
          ))}
        </select>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search" aria-label="Search lines" />
      </div>
      <p className="small">{rows.length} lines</p>
      <table className="log">
        <tbody>
          {rows.slice(0, 400).map((r) => (
            <tr key={r.id}>
              <td className="small muted">{r.pack}</td>
              <td>{r.say}</td>
              <td className="muted">{r.means}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
