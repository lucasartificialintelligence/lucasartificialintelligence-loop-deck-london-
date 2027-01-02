"use client";
/**
 * The twelfth set (2 Jan 2027). Learner drills, subject tools, progress pages, teacher printables and studio checks.
 * Everything stays on this device. Loop Deck keeps no recordings of your voice.
 */
import "@/styles/feat-ninth.css";
import { useEffect, useMemo, useRef, useState } from "react";
import { speak, audioCtx } from "@/lib/audio";
import { SayCheck } from "@/components/MakePlay";
import { markLab } from "@/lib/lab-progress";
import { readCoach, readHeard, readSayLog } from "@/lib/practice-log";
import { BRANCHES } from "@/content/eighth";
import { MORE_BRANCHES } from "@/content/conversations-more";
import { SLIPS } from "@/content/ninth";
import { SUBJECTS } from "@/content/subjects";
import { ListenQuiz } from "@/components/Tenth";
import { CHAIN, COMPASS, DIAGRAMS, GOAL_IDEAS, LISTS, OVERLAP, ROOM, ROUTES, TIMELINE, TOWN, VOICEMAILS, WHERE, chainLine } from "@/content/twelfth";
import { PT_UNITS, PT_BRANCHES } from "@/content/portuguese";
import { PtPilotCourse } from "@/components/Ninth2";
import { lineLengths, translationClashes, missingTwins } from "@/lib/twelfth";

type C = "en" | "es";
const ui = (c: C): C => (c === "es" ? "en" : "es");
const t2 = (c: C, en: string, es: string) => (c === "es" ? en : es);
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
function useSay(course: C) {
  const ctl = useRef<AbortController | null>(null);
  useEffect(() => () => ctl.current?.abort(), []);
  return (t: string, rate = 0.92, voice: "a" | "b" = "a") => {
    ctl.current?.abort();
    ctl.current = new AbortController();
    return speak(t, { lang: course, voice, sex: voice === "a" ? "f" : "m", flavour: course === "es" ? "spain" : "neutral", rate, signal: ctl.current.signal }).catch(() => {});
  };
}
function Check({ course, target }: { course: C; target: string }) {
  return <SayCheck key={target} target={target} lang={course} ui={ui(course)} onScore={(n) => n >= 70 && markLab()} />;
}

/** A drawn scene: emoji placed by percent, in a box; labels live outside the picture. */
function Scene({ items, label, numbers }: { items: { id: string; pic: string; x: number; y: number }[]; label: string; numbers?: boolean }) {
  return (
    <div className="scene" role="img" aria-label={label}>
      {items.map((t, i) => (
        <span key={t.id} className="scene-item" style={{ left: `${t.x}%`, top: `${t.y}%` }}>
          {numbers ? <b className="scene-n">{i + 1}</b> : t.pic}
        </span>
      ))}
    </div>
  );
}

/* #1 Memory chain */
export function MemoryChain({ course }: { course: C }) {
  const [n, setN] = useState(1);
  const say = useSay(course);
  const line = chainLine(course, n);
  const max = CHAIN[course].items.length;
  const item = CHAIN[course].items[n - 1]!;
  return (
    <div className="card big-line">
      <p className="small muted">
        {t2(course, `Round ${n} of ${max}. New item:`, `Ronda ${n} de ${max}. Cosa nueva:`)} <strong>{item[0]}</strong> ({item[1]})
      </p>
      <p>{t2(course, "Say the whole chain, from the start:", "Di toda la cadena, desde el principio:")}</p>
      <details>
        <summary>{t2(course, "Peek at the chain", "Ver la cadena")}</summary>
        <p className="say-big">{line}</p>
        <button className="btn ghost small" onClick={() => void say(line)}>
          🔊
        </button>
      </details>
      <Check course={course} target={line} />
      <div className="row">
        <button className="btn ghost" disabled={n === 1} onClick={() => setN(n - 1)}>
          ←
        </button>
        <button className="btn" disabled={n >= max} onClick={() => setN(n + 1)}>
          {t2(course, "Add the next item", "Añade otra cosa")} →
        </button>
      </div>
    </div>
  );
}

/* #2 Where is it? */
export function WhereIsIt({ course }: { course: C }) {
  const [k, setK] = useState(0);
  const [show, setShow] = useState(false);
  const w = WHERE[course][k]!;
  return (
    <>
      <Scene items={ROOM} label={t2(course, "A room with a chair, a book on it, a cat under it, a plant, a lamp and a window", "Una habitación con una silla, un libro encima, un gato debajo, una planta, una lámpara y una ventana")} />
      <div className="card big-line">
        <p className="say-big">{w.q}</p>
        <Check course={course} target={w.model} />
        <button className="btn ghost small" onClick={() => setShow(true)}>
          {t2(course, "Show a model answer", "Ver una respuesta modelo")}
        </button>
        {show && (
          <p>
            <strong>{w.model}</strong> <span className="muted">· {w.means}</span>
          </p>
        )}
        <button className="btn" onClick={() => (setK((k + 1) % WHERE[course].length), setShow(false))}>
          {t2(course, "Next", "Siguiente")} →
        </button>
      </div>
    </>
  );
}

/* #3 Shopping-list relay */
export function ShoppingRelay({ course }: { course: C }) {
  const [k, setK] = useState(0);
  const [show, setShow] = useState(false);
  const say = useSay(course);
  const list = LISTS[course][k]!;
  const line = list.join(", ");
  return (
    <div className="card big-line">
      <p>{t2(course, `List ${k + 1}: ${list.length} things. Listen, then say them back in order.`, `Lista ${k + 1}: ${list.length} cosas. Escucha y dilas en orden.`)}</p>
      <button className="btn" onClick={() => void say(line, 0.85)}>
        ▶️ {t2(course, "Hear the list", "Escucha la lista")}
      </button>
      <Check course={course} target={line} />
      <button className="btn ghost small" onClick={() => setShow(true)}>
        {t2(course, "Show me", "Enséñamela")}
      </button>
      {show && <p className="say-big">{line}</p>}
      <button className="btn" onClick={() => (setK((k + 1) % LISTS[course].length), setShow(false))}>
        {t2(course, "A longer list", "Una lista más larga")} →
      </button>
    </div>
  );
}

/* #4 Adaptive speed: the voice speeds up when you do well, slows down when you struggle */
export function AdaptiveTalk({ course }: { course: C }) {
  const lines = useMemo(() => {
    const out: string[] = [];
    for (const br of [...BRANCHES[course], ...MORE_BRANCHES[course]]) {
      const n = br.nodes[br.start]!;
      out.push(n.them);
      if (n.choices[0]) out.push(n.choices[0].model);
    }
    return out;
  }, [course]);
  const [i, setI] = useState(0);
  const [rate, setRate] = useState(0.85);
  const say = useSay(course);
  const line = lines[i % lines.length]!;
  const onScore = (n: number) => {
    const r = n >= 70 ? Math.min(1.4, rate + 0.08) : n < 50 ? Math.max(0.7, rate - 0.08) : rate;
    setRate(Math.round(r * 100) / 100);
    if (n >= 70) markLab();
  };
  return (
    <div className="card big-line">
      <p className="small muted">{t2(course, `Speed now: ${Math.round(rate * 100)}%`, `Velocidad ahora: ${Math.round(rate * 100)}%`)}</p>
      <button className="btn" onClick={() => void say(line, rate)}>
        ▶️ {t2(course, "Hear it", "Escúchalo")}
      </button>
      <p className="say-big">{line}</p>
      <SayCheck key={line} target={line} lang={course} ui={ui(course)} onScore={onScore} />
      <button className="btn" onClick={() => setI(i + 1)}>
        {t2(course, "Next", "Siguiente")} →
      </button>
      <p className="small muted">{t2(course, "Say it well and the next one comes faster. Struggle and it slows down.", "Si lo dices bien, la siguiente va más rápido. Si cuesta, va más despacio.")}</p>
    </div>
  );
}

/* #8 Voicemails */
export function VoicemailDetail({ course }: { course: C }) {
  const say = useSay(course);
  const [shown, setShown] = useState<Record<string, boolean>>({});
  return (
    <>
      {VOICEMAILS[course].map((v) => (
        <section key={v.id} className="card big-line">
          <button className="btn" onClick={() => void say(v.message, 1, "b")}>
            📱 {t2(course, "Play the voicemail", "Pon el mensaje")}
          </button>
          <p>
            <strong>{v.ask}</strong> {t2(course, "Say it:", "Dilo:")}
          </p>
          <Check course={course} target={v.detail} />
          <button className="btn ghost small" onClick={() => setShown({ ...shown, [v.id]: true })}>
            {t2(course, "Show the message", "Ver el mensaje")}
          </button>
          {shown[v.id] && <p className="muted">{v.message}</p>}
        </section>
      ))}
    </>
  );
}

/* #9 Overlap: quick turns with café noise under them (device voices can't truly talk at once) */
export function Overlap({ course }: { course: C }) {
  const noise = useRef<{ stop: () => void } | null>(null);
  useEffect(() => () => noise.current?.stop(), []);
  const murmur = () => {
    noise.current?.stop();
    try {
      const ctx = audioCtx();
      const buf = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate);
      const d = buf.getChannelData(0);
      let last = 0;
      for (let i = 0; i < d.length; i++) {
        last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02;
        d[i] = last * 3.5;
      }
      const src = ctx.createBufferSource();
      const g = ctx.createGain();
      g.gain.value = 0.14;
      src.buffer = buf;
      src.loop = true;
      src.connect(g).connect(ctx.destination);
      src.start();
      noise.current = { stop: () => src.stop() };
      setTimeout(() => noise.current?.stop(), 9000);
    } catch {
      /* voices only */
    }
  };
  return (
    <>
      <p className="note">{t2(course, "Phone voices can't speak at the same time, so this is a fast back-and-forth with café noise underneath.", "Las voces del móvil no pueden hablar a la vez, así que es un ida y vuelta rápido con ruido de cafetería.")}</p>
      <div onClickCapture={murmur}>
        <ListenQuiz course={course} items={OVERLAP[course]} />
      </div>
    </>
  );
}

/* #11 Follow the directions on a drawn map */
export function Directions({ course }: { course: C }) {
  return (
    <>
      <Scene items={TOWN} label={t2(course, "A town map: the station bottom left, a café and a park along the bottom; a library, a church and a market along the top", "Un mapa: la estación abajo a la izquierda, una cafetería y un parque abajo; una biblioteca, una iglesia y un mercado arriba")} />
      <ul className="plain small">
        {TOWN.map((p) => (
          <li key={p.id} style={{ display: "inline-block", marginRight: 12 }}>
            {p.pic} {course === "es" ? { station: "station", cafe: "café", park: "park", library: "library", church: "church", market: "market" }[p.id] : { station: "estación", cafe: "cafetería", park: "parque", library: "biblioteca", church: "iglesia", market: "mercado" }[p.id]}
          </li>
        ))}
      </ul>
      <ListenQuiz course={course} items={ROUTES[course]} />
    </>
  );
}

/* #12 Glossary search */
export function Glossary({ course }: { course: C }) {
  const [q, setQ] = useState("");
  const all = useMemo(() => SUBJECTS.flatMap((s) => [...s.ks3.map((t) => ({ s, t, ks: "KS3" })), ...s.ks4.map((t) => ({ s, t, ks: "KS4" }))].flatMap(({ s, t, ks }) => t.words.map((w) => ({ s, t, ks, w })))), []);
  const norm = (x: string) => x.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const hits = q.trim().length < 2 ? [] : all.filter((x) => norm(x.w[0]).includes(norm(q)) || norm(x.w[1]).includes(norm(q))).slice(0, 40);
  return (
    <>
      <label>
        {t2(course, "Search a word (English or Spanish)", "Busca una palabra (en inglés o en español)")} <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="nucleus / núcleo" />
      </label>
      {q.trim().length >= 2 && (
        <table className="log">
          <thead>
            <tr>
              <th scope="col">English</th>
              <th scope="col">Español</th>
              <th scope="col">{t2(course, "Where", "Dónde")}</th>
            </tr>
          </thead>
          <tbody>
            {hits.map((h, i) => (
              <tr key={i}>
                <td lang="en">{h.w[1]}</td>
                <td lang="es">{h.w[0]}</td>
                <td>
                  <a href={`/subjects/${h.s.id}${course === "es" ? "?c=es" : ""}`}>
                    {h.s.icon} {course === "es" ? h.s.title[1] : h.s.title[0]} · {h.ks}
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {q.trim().length >= 2 && !hits.length && <p className="note">{t2(course, "No match in the nine subjects yet.", "Todavía no está en las nueve asignaturas.")}</p>}
    </>
  );
}

/* #13 Label the diagram by voice */
export function LabelDiagram({ course }: { course: C }) {
  const [d, setD] = useState(0);
  const [p, setP] = useState(0);
  const [show, setShow] = useState(false);
  const dia = DIAGRAMS[d]!;
  const part = dia.parts[p]!;
  const word = course === "es" ? part.es : part.en;
  return (
    <>
      <div className="chips">
        {DIAGRAMS.map((x, i) => (
          <button key={x.id} className={`rp-chip small ${i === d ? "on" : ""}`} aria-pressed={i === d} onClick={() => (setD(i), setP(0), setShow(false))}>
            {course === "es" ? x.title[1] : x.title[0]}
          </button>
        ))}
      </div>
      <Diagram id={dia.id} parts={dia.parts} label={course === "es" ? dia.title[1] : dia.title[0]} />
      <div className="card big-line">
        <p className="say-big">{t2(course, `What is number ${part.n}?`, `¿Qué es el número ${part.n}?`)}</p>
        <Check course={course} target={word} />
        <button className="btn ghost small" onClick={() => setShow(true)}>
          {t2(course, "Show me", "Enséñamelo")}
        </button>
        {show && (
          <p className="say-big">
            {word} <span className="muted small">· {course === "es" ? part.en : part.es}</span>
          </p>
        )}
        <button className="btn" onClick={() => (setP((p + 1) % dia.parts.length), setShow(false))}>
          {t2(course, "Next part", "Siguiente parte")} →
        </button>
      </div>
    </>
  );
}
function Diagram({ id, parts, label }: { id: string; parts: { n: number; x: number; y: number }[]; label: string }) {
  return (
    <svg viewBox="0 0 100 100" className="diagram" role="img" aria-label={label}>
      {id === "cell" && (
        <>
          <ellipse cx="50" cy="50" rx="40" ry="32" fill="#1f5f3f" stroke="#9be3b8" strokeWidth="2" />
          <circle cx="50" cy="50" r="11" fill="#6b3fa0" stroke="#d6bcff" strokeWidth="1.5" />
        </>
      )}
      {id === "volcano" && (
        <>
          <rect x="0" y="78" width="100" height="22" fill="#5b3a1e" />
          <polygon points="20,78 42,36 58,36 80,78" fill="#7a5a3a" />
          <ellipse cx="50" cy="88" rx="20" ry="6" fill="#d9480f" />
          <path d="M55 40 Q65 55 68 75" stroke="#ff6b1a" strokeWidth="3" fill="none" />
          <circle cx="45" cy="18" r="8" fill="#666" />
          <circle cx="55" cy="14" r="9" fill="#777" />
        </>
      )}
      {id === "circuit" && (
        <>
          <rect x="18" y="14" width="64" height="72" fill="none" stroke="#e8e8e8" strokeWidth="2" />
          <rect x="12" y="42" width="12" height="16" fill="#f59f00" />
          <circle cx="50" cy="14" r="6" fill="#ffe066" stroke="#e8e8e8" strokeWidth="1.5" />
          <line x1="78" y1="44" x2="86" y2="56" stroke="#e8e8e8" strokeWidth="3" />
        </>
      )}
      {parts.map((p) => (
        <g key={p.n}>
          <circle cx={p.x} cy={p.y} r="5" fill="#fff" stroke="#111" strokeWidth="1" />
          <text x={p.x} y={p.y + 2} textAnchor="middle" fontSize="6" fontWeight="700" fill="#111">
            {p.n}
          </text>
        </g>
      ))}
    </svg>
  );
}

/* #14 Timeline */
export function TimelineVoice({ course }: { course: C }) {
  const [k, setK] = useState(0);
  const [show, setShow] = useState(false);
  const say = useSay(course);
  const e = TIMELINE[k]!;
  const ev = course === "es" ? e.es : e.en;
  const yearLine = course === "es" ? `En ${e.year}.` : `In ${e.year}.`;
  return (
    <>
      <ol className="track">
        {TIMELINE.map((x, i) => (
          <li key={x.year} className={i === k ? "now" : i < k ? "done" : ""}>
            {x.year}
          </li>
        ))}
      </ol>
      <div className="card big-line">
        <p className="say-big">{e.year}</p>
        <button className="btn ghost small" onClick={() => void say(yearLine)}>
          🔊 {t2(course, "Hear the date", "Oye la fecha")}
        </button>
        <p>{t2(course, "What happened? Say it:", "¿Qué pasó? Dilo:")}</p>
        <Check course={course} target={ev} />
        <button className="btn ghost small" onClick={() => setShow(true)}>
          {t2(course, "Show me", "Enséñamelo")}
        </button>
        {show && <p className="say-big">{ev}</p>}
        <button className="btn" onClick={() => (setK((k + 1) % TIMELINE.length), setShow(false))}>
          {t2(course, "Next date", "Siguiente fecha")} →
        </button>
      </div>
    </>
  );
}

/* #15 Compass and map */
export function CompassMap({ course }: { course: C }) {
  const [k, setK] = useState(0);
  const c = COMPASS[k]!;
  const line = course === "es" ? c.es : c.en;
  return (
    <>
      <Scene items={[...COMPASS, { id: "you", pic: "🧭", x: 50, y: 50 }]} label={t2(course, "A map with a compass in the middle: a church at the top, a beach at the bottom, a farm on the right and a forest on the left", "Un mapa con una brújula en el centro: una iglesia arriba, una playa abajo, una granja a la derecha y un bosque a la izquierda")} />
      <div className="card big-line">
        <p className="say-big">{t2(course, `Where's ${c.where[1]}?`, `¿Dónde está ${c.where[0]}?`)}</p>
        <Check course={course} target={line} />
        <button className="btn" onClick={() => setK((k + 1) % COMPASS.length)}>
          {t2(course, "Next", "Siguiente")} →
        </button>
      </div>
    </>
  );
}

/* #16 Word wall: large print, both languages */
export function WordWall() {
  const [s, setS] = useState(0);
  const [t, setT] = useState(0);
  const sub = SUBJECTS[s]!;
  const topics = [...sub.ks3, ...sub.ks4];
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
              <option key={x.id} value={i}>
                {x.title[1]}
              </option>
            ))}
          </select>
        </label>
        <button className="btn" onClick={() => window.print()}>
          🖨️ Print
        </button>
      </div>
      <h2>
        {sub.icon} {tp.title[1]} · <span lang="es">{tp.title[0]}</span>
      </h2>
      <div className="wall">
        {tp.words.map(([es, en]) => (
          <div key={en} className="wall-card">
            <span lang="en">{en}</span>
            <span lang="es">{es}</span>
          </div>
        ))}
      </div>
    </>
  );
}

/* #18 This time last month */
export function LastMonth({ course }: { course: C }) {
  const [lines, setLines] = useState<{ t: string; s: number }[]>([]);
  useEffect(() => {
    const now = Date.now();
    const old = readSayLog().filter((e) => e.c === course && now - Date.parse(e.at) > 25 * 864e5 && now - Date.parse(e.at) < 45 * 864e5 && e.s < 60);
    const best = new Map<string, number>();
    for (const e of old) best.set(e.t, Math.max(best.get(e.t) ?? 0, e.s));
    setLines([...best].map(([t, s]) => ({ t, s })).slice(0, 10));
  }, [course]);
  if (!lines.length) return <p className="note">{t2(course, "Nothing from a month ago yet. Lines you found hard 25–45 days back will show up here.", "Todavía nada de hace un mes. Aquí saldrán las frases que te costaron hace 25–45 días.")}</p>;
  return (
    <>
      {lines.map((l) => (
        <div key={l.t} className="card big-line">
          <p className="small muted">{t2(course, `A month ago: ${l.s}%`, `Hace un mes: ${l.s}%`)}</p>
          <p className="say-big">{l.t}</p>
          <Check course={course} target={l.t} />
        </div>
      ))}
    </>
  );
}

/* #19 Tomorrow's mix: five minutes from your coach notes and Phone Lab */
export function myMix(course: C, heard: { c: C; target: string; s: number }[], coach: Record<string, number>): string[] {
  const weak = [...new Set(heard.filter((h) => h.c === course && h.s < 60).map((h) => h.target).reverse())].slice(0, 6);
  const slips = [...SLIPS[course]].sort((a, b) => (coach[b.id] ?? 0) - (coach[a.id] ?? 0)).slice(0, 2).flatMap((s) => s.drill.slice(0, 2));
  return [...new Set([...weak, ...slips])].slice(0, 10);
}
export function MyMix({ course }: { course: C }) {
  const [lines, setLines] = useState<string[]>([]);
  const say = useSay(course);
  useEffect(() => setLines(myMix(course, readHeard(), readCoach(course))), [course]);
  return (
    <>
      <p>{t2(course, "Built from what the phone heard you miss and your coach notes. About five minutes.", "Hecho con lo que el móvil te oyó fallar y tus notas del entrenador. Unos cinco minutos.")}</p>
      {lines.map((l) => (
        <div key={l} className="card big-line">
          <p className="say-big">{l}</p>
          <button className="btn ghost small" onClick={() => void say(l)}>
            🔊
          </button>
          <Check course={course} target={l} />
        </div>
      ))}
    </>
  );
}

/* #20 Line history */
export function LineHistory({ course }: { course: C }) {
  const [log, setLog] = useState<{ t: string; s: number; at: string }[]>([]);
  const [pick, setPick] = useState("");
  useEffect(() => setLog(readSayLog().filter((e) => e.c === course)), [course]);
  const lines = [...new Set(log.map((e) => e.t).reverse())];
  const tries = log.filter((e) => e.t === pick);
  if (!lines.length) return <p className="note">{t2(course, "Say a few lines first, in any drill.", "Primero di unas frases en cualquier ejercicio.")}</p>;
  return (
    <>
      <label>
        {t2(course, "Line", "Frase")}{" "}
        <select value={pick} onChange={(e) => setPick(e.target.value)}>
          <option value="">—</option>
          {lines.map((l) => (
            <option key={l} value={l}>
              {l}
            </option>
          ))}
        </select>
      </label>
      {pick && (
        <table className="log">
          <thead>
            <tr>
              <th scope="col">{t2(course, "When", "Cuándo")}</th>
              <th scope="col">{t2(course, "Estimate", "Estimación")}</th>
            </tr>
          </thead>
          <tbody>
            {tries.map((x, i) => (
              <tr key={i}>
                <td>{x.at.slice(0, 16).replace("T", " ")}</td>
                <td>{Math.min(95, x.s)}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}

/* #21 Three goals for the week */
export function WeekGoals({ course }: { course: C }) {
  const monday = (() => {
    const d = new Date();
    d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
    return d.toISOString().slice(0, 10);
  })();
  const key = `loopdeck.weekGoals.${course}`;
  const [st, setSt] = useState<{ week: string; goals: string[]; done: boolean[] }>({ week: monday, goals: ["", "", ""], done: [false, false, false] });
  useEffect(() => {
    const v = get(key, { week: monday, goals: ["", "", ""], done: [false, false, false] });
    setSt(v.week === monday ? v : { week: monday, goals: ["", "", ""], done: [false, false, false] });
  }, [key, monday]);
  const save = (n: typeof st) => (setSt(n), put(key, n));
  const weekend = [0, 6].includes(new Date().getDay());
  return (
    <>
      <p className="small">{t2(course, "Ideas:", "Ideas:")} {GOAL_IDEAS[course].join(" · ")}</p>
      {st.goals.map((g, i) => (
        <p key={i} className="row">
          <input type="checkbox" checked={st.done[i]} onChange={() => save({ ...st, done: st.done.map((d, k) => (k === i ? !d : d)) })} aria-label={t2(course, `Goal ${i + 1} done`, `Meta ${i + 1} hecha`)} />
          <input value={g} onChange={(e) => save({ ...st, goals: st.goals.map((x, k) => (k === i ? e.target.value.slice(0, 80) : x)) })} aria-label={t2(course, `Goal ${i + 1}`, `Meta ${i + 1}`)} placeholder={GOAL_IDEAS[course][i]} style={{ flex: 1 }} />
        </p>
      ))}
      {weekend && <p className="note">{t2(course, `Looking back: ${st.done.filter(Boolean).length} of 3 done. Whatever the number, next week starts fresh on Monday.`, `Mirando atrás: ${st.done.filter(Boolean).length} de 3 hechas. Sea cual sea el número, el lunes empieza otra semana.`)}</p>}
    </>
  );
}

/* #22 Seating plan by seat number */
export function SeatingPlan() {
  const [rows, setRows] = useState(5);
  const [cols, setCols] = useState(6);
  return (
    <>
      <div className="row no-print">
        <label>
          Rows <input type="number" min={1} max={10} value={rows} onChange={(e) => setRows(Math.max(1, Math.min(10, Number(e.target.value) || 1)))} style={{ width: "4em" }} />
        </label>
        <label>
          Desks per row <input type="number" min={1} max={10} value={cols} onChange={(e) => setCols(Math.max(1, Math.min(10, Number(e.target.value) || 1)))} style={{ width: "4em" }} />
        </label>
        <button className="btn" onClick={() => window.print()}>
          🖨️ Print
        </button>
      </div>
      <p className="center small">▲ Front / board</p>
      <div className="seats" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
        {Array.from({ length: rows * cols }, (_, i) => (
          <div key={i} className="seat-box">
            {i + 1}
          </div>
        ))}
      </div>
      <p className="small muted">Seat numbers only. Write names on the paper copy if you need to: Loop Deck never stores them.</p>
    </>
  );
}

/* #23 Speaking turns (reworked 2 Jan 2027 after review): tap the whole seat, undo, "left" filter, room layouts,
   a talk timer and lesson snapshots. Seat numbers only; no ranking; nothing leaves this device. */
type Layout = "rows" | "tables4" | "tables6";
type Turns = { seats: number; cols: number; layout: Layout; turns: Record<string, number>; log: number[]; snaps: { at: string; turns: Record<string, number> }[] };
const TURNS0: Turns = { seats: 30, cols: 6, layout: "rows", turns: {}, log: [], snaps: [] };
export function groupSeats(seats: number, layout: Layout, cols: number): number[][] {
  const size = layout === "tables4" ? 4 : layout === "tables6" ? 6 : Math.max(1, cols);
  const all = Array.from({ length: seats }, (_, i) => i + 1);
  const out: number[][] = [];
  for (let i = 0; i < all.length; i += size) out.push(all.slice(i, i + size));
  return out;
}
export function TurnTally() {
  const key = "loopdeck.teach.turns";
  const [st, setSt] = useState<Turns>(TURNS0);
  const [onlyLeft, setOnlyLeft] = useState(false);
  const [pulse, setPulse] = useState<number | null>(null);
  const [timer, setTimer] = useState(0);
  useEffect(() => setSt({ ...TURNS0, ...get<Partial<Turns>>(key, {}) }), []);
  useEffect(() => {
    if (timer <= 0) return;
    const h = setTimeout(() => {
      setTimer(timer - 1);
      if (timer === 1)
        try {
          const ctx = audioCtx();
          const o = ctx.createOscillator();
          const g = ctx.createGain();
          g.gain.value = 0.08;
          o.frequency.value = 660;
          o.connect(g).connect(ctx.destination);
          o.start();
          o.stop(ctx.currentTime + 0.25);
        } catch {
          /* silent */
        }
    }, 1000);
    return () => clearTimeout(h);
  }, [timer]);
  const save = (n: Turns) => (setSt(n), put(key, n));
  const tap = (seat: number) => {
    save({ ...st, turns: { ...st.turns, [seat]: (st.turns[seat] ?? 0) + 1 }, log: [...st.log, seat].slice(-50) });
    setPulse(seat);
    setTimeout(() => setPulse(null), 350);
  };
  const minus = (seat: number) => {
    if (!st.turns[seat]) return;
    const i = st.log.lastIndexOf(seat);
    save({ ...st, turns: { ...st.turns, [seat]: st.turns[seat]! - 1 }, log: i >= 0 ? [...st.log.slice(0, i), ...st.log.slice(i + 1)] : st.log });
  };
  const undo = () => {
    const last = st.log.at(-1);
    if (last !== undefined) save({ ...st, turns: { ...st.turns, [last]: Math.max(0, (st.turns[last] ?? 0) - 1) }, log: st.log.slice(0, -1) });
  };
  const all = Array.from({ length: st.seats }, (_, i) => i + 1);
  const left = all.filter((s) => !st.turns[s]).length;
  const endLesson = () => save({ ...st, snaps: [...st.snaps, { at: new Date().toISOString(), turns: st.turns }].slice(-30), turns: {}, log: [] });
  const exportCsv = () => {
    const rows = [["lesson", "seat", "turns"], ...st.snaps.flatMap((sn) => all.map((seat) => [sn.at.slice(0, 16).replace("T", " "), String(seat), String(sn.turns[seat] ?? 0)]))];
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([rows.map((r) => r.join(",")).join("\n")], { type: "text/csv" }));
    a.download = "speaking-turns.csv";
    a.click();
    URL.revokeObjectURL(a.href);
  };
  const last = st.log.at(-1);
  return (
    <>
      <div className="turns-bar">
        <button className={`pill-btn ${onlyLeft ? "on" : ""}`} aria-pressed={onlyLeft} onClick={() => setOnlyLeft(!onlyLeft)}>
          {left === 0 ? "Everyone has spoken 🎉" : `${left} left · ${onlyLeft ? "show all" : "show only them"}`}
        </button>
        <button className="btn ghost small" onClick={undo} disabled={last === undefined}>
          ↶ Undo{last !== undefined ? ` (seat ${last})` : ""}
        </button>
        <span className="turns-timer" aria-live="polite">
          {timer > 0 ? (
            <>
              ⏱️ {Math.floor(timer / 60)}:{String(timer % 60).padStart(2, "0")}{" "}
              <button className="btn ghost small" onClick={() => setTimer(0)}>
                Stop
              </button>
            </>
          ) : (
            [1, 2, 3].map((m) => (
              <button key={m} className="btn ghost small" onClick={() => setTimer(m * 60)} aria-label={`Talk timer, ${m} minute${m > 1 ? "s" : ""}`}>
                ⏱️ {m}′
              </button>
            ))
          )}
        </span>
      </div>
      <div className="turns-groups">
        {groupSeats(st.seats, st.layout, st.cols).map((g, gi) => (
          <div key={gi} className={`turns-group ${st.layout === "rows" ? "row" : "table"}`} aria-label={st.layout === "rows" ? `Row ${gi + 1}` : `Table ${gi + 1}`} role="group">
            {g
              .filter((seat) => !onlyLeft || !st.turns[seat])
              .map((seat) => {
                const n = st.turns[seat] ?? 0;
                return (
                  <div key={seat} className={`turn-seat ${n ? "spoke" : ""} ${pulse === seat ? "pulse" : ""}`}>
                    <button className="turn-hit" onClick={() => tap(seat)} aria-label={`Seat ${seat} spoke (${n} so far)`}>
                      <span className="turn-no">{seat}</span>
                      {n > 0 && <span className="turn-badge">{n}</span>}
                    </button>
                    {n > 0 && (
                      <button className="turn-minus" onClick={() => minus(seat)} aria-label={`Seat ${seat}: take one away`}>
                        −1
                      </button>
                    )}
                  </div>
                );
              })}
          </div>
        ))}
      </div>
      <details className="card">
        <summary>Room and lesson settings</summary>
        <div className="row">
          <label>
            Seats <input type="number" min={1} max={40} value={st.seats} onChange={(e) => save({ ...st, seats: Math.max(1, Math.min(40, Number(e.target.value) || 1)) })} style={{ width: "5em" }} />
          </label>
          <label>
            Layout{" "}
            <select value={st.layout} onChange={(e) => save({ ...st, layout: e.target.value as Layout })}>
              <option value="rows">Rows</option>
              <option value="tables4">Tables of 4</option>
              <option value="tables6">Tables of 6</option>
            </select>
          </label>
          {st.layout === "rows" && (
            <label>
              Desks per row <input type="number" min={1} max={10} value={st.cols} onChange={(e) => save({ ...st, cols: Math.max(1, Math.min(10, Number(e.target.value) || 1)) })} style={{ width: "4em" }} />
            </label>
          )}
        </div>
        <div className="row">
          <button className="btn ghost small" onClick={() => confirm("Reset every seat's count to zero?") && save({ ...st, turns: {}, log: [] })}>
            Reset counts
          </button>
          <button className="btn small" onClick={endLesson}>
            End lesson and keep a snapshot
          </button>
          <button className="btn ghost small" onClick={exportCsv} disabled={!st.snaps.length}>
            ⬇️ Export snapshots ({st.snaps.length})
          </button>
        </div>
        <p className="small muted">Seat numbers match the seating plan (/teach/seating). Names are never stored: use the paper plan for those. Snapshots stay on this device until you export them.</p>
      </details>
    </>
  );
}

/* #24 Vocabulary test sheet, with the answers on a separate page */
export function VocabTest() {
  const [s, setS] = useState(0);
  const [t, setT] = useState(0);
  const [dir, setDir] = useState<"en-es" | "es-en">("es-en");
  const sub = SUBJECTS[s]!;
  const topics = [...sub.ks3, ...sub.ks4];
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
              <option key={x.id} value={i}>
                {x.title[1]}
              </option>
            ))}
          </select>
        </label>
        <label>
          Direction{" "}
          <select value={dir} onChange={(e) => setDir(e.target.value as "en-es" | "es-en")}>
            <option value="es-en">Spanish → English</option>
            <option value="en-es">English → Spanish</option>
          </select>
        </label>
        <button className="btn" onClick={() => window.print()}>
          🖨️ Print
        </button>
      </div>
      <section className="card term-card">
        <h2>
          Vocabulary check · {tp.title[1]} · Seat no. ____
        </h2>
        <ol>
          {tp.words.map(([es, en]) => (
            <li key={en} className="test-line">
              {dir === "es-en" ? es : en} → ______________________
            </li>
          ))}
        </ol>
      </section>
      <section className="card term-card answers">
        <h2>Answers</h2>
        <ol>
          {tp.words.map(([es, en]) => (
            <li key={en}>
              {dir === "es-en" ? en : es}
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}

/* #25 Word of the day: the same word for everyone on a given day */
export function wordOfDay(date: string) {
  const pool = SUBJECTS.flatMap((s) => [...s.ks3, ...s.ks4].flatMap((t) => t.words.map((w) => ({ s, w }))));
  let h = 0;
  for (const ch of date) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return pool[h % pool.length]!;
}
export function WordOfDay() {
  const [d, setD] = useState<ReturnType<typeof wordOfDay> | null>(null);
  useEffect(() => setD(wordOfDay(new Date().toISOString().slice(0, 10))), []);
  const say = useSay("en");
  const sayEs = useSay("es");
  if (!d) return null;
  return (
    <section className="card big-line wotd">
      <p className="small muted">
        {d.s.icon} {d.s.title[1]} · {d.s.title[0]}
      </p>
      <p className="wotd-word" lang="en">
        {d.w[1]}
      </p>
      <p className="wotd-word es" lang="es">
        {d.w[0]}
      </p>
      <div className="row no-print">
        <button className="btn ghost" onClick={() => void say(d.w[1])}>
          🔊 English
        </button>
        <button className="btn ghost" onClick={() => void sayEs(d.w[0])}>
          🔊 Español
        </button>
      </div>
    </section>
  );
}

/* #26–28 Studio checks */
export function StudioChecks({ which }: { which: "length" | "clash" | "twins" }) {
  if (which === "length") {
    const rows = lineLengths();
    return (
      <>
        <p>{rows.length} lines longer than 14 words: hard to say in one breath. Split them, or cut them down.</p>
        <table className="log">
          <thead>
            <tr>
              <th scope="col">Pack</th>
              <th scope="col">Words</th>
              <th scope="col">Line</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i}>
                <td>{r.pack}</td>
                <td className="warn">{r.words}</td>
                <td>{r.say}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </>
    );
  }
  if (which === "clash") {
    const rows = translationClashes();
    return (
      <>
        <p>{rows.length ? `${rows.length} lines have more than one translation across packs. Some are fine (context); check the rest.` : "No line has two different translations."}</p>
        <table className="log">
          <thead>
            <tr>
              <th scope="col">Line</th>
              <th scope="col">Translations</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.say}>
                <td>{r.say}</td>
                <td>{r.means.join(" | ")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </>
    );
  }
  const rows = missingTwins();
  return (
    <>
      <p>{rows.length ? `${rows.length} sets differ in size between the courses.` : "Every set has the same number of items on both courses."}</p>
      <table className="log">
        <thead>
          <tr>
            <th scope="col">Set</th>
            <th scope="col">Spanish course</th>
            <th scope="col">English course</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.set}>
              <td>{r.set}</td>
              <td className={r.es < r.en ? "warn" : ""}>{r.es}</td>
              <td className={r.en < r.es ? "warn" : ""}>{r.en}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

/* #29 Portuguese review, #30 numbers and prices */
export function PtReview() {
  const [q, setQ] = useState<string[] | null>(null);
  useEffect(() => setQ(get<string[]>("loopdeck.pt.missed", [])), []);
  if (q === null) return null;
  const lines = [...PT_UNITS.flatMap((u) => u.lines), ...PT_BRANCHES.flatMap(() => [])].filter((l) => q.includes(l.pt));
  if (!lines.length) return <p className="note">Nothing to review yet. Lines you score under 60% in the Portuguese pilot come back here, and leave once you get them.</p>;
  return <PtPilotCourse units={[{ id: "review", title: `To review (${lines.length})`, lines }]} />;
}
