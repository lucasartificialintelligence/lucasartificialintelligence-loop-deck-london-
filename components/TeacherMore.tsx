"use client";
/**
 * Teacher tools from the second 30 (30 Dec): the whole-school pack (#12), a speaking rubric on paper (#13), a lesson
 * builder (#14), a teaching log kept on this device (#15) and exchange-class pair scripts (#16). No pupil names
 * anywhere: seat numbers and group codes only. Nothing about a child is stored; the log holds lessons, not people.
 */
import { useEffect, useMemo, useState } from "react";
import { PRINTABLES, TOPICS, pagesOf } from "@/content/printables";
import { SCENES } from "@/content/real-life";
import { BRANCHES, CHANTS, CULTURE } from "@/content/more-2";
import { GYM } from "@/content/gym";

type C = "en" | "es";
const q = (c: C) => (c === "es" ? "?c=es" : "");

/* ---------- #12 Whole-school pack ---------- */
export function SchoolPack({ course }: { course: C }) {
  const en = course === "es";
  const ui = en ? "en" : "es";
  const [lvl, setLvl] = useState<"all" | "A1" | "A2">("all");
  const list = PRINTABLES[course].filter((p) => lvl === "all" || p.level === lvl);
  const pages = list.reduce((a, p) => a + pagesOf(p), 0);
  return (
    <>
      <p className="row noprint">
        {(["all", "A1", "A2"] as const).map((l) => (
          <button key={l} className={`rp-chip small ${l === lvl ? "on" : ""}`} onClick={() => setLvl(l)}>
            {l === "all" ? (en ? "All levels" : "Todos los niveles") : l}
          </button>
        ))}
      </p>
      <p className="mk-big">
        {list.length} {en ? "pieces" : "piezas"} · {pages} {en ? "A4 pages" : "páginas A4"}
      </p>
      <p className="muted">{en ? "One list for the whole department: every piece by topic, with its page count, so you can split the printing between staff. Each link opens the piece with its print button and lesson plan." : "Una lista para todo el departamento: cada pieza por tema, con sus páginas, para repartir la impresión. Cada enlace abre la pieza con su botón de imprimir y su plan de clase."}</p>
      {TOPICS.map((t) => {
        const ps = list.filter((p) => p.topic === t.id);
        if (!ps.length) return null;
        return (
          <section key={t.id} className="mk-topic pack-topic">
            <h2>
              {t.icon} {t.title[ui]} <span className="muted small">· {ps.reduce((a, p) => a + pagesOf(p), 0)} {en ? "pages" : "págs."}</span>
            </h2>
            <ul className="pack">
              {ps.map((p) => (
                <li key={p.id}>
                  <label className="noprint">
                    <input type="checkbox" aria-label={en ? "Printed" : "Impreso"} />
                  </label>{" "}
                  <a href={`/make/${p.id}${q(course)}`}>
                    {p.icon} {p.title[ui]}
                  </a>{" "}
                  <span className="muted small">
                    · {p.level} · {pagesOf(p)} {en ? "p." : "pág."}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
      <button className="btn noprint" onClick={() => print()}>
        🖨️ {en ? "Print this list" : "Imprime esta lista"}
      </button>
    </>
  );
}

/* ---------- #13 Speaking rubric, on paper ---------- */
export const RUBRIC: { id: string; en: string; es: string; bands: { en: string; es: string }[] }[] = [
  { id: "understood", en: "Can be understood", es: "Se le entiende", bands: [{ en: "Hard to follow", es: "Cuesta seguirle" }, { en: "Mostly clear", es: "Casi siempre claro" }, { en: "Clear", es: "Claro" }, { en: "Clear and natural", es: "Claro y natural" }] },
  { id: "keeps-going", en: "Keeps going", es: "Sigue adelante", bands: [{ en: "Stops often", es: "Se para a menudo" }, { en: "Some pauses", es: "Algunas pausas" }, { en: "Few pauses", es: "Pocas pausas" }, { en: "Flows", es: "Con soltura" }] },
  { id: "range", en: "Words and phrases", es: "Palabras y frases", bands: [{ en: "Single words", es: "Palabras sueltas" }, { en: "Set phrases", es: "Frases hechas" }, { en: "Some variety", es: "Algo de variedad" }, { en: "Wide and well chosen", es: "Variadas y bien elegidas" }] },
  { id: "interaction", en: "Talks with others", es: "Conversa con otros", bands: [{ en: "Answers only", es: "Solo contesta" }, { en: "Asks one question", es: "Hace una pregunta" }, { en: "Asks and reacts", es: "Pregunta y reacciona" }, { en: "Leads the chat", es: "Lleva la conversación" }] },
  { id: "repair", en: "Fixes problems", es: "Resuelve problemas", bands: [{ en: "Gets stuck", es: "Se bloquea" }, { en: "Asks for help", es: "Pide ayuda" }, { en: "Rephrases", es: "Lo dice de otra forma" }, { en: "Recovers smoothly", es: "Se recupera sin problema" }] },
];
export function Rubric({ course }: { course: C }) {
  const en = course === "es";
  const ui = en ? "en" : "es";
  const [seats, setSeats] = useState(30);
  const [task, setTask] = useState("");
  return (
    <>
      <div className="noprint row">
        <label>
          {en ? "Seats" : "Puestos"} <input type="number" min={1} max={40} value={seats} onChange={(e) => setSeats(Math.max(1, Math.min(40, Number(e.target.value) || 1)))} />
        </label>
        <label>
          {en ? "Task (optional)" : "Tarea (opcional)"} <input value={task} maxLength={60} onChange={(e) => setTask(e.target.value)} placeholder={en ? "e.g. café role-play" : "p. ej. juego de rol en la cafetería"} />
        </label>
      </div>
      <p className="note noprint">{en ? "This sheet is for paper only: nothing you type here is saved. Seat numbers, not names. Bands are a teacher's judgement, not an exam grade." : "Esta hoja es solo para papel: nada de lo que escribes se guarda. Números de puesto, no nombres. Las bandas son el criterio del profesor, no una nota de examen."}</p>
      <section className="rubric-sheet">
        <h2>
          🗣️ {en ? "Speaking rubric" : "Rúbrica de expresión oral"}
          {task && ` · ${task}`}
        </h2>
        <table className="rubric-key">
          <thead>
            <tr>
              <th />
              {[1, 2, 3, 4].map((n) => (
                <th key={n}>{n}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {RUBRIC.map((r) => (
              <tr key={r.id}>
                <th>{r[ui]}</th>
                {r.bands.map((b) => (
                  <td key={b.en}>{b[ui]}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <div className="rubric-scroll" tabIndex={0} role="region" aria-label={en ? "Marks by seat" : "Notas por puesto"}>
        <table className="rubric-grid">
          <thead>
            <tr>
              <th>{en ? "Seat" : "Puesto"}</th>
              {RUBRIC.map((r) => (
                <th key={r.id}>{r[ui]}</th>
              ))}
              <th>{en ? "Next step" : "Siguiente paso"}</th>
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: seats }, (_, i) => (
              <tr key={i}>
                <th>{i + 1}</th>
                {RUBRIC.map((r) => (
                  <td key={r.id}>1 2 3 4</td>
                ))}
                <td />
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      </section>
      <button className="btn noprint" onClick={() => print()}>
        🖨️ {en ? "Print the rubric" : "Imprime la rúbrica"}
      </button>
    </>
  );
}

/* ---------- #14 Lesson builder ---------- */
export type Block = { id: string; kind: "warm" | "main" | "game" | "close"; icon: string; label: string; href: string; mins: number };
export function blocksFor(course: C): Block[] {
  const en = course === "es";
  const ui = en ? "en" : "es";
  const Q = q(course);
  return [
    ...CHANTS[course].map((c) => ({ id: `chant-${c.id}`, kind: "warm" as const, icon: "🥁", label: `${en ? "Chant" : "Ritmo"}: ${c.title}`, href: `/chants${Q}`, mins: 3 })),
    ...GYM.filter((g) => !g.href).map((g) => ({ id: `gym-${g.id}`, kind: "warm" as const, icon: g.icon, label: g.title[ui], href: `/gym/${g.id}${Q}`, mins: 5 })),
    ...CULTURE[course].map((c) => ({ id: `culture-${c.id}`, kind: "warm" as const, icon: c.icon, label: `${en ? "Culture" : "Cultura"}: ${c.title}`, href: `/culture${Q}#${c.id}`, mins: 3 })),
    ...SCENES[course].map((s) => ({ id: s.id, kind: "main" as const, icon: s.icon, label: s.title[ui], href: `/real-life/${s.id}${Q}`, mins: 8 })),
    ...BRANCHES[course].map((b) => ({ id: b.id, kind: "main" as const, icon: "🔀", label: b.title[ui], href: `/branch/${b.id}${Q}`, mins: 8 })),
    ...PRINTABLES[course].map((p) => ({ id: p.id, kind: "game" as const, icon: p.icon, label: p.title[ui], href: `/make/${p.id}${Q}`, mins: 15 })),
    { id: "taboo", kind: "game", icon: "🚫", label: en ? "Say it without the word" : "Dilo sin la palabra", href: `/taboo${Q}`, mins: 10 },
    { id: "boss", kind: "close", icon: "⚔️", label: en ? "Boss level on the board" : "Nivel final en la pizarra", href: `/boss${Q}`, mins: 5 },
    { id: "whiteboard", kind: "close", icon: "🖥️", label: en ? "Whiteboard: cold call by number" : "Pizarra: preguntar por número", href: `/whiteboard${Q}`, mins: 5 },
    { id: "exit", kind: "close", icon: "🚪", label: en ? "Exit line: each seat says one line" : "Frase de salida: cada puesto dice una frase", href: "", mins: 3 },
  ];
}
const KINDS: Block["kind"][] = ["warm", "main", "game", "close"];
export const BUILDER_KEY = "loopdeck.teach.builder";
export function LessonBuilder({ course }: { course: C }) {
  const en = course === "es";
  const all = useMemo(() => blocksFor(course), [course]);
  const [pick, setPick] = useState<Record<Block["kind"], string>>({ warm: "", main: "", game: "", close: "" });
  const [saved, setSaved] = useState<{ at: string; ids: string[] }[]>([]);
  const key = `${BUILDER_KEY}.${course}`;
  useEffect(() => {
    try {
      setSaved(JSON.parse(localStorage.getItem(key) || "[]"));
    } catch {
      /* none */
    }
  }, [key]);
  const name = { warm: en ? "Warm-up" : "Calentamiento", main: en ? "Main" : "Parte principal", game: en ? "Game" : "Juego", close: en ? "Close" : "Cierre" };
  const chosen = KINDS.map((k) => all.find((b) => b.id === pick[k])).filter((b): b is Block => !!b);
  const mins = chosen.reduce((a, b) => a + b.mins, 0);
  return (
    <>
      <div className="builder noprint">
        {KINDS.map((k) => (
          <label key={k}>
            <b>{name[k]}</b>
            <select value={pick[k]} onChange={(e) => setPick({ ...pick, [k]: e.target.value })}>
              <option value="">—</option>
              {all
                .filter((b) => b.kind === k)
                .map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.icon} {b.label} ({b.mins} min)
                  </option>
                ))}
            </select>
          </label>
        ))}
      </div>
      {chosen.length > 0 && (
        <section className="card builder-plan">
          <h2>
            📝 {en ? "Your lesson" : "Tu clase"} · {mins} min
          </h2>
          <ol>
            {KINDS.map((k) => {
              const b = all.find((x) => x.id === pick[k]);
              return b ? (
                <li key={k}>
                  <b>{name[k]}</b> ({b.mins} min): {b.href ? <a href={b.href}>{b.icon} {b.label}</a> : `${b.icon} ${b.label}`}
                </li>
              ) : null;
            })}
          </ol>
          {mins > 60 && <p className="note">{en ? "That's over an hour: maybe drop one block." : "Pasa de una hora: quizá quita un bloque."}</p>}
          <p className="row noprint">
            <button className="btn" onClick={() => print()}>
              🖨️ {en ? "Print the plan" : "Imprime el plan"}
            </button>
            <button
              className="btn ghost"
              onClick={() => {
                const next = [{ at: new Date().toISOString(), ids: chosen.map((b) => b.id) }, ...saved].slice(0, 20);
                setSaved(next);
                try {
                  localStorage.setItem(key, JSON.stringify(next));
                } catch {
                  /* full */
                }
              }}
            >
              💾 {en ? "Keep on this device" : "Guárdalo en este aparato"}
            </button>
          </p>
        </section>
      )}
      {saved.length > 0 && (
        <section className="noprint">
          <h2>{en ? "Kept plans" : "Planes guardados"}</h2>
          <ul>
            {saved.map((s) => (
              <li key={s.at}>
                <button className="linklike" onClick={() => setPick(Object.fromEntries(KINDS.map((k) => [k, s.ids.find((id) => all.find((b) => b.id === id)?.kind === k) ?? ""])) as Record<Block["kind"], string>)}>
                  {new Date(s.at).toLocaleDateString(en ? "en-GB" : "es-ES")} · {s.ids.map((id) => all.find((b) => b.id === id)?.icon).join(" ")}
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}

/* ---------- #15 Teaching log on this device ---------- */
export const LOG_KEY = "loopdeck.teach.log";
export type LogEntry = { at: string; group: string; did: string; next: string };
/** Group codes only: letters, numbers, dashes and spaces, up to 12. */
export const cleanGroup = (s: string) => s.replace(/[^\w\- ]/g, "").slice(0, 12);
export function logCsv(rows: LogEntry[]): string {
  const esc = (s: string) => `"${s.replace(/"/g, '""')}"`;
  return ["date,group,what we did,next time", ...rows.map((r) => [r.at.slice(0, 10), r.group, r.did, r.next].map(esc).join(","))].join("\n");
}
export function TeachLog({ course }: { course: C }) {
  const en = course === "es";
  const [rows, setRows] = useState<LogEntry[]>([]);
  const [group, setGroup] = useState("");
  const [did, setDid] = useState("");
  const [next, setNext] = useState("");
  useEffect(() => {
    try {
      setRows(JSON.parse(localStorage.getItem(LOG_KEY) || "[]"));
    } catch {
      /* none */
    }
  }, []);
  const save = (r: LogEntry[]) => {
    setRows(r);
    try {
      localStorage.setItem(LOG_KEY, JSON.stringify(r));
    } catch {
      /* full */
    }
  };
  const groups = [...new Set(rows.map((r) => r.group))];
  return (
    <>
      <p className="note">{en ? "For lessons, not people: group codes only (like 9X2), never pupils' names. Never write a safeguarding concern here: follow your school's procedure. Kept only on this device." : "Para clases, no para personas: solo códigos de grupo (como 3ºB), nunca nombres de alumnos. Nunca escribas aquí una preocupación de protección del menor: sigue el protocolo de tu centro. Se guarda solo en este aparato."}</p>
      <form
        className="card log-form"
        onSubmit={(e) => {
          e.preventDefault();
          if (!group || !did.trim()) return;
          save([{ at: new Date().toISOString(), group, did: did.trim().slice(0, 200), next: next.trim().slice(0, 200) }, ...rows].slice(0, 300));
          setDid("");
          setNext("");
        }}
      >
        <label>
          {en ? "Group code" : "Código de grupo"} <input value={group} onChange={(e) => setGroup(cleanGroup(e.target.value))} required list="log-groups" />
        </label>
        <datalist id="log-groups">
          {groups.map((g) => (
            <option key={g} value={g} />
          ))}
        </datalist>
        <label>
          {en ? "What we did" : "Qué hicimos"} <input value={did} onChange={(e) => setDid(e.target.value)} maxLength={200} required placeholder={en ? "e.g. café dominoes, chant: the days" : "p. ej. dominó de la cafetería, ritmo de los días"} />
        </label>
        <label>
          {en ? "Next time" : "La próxima vez"} <input value={next} onChange={(e) => setNext(e.target.value)} maxLength={200} />
        </label>
        <button className="btn">{en ? "Add" : "Añadir"}</button>
      </form>
      {rows.length > 0 && (
        <>
          <table className="log">
            <tbody>
              {rows.map((r) => (
                <tr key={r.at}>
                  <td>{r.at.slice(0, 10)}</td>
                  <td>
                    <b>{r.group}</b>
                  </td>
                  <td>{r.did}</td>
                  <td className="muted">{r.next}</td>
                  <td>
                    <button className="linklike small" aria-label={en ? "Remove" : "Quitar"} onClick={() => save(rows.filter((x) => x !== r))}>
                      ✕
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="row">
            <a className="btn ghost small" download="teaching-log.csv" href={`data:text/csv;charset=utf-8,${encodeURIComponent(logCsv(rows))}`}>
              ⬇️ {en ? "Download as a spreadsheet (CSV)" : "Descargar como hoja de cálculo (CSV)"}
            </a>
          </p>
        </>
      )}
    </>
  );
}

/* ---------- #16 Exchange classes: the same scene, one class in each language ---------- */
export function exchangePairs() {
  // Both courses keep their scenes in the same order (a metro ride pairs with a Tube ride, tapas with the pub).
  return SCENES.es.map((es, i) => ({ es, en: SCENES.en[i]! })).filter((p) => p.en && p.en.group === p.es.group);
}
export function Exchange() {
  const pairs = useMemo(exchangePairs, []);
  const [k, setK] = useState(0);
  const p = pairs[k]!;
  return (
    <>
      <label className="noprint">
        Scene · Escena{" "}
        <select value={k} onChange={(e) => setK(Number(e.target.value))}>
          {pairs.map((x, i) => (
            <option key={x.es.id} value={i}>
              {x.es.icon} {x.es.title.en} · {x.en.title.es}
            </option>
          ))}
        </select>
      </label>
      <div className="exchange">
        <section className="card" lang="es">
          <h2>🇪🇸 {p.es.title.es}</h2>
          <p className="muted small">For the class learning Spanish · para la clase que aprende español</p>
          <ol>
            {p.es.steps.map((s, i) => (
              <li key={i}>
                {s.them && <p className="muted">🗣️ {s.them}</p>}
                <p>
                  <b>{s.you}</b>
                </p>
              </li>
            ))}
          </ol>
        </section>
        <section className="card" lang="en">
          <h2>🇬🇧 {p.en.title.en}</h2>
          <p className="muted small">For the class learning English · para la clase que aprende inglés</p>
          <ol>
            {p.en.steps.map((s, i) => (
              <li key={i}>
                {s.them && <p className="muted">🗣️ {s.them}</p>}
                <p>
                  <b>{s.you}</b>
                </p>
              </li>
            ))}
          </ol>
        </section>
      </div>
      <p className="note">
        How it works: on an audio call between the two schools, or face to face on an exchange visit, each class plays the learner in its new language while the other class plays the local, then swap. Seat numbers, no names. · Cómo funciona: en una llamada de audio entre los dos centros, o en persona durante un intercambio, cada clase hace de
        aprendiz en su nuevo idioma y la otra hace de nativo; luego se cambian. Números de puesto, sin nombres.
      </p>
      <button className="btn noprint" onClick={() => print()}>
        🖨️ Print both scripts · Imprime los dos guiones
      </button>
    </>
  );
}
