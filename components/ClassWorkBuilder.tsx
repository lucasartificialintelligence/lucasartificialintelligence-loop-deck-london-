"use client";
/**
 * Teacher mode, the teacher's side (19 Dec): pick up to 8 calls, add a class label (never a pupil's name), get a link
 * for the class; then paste the codes pupils send back and see a table by class number. The work you set is remembered
 * on this device so results show with the calls' names. Nothing goes to a server.
 */
import { useEffect, useMemo, useState } from "react";
import { DIRECTION_KEY } from "@/lib/spanish";
import { encodeWork, MAX_CALLS, parseResult, SET_KEY, tidyLabel, today, workId, type Parsed, type SetWork } from "@/lib/class-work";
import type { CallItem } from "@/lib/class-calls";

const T = {
  en: {
    title: "🏫 Class work",
    intro: "Set calls for your class. Pupils open the link, type only their number in the class, do the calls, and send you a short code. Nothing is stored on a server and no pupil names are used.",
    course: "Your class is learning",
    en: "English",
    es: "Spanish",
    label: "Class label (optional, e.g. 9B). Never a pupil's name.",
    pick: (n: number, max: number) => `Calls (${n} of up to ${max})`,
    find: "Find a call",
    make: "Make the class link",
    link: "Link for your class",
    copy: "Copy link",
    copied: "Copied",
    results: "Results",
    paste: "Paste the codes your pupils sent (one per line, or all together)",
    num: "No.",
    bad: (n: number) => `${n} code(s) couldn't be read: check for typos.`,
    unknown: "Work set on another device",
    done: (d: number, of: number) => `${d} of ${of} done`,
    key: "✅ every line from memory · 🟡 some lines with help · — not done yet",
    set: "Work you've set",
  },
  es: {
    title: "🏫 Tareas de clase",
    intro: "Pon llamadas como tarea para tu clase. Los alumnos abren el enlace, escriben solo su número de lista, hacen las llamadas y te mandan un código corto. No se guarda nada en un servidor y no se usan nombres de alumnos.",
    course: "Tu clase aprende",
    en: "Inglés",
    es: "Español",
    label: "Nombre de la clase (opcional, p. ej. 3ºB). Nunca el nombre de un alumno.",
    pick: (n: number, max: number) => `Llamadas (${n} de ${max} como máximo)`,
    find: "Buscar una llamada",
    make: "Crear el enlace para la clase",
    link: "Enlace para tu clase",
    copy: "Copiar enlace",
    copied: "Copiado",
    results: "Resultados",
    paste: "Pega los códigos que te han mandado (uno por línea, o todos juntos)",
    num: "Nº",
    bad: (n: number) => `No se pudo leer ${n} código(s): revisa si hay erratas.`,
    unknown: "Tarea creada en otro dispositivo",
    done: (d: number, of: number) => `${d} de ${of} hechas`,
    key: "✅ todas las frases de memoria · 🟡 alguna con ayuda · — sin hacer",
    set: "Tareas que has puesto",
  },
};

const loadSet = (): SetWork[] => {
  try {
    return JSON.parse(localStorage.getItem(SET_KEY) || "[]") as SetWork[];
  } catch {
    return [];
  }
};

export default function ClassWorkBuilder({ calls }: { calls: CallItem[] }) {
  const [course, setCourse] = useState<"en" | "es">("en");
  const [label, setLabel] = useState("");
  const [picked, setPicked] = useState<string[]>([]);
  const [q, setQ] = useState("");
  const [link, setLink] = useState("");
  const [copied, setCopied] = useState(false);
  const [codes, setCodes] = useState("");
  const [sets, setSets] = useState<SetWork[]>([]);
  const ui = course === "en" ? "es" : "en";
  const t = T[ui];

  useEffect(() => {
    try {
      if (localStorage.getItem(DIRECTION_KEY) === "en_to_es") setCourse("es");
    } catch {
      /* private mode */
    }
    setSets(loadSet());
  }, []);

  const mine = calls.filter((c) => c.lang === course && (!q.trim() || c.title.toLowerCase().includes(q.trim().toLowerCase())));
  const titleOf = (hack: string) => calls.find((c) => c.hack === hack)?.title ?? hack;

  const toggle = (hack: string) => setPicked((p) => (p.includes(hack) ? p.filter((x) => x !== hack) : p.length < MAX_CALLS ? [...p, hack] : p));
  const make = () => {
    const w = { v: 1 as const, c: course, s: picked, l: tidyLabel(label), t: today() };
    const code = encodeWork(w);
    const url = `${location.origin}/clase?w=${code}`;
    setLink(url);
    const next = [{ id: workId(w), code, w }, ...loadSet().filter((x) => x.code !== code)].slice(0, 30);
    try {
      localStorage.setItem(SET_KEY, JSON.stringify(next));
    } catch {
      /* private mode: the link still works */
    }
    setSets(next);
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* the link is on screen */
    }
  };

  // Results: every code found in the pasted text, the latest per work and pupil number.
  const { byWork, bad } = useMemo(() => {
    const found = codes.toUpperCase().match(/LD\.[0-9A-Z]{4}\.\d{1,2}\.[0-9A-Z-]+\.[0-9A-Z]{2}/g) ?? [];
    const rough = codes.toUpperCase().match(/LD\.\S+/g) ?? [];
    const by = new Map<string, Map<number, Parsed>>();
    let badN = rough.length - found.length;
    for (const c of found) {
      const p = parseResult(c);
      if (!p) {
        badN++;
        continue;
      }
      if (!by.has(p.id)) by.set(p.id, new Map());
      by.get(p.id)!.set(p.num, p);
    }
    return { byWork: by, bad: badN };
  }, [codes]);

  return (
    <div className="classwork" lang={ui}>
      <h1>{t.title}</h1>
      <p className="note">{t.intro}</p>

      <section className="card">
        <div className="row cw-course" role="radiogroup" aria-label={t.course}>
          <span>{t.course}:</span>
          {(["en", "es"] as const).map((c) => (
            <button key={c} role="radio" aria-checked={course === c} className={`rp-chip ${course === c ? "on" : ""}`} onClick={() => (setCourse(c), setPicked([]), setLink(""))}>
              {t[c]}
            </button>
          ))}
        </div>
        <label className="cw-label">
          {t.label}
          <input value={label} maxLength={20} onChange={(e) => setLabel(e.target.value)} placeholder="9B" />
        </label>
        <h3>{t.pick(picked.length, MAX_CALLS)}</h3>
        <input className="cw-find" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.find} aria-label={t.find} />
        <ul className="cw-list">
          {mine.map((c) => (
            <li key={c.hack}>
              <label>
                <input type="checkbox" checked={picked.includes(c.hack)} disabled={!picked.includes(c.hack) && picked.length >= MAX_CALLS} onChange={() => toggle(c.hack)} /> {c.title}
              </label>
            </li>
          ))}
        </ul>
        <button className="btn wide" disabled={!picked.length} onClick={make}>
          {t.make}
        </button>
        {link && (
          <div className="cw-link">
            <h3>{t.link}</h3>
            <code>{link}</code>
            <button className="btn small" onClick={() => void copy()}>
              {copied ? t.copied : t.copy}
            </button>
          </div>
        )}
      </section>

      <section className="card">
        <h2>{t.results}</h2>
        <label className="cw-paste">
          {t.paste}
          <textarea rows={5} value={codes} onChange={(e) => setCodes(e.target.value)} placeholder="LD.K3X9.7.33-23-X.Q2" spellCheck={false} />
        </label>
        {bad > 0 && <p className="flag">{t.bad(bad)}</p>}
        {[...byWork.entries()].map(([id, pupils]) => {
          const set = sets.find((x) => x.id === id);
          const cols = set ? set.w.s : (pupils.values().next().value as Parsed).items.map((_, i) => `#${i + 1}`);
          const rows = [...pupils.values()].sort((a, b) => a.num - b.num);
          return (
            <div key={id} className="cw-table">
              <h3>
                {set ? `${set.w.l ? `${set.w.l} · ` : ""}${id}` : `${t.unknown} · ${id}`}
              </h3>
              <table>
                <thead>
                  <tr>
                    <th>{t.num}</th>
                    {cols.map((c) => (
                      <th key={c}>{set ? titleOf(c) : c}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((p) => (
                    <tr key={p.num}>
                      <td>{p.num}</td>
                      {cols.map((c, i) => {
                        const x = p.items[i];
                        return <td key={c}>{x ? `${x.m === x.o ? "✅" : "🟡"} ${x.m}/${x.o}` : "—"}</td>;
                      })}
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr>
                    <td />
                    {cols.map((c, i) => (
                      <td key={c}>{t.done(rows.filter((p) => p.items[i]).length, rows.length)}</td>
                    ))}
                  </tr>
                </tfoot>
              </table>
            </div>
          );
        })}
        <p className="note">{t.key}</p>
      </section>

      {sets.length > 0 && (
        <section className="card">
          <h3>{t.set}</h3>
          <ul>
            {sets.map((x) => (
              <li key={x.code}>
                <b>{x.w.l || "—"}</b> · {x.id} · {x.w.s.map(titleOf).join(", ")}{" "}
                <button className="btn ghost small" onClick={() => (setLink(`${location.origin}/clase?w=${x.code}`), setCopied(false))}>
                  🔗
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
