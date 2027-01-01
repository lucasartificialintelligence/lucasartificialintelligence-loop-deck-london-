"use client";
/**
 * The sixth set (31 Dec), teacher side: the class heatmap by seat number (#14), department sharing by file or link
 * (#15), assignment links for Google Classroom and Teams (#16) and the ambassador kit (#29). No pupil names, no pupil
 * audio, nothing about pupils sent anywhere: the heatmap is the teacher's own marks, kept on the teacher's device.
 */
import { useEffect, useMemo, useState } from "react";
import { AMBASSADOR_NOTE } from "@/content/more-6";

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

/* ---------- #14 Class heatmap by seat number ---------- */
export type Mark = 0 | 1 | 2 | 3; // blank, got it, nearly, not yet
export function heatSummary(grid: Record<string, Mark>, seats: number, lines: string[]) {
  const lineScore = lines.map((l, j) => {
    const ms = Array.from({ length: seats }, (_, s) => grid[`${s}:${j}`] ?? 0).filter((m) => m > 0);
    const hard = ms.filter((m) => m === 3).length;
    return { line: l, marked: ms.length, hard, share: ms.length ? Math.round((hard / ms.length) * 100) : 0 };
  });
  const seatHelp = Array.from({ length: seats }, (_, s) => ({ seat: s + 1, notYet: lines.filter((_, j) => grid[`${s}:${j}`] === 3).length })).filter((x) => x.notYet >= Math.max(2, Math.ceil(lines.length / 2)));
  return { hardest: [...lineScore].filter((x) => x.marked).sort((a, b) => b.share - a.share).slice(0, 3), seatHelp };
}
export function Heatmap({ lessons }: { lessons: { id: string; label: string; lines: string[] }[] }) {
  const [lesson, setLesson] = useState(lessons[0]?.id ?? "");
  const [seats, setSeats] = useState(30);
  const [grid, setGrid] = useState<Record<string, Mark>>({});
  const key = `loopdeck.teach.heat.${lesson}`;
  useEffect(() => setGrid(get(key, {})), [key]);
  const lines = (lessons.find((l) => l.id === lesson)?.lines ?? []).slice(0, 8);
  const sum = useMemo(() => heatSummary(grid, seats, lines), [grid, seats, lines]);
  const cycle = (s: number, j: number) => {
    const k = `${s}:${j}`;
    const g = { ...grid, [k]: (((grid[k] ?? 0) + 1) % 4) as Mark };
    setGrid(g);
    put(key, g);
  };
  const SYM = ["·", "✓", "~", "✗"];
  return (
    <>
      <div className="row">
        <label>
          Lesson{" "}
          <select value={lesson} onChange={(e) => setLesson(e.target.value)}>
            {lessons.map((l) => (
              <option key={l.id} value={l.id}>
                {l.label}
              </option>
            ))}
          </select>
        </label>
        <label>
          Seats <input type="number" min={1} max={40} value={seats} onChange={(e) => setSeats(Math.max(1, Math.min(40, Number(e.target.value) || 1)))} style={{ width: "5em" }} />
        </label>
        <button className="btn ghost small" onClick={() => (setGrid({}), put(key, {}))}>
          Clear
        </button>
        <button
          className="btn ghost small"
          onClick={() => {
            // 1 Jan, the ninth set #18: seat numbers and marks only, for the department overview.
            const blob = new Blob([JSON.stringify({ kind: "loopdeck-heatmap", lesson, lines, seats, grid })], { type: "application/json" });
            const a = document.createElement("a");
            a.href = URL.createObjectURL(blob);
            a.download = `heatmap-${lesson}.json`;
            a.click();
            URL.revokeObjectURL(a.href);
          }}
        >
          Export for the department
        </button>
      </div>
      <p className="small">Cold call by seat number; tap a cell to mark it: ✓ got it, ~ nearly, ✗ not yet. Kept on this device only.</p>
      <div className="six-scroll" tabIndex={0} role="region" aria-label="Class heatmap">
        <table className="log heat">
          <thead>
            <tr>
              <th>Seat</th>
              {lines.map((l, j) => (
                <th key={l} lang="es" title={l}>
                  {j + 1}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: seats }, (_, s) => (
              <tr key={s}>
                <th>{s + 1}</th>
                {lines.map((l, j) => {
                  const m = grid[`${s}:${j}`] ?? 0;
                  return (
                    <td key={l}>
                      <button className={`heat-cell m${m}`} onClick={() => cycle(s, j)} aria-label={`Seat ${s + 1}, line ${j + 1}: ${["not marked", "got it", "nearly", "not yet"][m]}`}>
                        {SYM[m]}
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ol className="small">
        {lines.map((l) => (
          <li key={l} lang="es">
            {l}
          </li>
        ))}
      </ol>
      <section className="card">
        <h2>What to reteach</h2>
        {sum.hardest.length ? (
          <ul className="pack-list">
            {sum.hardest.map((h) => (
              <li key={h.line}>
                <span lang="es">{h.line}</span>: {h.share}% not yet ({h.marked} marked)
              </li>
            ))}
          </ul>
        ) : (
          <p className="small">Mark a few cells to see it.</p>
        )}
        {sum.seatHelp.length > 0 && <p>Seats to check in with: {sum.seatHelp.map((s) => s.seat).join(", ")}.</p>}
      </section>
    </>
  );
}

/* ---------- #15 Department sharing ---------- */
const toB64 = (t: string) => btoa(String.fromCharCode(...new TextEncoder().encode(t)));
const fromB64 = (b: string) => new TextDecoder().decode(Uint8Array.from(atob(b), (c) => c.charCodeAt(0)));
export const SHARE_KEYS = /^loopdeck\.(teach|playlist|class|scheme|homework|cover)/;
export function DeptShare() {
  const [msg, setMsg] = useState("");
  const [link, setLink] = useState("");
  const collect = () => {
    const out: Record<string, string> = {};
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i)!;
      if (SHARE_KEYS.test(k) && !k.startsWith("loopdeck.teach.heat")) out[k] = localStorage.getItem(k)!;
    }
    return out;
  };
  const load = (data: Record<string, string>) => {
    let n = 0;
    for (const [k, v] of Object.entries(data)) if (SHARE_KEYS.test(k) && !k.startsWith("loopdeck.teach.heat") && typeof v === "string") (localStorage.setItem(k, v), n++);
    setMsg(`Added ${n} item${n === 1 ? "" : "s"} from your colleague.`);
  };
  useEffect(() => {
    const h = location.hash.startsWith("#dept=") ? location.hash.slice(6) : "";
    if (h) setMsg("A colleague's plans are in this link: tap «Add from link» to keep them.");
  }, []);
  return (
    <>
      <div className="row">
        <button
          className="btn"
          onClick={() => {
            const a = document.createElement("a");
            a.href = URL.createObjectURL(new Blob([JSON.stringify(collect(), null, 1)], { type: "application/json" }));
            a.download = "loop-deck-department.json";
            a.click();
          }}
        >
          ⬇️ Download my plans for colleagues
        </button>
        <label className="btn ghost">
          ⬆️ Add a colleague&apos;s file
          <input
            type="file"
            accept="application/json"
            hidden
            onChange={async (e) => {
              const f = e.target.files?.[0];
              if (!f) return;
              try {
                load(JSON.parse(await f.text()) as Record<string, string>);
              } catch {
                setMsg("That file isn't a Loop Deck department file.");
              }
            }}
          />
        </label>
        <button
          className="btn ghost"
          onClick={() => {
            const s = toB64(JSON.stringify(collect()));
            setLink(s.length < 6000 ? `${location.origin}/teach/department-share#dept=${s}` : "");
            if (s.length >= 6000) setMsg("Too much for a link: use the file instead.");
          }}
        >
          🔗 Make a link
        </button>
        <button
          className="btn ghost"
          onClick={() => {
            try {
              const h = location.hash.startsWith("#dept=") ? location.hash.slice(6) : "";
              if (!h) return setMsg("Open a colleague's link first.");
              load(JSON.parse(fromB64(h)) as Record<string, string>);
            } catch {
              setMsg("That link didn't work.");
            }
          }}
        >
          ➕ Add from link
        </button>
      </div>
      {link && (
        <p className="card small" style={{ wordBreak: "break-all" }}>
          {link}
        </p>
      )}
      {msg && <p aria-live="polite">{msg}</p>}
      <p className="note">Shares your playlists, schemes, homework and cover plans: never pupil data, and not your heatmap marks. No accounts: the plans travel in the file or link you send.</p>
    </>
  );
}

/* ---------- #16 Assignment links ---------- */
export function assignUrl(origin: string, path: string, task: string, due: string) {
  const u = new URL("/assign", origin);
  u.searchParams.set("u", path);
  if (task) u.searchParams.set("t", task.slice(0, 200));
  if (due) u.searchParams.set("d", due);
  return u.toString();
}
export function AssignMaker({ options }: { options: { href: string; label: string }[] }) {
  const [path, setPath] = useState(options[0]?.href ?? "/");
  const [task, setTask] = useState("");
  const [due, setDue] = useState("");
  const [origin, setOrigin] = useState("");
  useEffect(() => setOrigin(location.origin), []);
  const url = origin ? assignUrl(origin, path, task, due) : "";
  return (
    <>
      <label>
        Activity{" "}
        <select value={path} onChange={(e) => setPath(e.target.value)}>
          {options.map((o) => (
            <option key={o.href} value={o.href}>
              {o.label}
            </option>
          ))}
        </select>
      </label>
      <label>
        Instructions <input value={task} onChange={(e) => setTask(e.target.value)} placeholder="Say every line twice, then do the boss level." style={{ width: "100%" }} />
      </label>
      <label>
        Due <input type="date" value={due} onChange={(e) => setDue(e.target.value)} />
      </label>
      {url && (
        <div className="row">
          <a className="btn" href={`https://classroom.google.com/share?url=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer">
            Google Classroom
          </a>
          <a className="btn" href={`https://teams.microsoft.com/share?href=${encodeURIComponent(url)}&msgText=${encodeURIComponent(task || "Loop Deck")}`} target="_blank" rel="noopener noreferrer">
            Microsoft Teams
          </a>
          <button className="btn ghost" onClick={() => void navigator.clipboard?.writeText(url)}>
            Copy link
          </button>
        </div>
      )}
      <p className="note">The link opens a page with your instructions and a Start button that goes straight to the activity. Pupils use seat codes or nothing: no sign-in, no names.</p>
    </>
  );
}

/* ---------- #29 Ambassador kit ---------- */
export function Ambassador() {
  const [code, setCode] = useState("");
  const [origin, setOrigin] = useState("");
  useEffect(() => {
    setOrigin(location.origin);
    let c = get<string>("loopdeck.teach.refCode", "");
    if (!c) {
      c = Array.from(crypto.getRandomValues(new Uint8Array(4)), (b) => "abcdefghjkmnpqrstuvwxyz23456789"[b % 31]).join("");
      put("loopdeck.teach.refCode", c);
    }
    setCode(c);
  }, []);
  if (!code) return null;
  const link = `${origin}/for/teachers?ref=${code}`;
  return (
    <>
      <p className="card">
        Your link: <b style={{ wordBreak: "break-all" }}>{link}</b>{" "}
        <button className="linklike" onClick={() => void navigator.clipboard?.writeText(link)}>
          Copy
        </button>
      </p>
      <h2>An email you can send</h2>
      <p className="card">
        {AMBASSADOR_NOTE.email} {link}
      </p>
      <a className="btn ghost" href={`mailto:?subject=${encodeURIComponent("Loop Deck for our classes")}&body=${encodeURIComponent(`${AMBASSADOR_NOTE.email} ${link}`)}`}>
        Open it in my email
      </a>
      <h2>A poster for the staffroom</h2>
      <div className="card amb-poster">
        <p className="mk-huge">{AMBASSADOR_NOTE.poster}</p>
        <p>{link}</p>
      </div>
      <p className="note">Your code is random and isn&apos;t linked to you anywhere. If the owner switches on privacy-safe page counts, visits from your link are counted as a number for your code: no names, no tracking of the people who click.</p>
    </>
  );
}
