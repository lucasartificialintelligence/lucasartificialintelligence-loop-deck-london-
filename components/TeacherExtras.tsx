"use client";
/** The whiteboard class mode (30 Dec, #22) and the CPD read-tracker (#24). No pupil data: teams only. */
import { useEffect, useMemo, useRef, useState } from "react";
import { speak } from "@/lib/audio";
import { Teams } from "@/components/MakePlay";
import { enIndex, esIndex } from "@/lib/traps";
import { COURSE_MAP } from "@/content/course-map";
import { PRINTABLES, TOPICS, phrasesOf } from "@/content/printables";
import { SCENES } from "@/content/real-life";
import { CPD } from "@/content/teachers";

type C = "en" | "es";

/** The lines of one app lesson, in order. */
export function lessonLines(course: C, lessonId: string): string[] {
  const idx = course === "es" ? esIndex() : enIndex();
  const out: string[] = [];
  for (const [k, v] of idx as Map<string, { p: { answers: unknown[] } }>) {
    if (!k.startsWith(`${lessonId}:`)) continue;
    const a = v.p.answers[0] as { text?: string } | string | undefined;
    const t = typeof a === "string" ? a : a?.text;
    if (t) out.push(t);
  }
  return [...new Set(out)];
}

export function Whiteboard({ course }: { course: C }) {
  const en = course === "es";
  const ui = en ? "en" : "es";
  const ctl = useRef<AbortController | null>(null);
  const say = (t: string, rate = 0.92) => {
    ctl.current?.abort();
    const c = new AbortController();
    ctl.current = c;
    void speak(t, { lang: course, voice: "a", sex: "f", flavour: "spain", rate, signal: c.signal }).catch(() => {});
  };
  const lessons = useMemo(() => {
    const seen = new Set<string>();
    return COURSE_MAP[course].flatMap((s) =>
      s.cando.flatMap((d) =>
        d.links
          .map((l) => ({ id: /^\/(lesson|spanish)\/([\w-]+)$/.exec(l.href.split("?")[0]!)?.[2], label: l.label[ui], cefr: s.cefr }))
          .filter((x): x is { id: string; label: string; cefr: string } => !!x.id && !seen.has(x.id) && !!seen.add(x.id)),
      ),
    );
  }, [course, ui]);
  const sources = [
    ...lessons.map((l) => ({ key: `l:${l.id}`, label: `${l.cefr} · ${l.label}` })),
    ...TOPICS.filter((t) => t.id !== "classroom").map((t) => ({ key: `t:${t.id}`, label: `✂️ ${t.title[ui]}` })),
    ...SCENES[course].map((s) => ({ key: `s:${s.id}`, label: `🌍 ${s.title[ui]}` })),
  ];
  const [src, setSrc] = useState(sources[0]?.key ?? "");
  const phrases = useMemo(() => {
    const [k, id] = [src.slice(0, 1), src.slice(2)];
    if (k === "l") return lessonLines(course, id);
    if (k === "t") return [...new Set(PRINTABLES[course].filter((p) => p.topic === id).flatMap(phrasesOf))];
    return SCENES[course].find((s) => s.id === id)?.steps.map((x) => x.you) ?? [];
  }, [src, course]);
  return (
    <div className="wb">
      <label className="no-print">
        {en ? "Lines from: " : "Frases de: "}
        <select value={src} onChange={(e) => setSrc(e.target.value)}>
          {sources.map((s) => (
            <option key={s.key} value={s.key}>
              {s.label}
            </option>
          ))}
        </select>
      </label>
      <p className="muted small">{en ? `${phrases.length} lines. Two teams take turns: the class says it together, then one pupil alone, without looking.` : `${phrases.length} frases. Dos equipos por turnos: la clase la dice a la vez y luego un alumno solo, sin mirar.`}</p>
      {phrases.length > 0 ? <Teams key={src} phrases={phrases} ui={ui} lang={course} say={say} /> : <p>{en ? "No lines here yet." : "Aquí aún no hay frases."}</p>}
    </div>
  );
}

export function CpdTracker({ course }: { course: C }) {
  const en = course === "es";
  const ui = en ? "en" : "es";
  const KEY = "loopdeck.cpd";
  const [done, setDone] = useState<string[]>([]);
  useEffect(() => {
    try {
      setDone(JSON.parse(localStorage.getItem(KEY) || "[]"));
    } catch {
      /* private mode */
    }
  }, []);
  const toggle = (id: string) =>
    setDone((d) => {
      const n = d.includes(id) ? d.filter((x) => x !== id) : [...d, id];
      try {
        localStorage.setItem(KEY, JSON.stringify(n));
      } catch {
        /* private mode */
      }
      return n;
    });
  return (
    <div className="cpd">
      <p className="muted">{en ? `${done.length} of ${CPD.length} modules read.` : `${done.length} de ${CPD.length} módulos leídos.`}</p>
      {CPD.map((m) => (
        <section key={m.id} className="card">
          <h2>{m.title[ui]}</h2>
          {m.body.map((b) => (
            <p key={b.en}>{b[ui]}</p>
          ))}
          <p>
            <b>{en ? "Try this in class: " : "Pruébalo en clase: "}</b>
            {m.tryIt[ui]}
          </p>
          <p className="muted">
            <b>{en ? "Think about: " : "Piénsalo: "}</b>
            {m.think[ui]}
          </p>
          <label>
            <input type="checkbox" checked={done.includes(m.id)} onChange={() => toggle(m.id)} /> {en ? "I've read this and tried it" : "Lo he leído y lo he probado"}
          </label>
        </section>
      ))}
    </div>
  );
}
