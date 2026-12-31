"use client";
/**
 * The learner's own extras (30 Dec): the comeback warm-up (#17), my phrases (#18), seasonal events (#19) and
 * certificates of completion (#20). Everything stays on this device.
 */
import { useEffect, useMemo, useRef, useState } from "react";
import { speak } from "@/lib/audio";
import { SayCheck } from "@/components/MakePlay";
import { readAnswers } from "@/lib/report-extras";
import { enIndex, esIndex } from "@/lib/traps";
import { addCards } from "@/lib/review";
import { readBadges } from "@/lib/course-progress";
import { COURSE_MAP } from "@/content/course-map";
import { PRINTABLES, phrasesOf } from "@/content/printables";

type C = "en" | "es";
const ui = (c: C) => (c === "es" ? "en" : "es");
const useSay = (course: C) => {
  const ctl = useRef<AbortController | null>(null);
  useEffect(() => () => ctl.current?.abort(), []);
  return (t: string, rate = 0.92) => {
    ctl.current?.abort();
    const c = new AbortController();
    ctl.current = c;
    return speak(t, { lang: course, voice: "a", sex: "f", flavour: "spain", rate, signal: c.signal }).catch(() => {});
  };
};
const lineOf = (course: C, key: string): string | null => {
  if (course === "es") return esIndex().get(key)?.p.answers[0] ?? null;
  const a = enIndex().get(key)?.p.answers[0] as { text?: string } | string | undefined;
  return typeof a === "string" ? a : (a?.text ?? null);
};

/** Old wins first, then two recent misses: a gentle way back after a break. */
export function comebackLines(course: C, answers = readAnswers(course)): { line: string; why: "win" | "miss" }[] {
  const by = new Map<string, number[]>();
  for (const a of answers) by.set(a.key, [...(by.get(a.key) ?? []), a.score]);
  const wins: string[] = [];
  const misses: string[] = [];
  for (const [k, xs] of [...by.entries()].reverse()) {
    const l = lineOf(course, k);
    if (!l) continue;
    if (xs.slice(-2).every((n) => n >= 85) && xs.length >= 2) wins.push(l);
    else if (xs[xs.length - 1]! < 65) misses.push(l);
  }
  return [...wins.slice(0, 5).map((line) => ({ line, why: "win" as const })), ...misses.slice(0, 2).map((line) => ({ line, why: "miss" as const }))];
}

export function Comeback({ course }: { course: C }) {
  const en = course === "es";
  const say = useSay(course);
  const [list, setList] = useState<{ line: string; why: "win" | "miss" }[] | null>(null);
  const [i, setI] = useState(0);
  useEffect(() => setList(comebackLines(course)), [course]);
  if (!list) return null;
  if (!list.length)
    return (
      <p>
        {en ? "Nothing to warm up with yet: start with a short lesson." : "Aún no hay nada para calentar: empieza con una lección corta."}{" "}
        <a href={course === "es" ? "/spanish" : "/"}>{en ? "Lessons →" : "Lecciones →"}</a>
      </p>
    );
  const it = list[i];
  if (!it)
    return (
      <div className="mk-show">
        <p className="mk-big">🌱 {en ? "Warmed up. Welcome back." : "Ya has calentado. Bienvenido de nuevo."}</p>
        <a className="btn" href={`/level${course === "es" ? "?c=es" : ""}`}>
          {en ? "See what's next →" : "Mira lo siguiente →"}
        </a>
      </div>
    );
  return (
    <div className="mk-show">
      <p className="muted small">
        {i + 1} / {list.length} · {it.why === "win" ? (en ? "one you'd already got: easy start" : "una que ya sabías: para empezar fácil") : en ? "one to try again" : "una para intentar otra vez"}
      </p>
      <p className="mk-big" lang={course}>
        {it.line}{" "}
        <button className="linklike small" onClick={() => void say(it.line)}>
          🔊
        </button>
      </p>
      <SayCheck key={i} target={it.line} lang={course} ui={ui(course)} />
      <button className="btn small" onClick={() => setI(i + 1)}>
        {en ? "Next →" : "Siguiente →"}
      </button>
    </div>
  );
}

type Mine = { text: string; meaning: string; at: string };
const MINE = (c: C) => `loopdeck.my-phrases.${c}`;
export const readMine = (c: C): Mine[] => {
  try {
    const xs = JSON.parse(localStorage.getItem(MINE(c)) || "[]") as Mine[];
    return Array.isArray(xs) ? xs : [];
  } catch {
    return [];
  }
};
export function saveMine(c: C, text: string, meaning = ""): void {
  const t = text.trim().slice(0, 160);
  if (!t) return;
  const xs = readMine(c).filter((x) => x.text !== t);
  try {
    localStorage.setItem(MINE(c), JSON.stringify([{ text: t, meaning: meaning.trim().slice(0, 120), at: new Date().toISOString() }, ...xs].slice(0, 200)));
  } catch {
    /* private mode */
  }
}

export function MyPhrases({ course }: { course: C }) {
  const en = course === "es";
  const say = useSay(course);
  const [list, setList] = useState<Mine[]>([]);
  const [text, setText] = useState("");
  const [meaning, setMeaning] = useState("");
  const [msg, setMsg] = useState("");
  const [open, setOpen] = useState<string | null>(null);
  useEffect(() => setList(readMine(course)), [course]);
  const add = () => {
    saveMine(course, text, meaning);
    setList(readMine(course));
    setText("");
    setMeaning("");
  };
  const remove = (t: string) => {
    try {
      localStorage.setItem(MINE(course), JSON.stringify(readMine(course).filter((x) => x.text !== t)));
    } catch {
      /* private mode */
    }
    setList(readMine(course));
  };
  const toReview = () => {
    addCards(list.map((x) => ({ course, prompt: x.meaning || x.text, model: x.text, from: en ? "My phrases" : "Mis frases", href: `/my-phrases${course === "es" ? "?c=es" : ""}`, src: "quick" as const })));
    setMsg(en ? `${list.length} sent to your review: they'll come back on the usual schedule.` : `${list.length} enviadas a tu repaso: volverán con el calendario de siempre.`);
  };
  return (
    <div className="mk-show">
      <div className="mk-form">
        <label>
          {en ? "A line you want for your own life (in Spanish)" : "Una frase que quieras para tu vida (en inglés)"}
          <input value={text} maxLength={160} onChange={(e) => setText(e.target.value)} lang={course} placeholder={course === "es" ? "¿Me cobras, por favor?" : "Could I get the bill, please?"} />
        </label>
        <label>
          {en ? "What it means (optional, for the review)" : "Qué significa (opcional, para el repaso)"}
          <input value={meaning} maxLength={120} onChange={(e) => setMeaning(e.target.value)} />
        </label>
        <p className="row">
          <button className="btn small" onClick={add} disabled={!text.trim()}>
            ⭐ {en ? "Save it" : "Guárdala"}
          </button>
          {list.length > 0 && (
            <button className="btn ghost small" onClick={toReview}>
              🔁 {en ? "Send all to my review" : "Mándalas todas a mi repaso"}
            </button>
          )}
        </p>
        {msg && <p className="note">{msg}</p>}
        <p className="note">{en ? "Check new phrases with a teacher or a native speaker. Kept on this device only." : "Revisa las frases nuevas con un profesor o un nativo. Solo se guardan en este dispositivo."}</p>
      </div>
      <ul className="mine-list">
        {list.map((x) => (
          <li key={x.text} className="card">
            <p lang={course}>
              <b>{x.text}</b> {x.meaning && <span className="muted small">· {x.meaning}</span>}
            </p>
            <p className="row">
              <button className="btn ghost small" onClick={() => void say(x.text)}>
                🔊
              </button>
              <button className="btn ghost small" onClick={() => setOpen(open === x.text ? null : x.text)}>
                🎙️ {en ? "Practise" : "Practica"}
              </button>
              <button className="btn ghost small" onClick={() => remove(x.text)}>
                🗑️ {en ? "Remove" : "Quitar"}
              </button>
            </p>
            {open === x.text && <SayCheck target={x.text} lang={course} ui={ui(course)} />}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Seasonal events (#19): a 60-second challenge with the season's phrases, open during its dates. */
export const EVENTS = [
  { id: "winter", icon: "🎄", from: "12-01", to: "01-10", title: { en: "Winter festivals", es: "Fiestas de invierno" }, topic: ["bingo-christmas"] },
  { id: "spring", icon: "🌸", from: "03-01", to: "04-30", title: { en: "Spring festivals", es: "Fiestas de primavera" }, topic: ["dominoes-festivals"] },
  { id: "summer", icon: "☀️", from: "06-15", to: "09-15", title: { en: "Summer", es: "El verano" }, topic: ["spinner-summer"] },
];
export function activeEvent(now = new Date()) {
  const md = `${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  return EVENTS.find((e) => (e.from <= e.to ? md >= e.from && md <= e.to : md >= e.from || md <= e.to)) ?? null;
}

export function SeasonEvent({ course }: { course: C }) {
  const en = course === "es";
  const say = useSay(course);
  const [ev, setEv] = useState<(typeof EVENTS)[number] | null>(null);
  const [chosen, setChosen] = useState<string | null>(null);
  const [left, setLeft] = useState(0);
  const [hits, setHits] = useState(0);
  const [line, setLine] = useState<string | null>(null);
  useEffect(() => setEv(activeEvent()), []);
  const e = EVENTS.find((x) => x.id === (chosen ?? ev?.id)) ?? null;
  const phrases = useMemo(() => (e ? e.topic.flatMap((t) => phrasesOf(PRINTABLES[course].find((p) => p.id === `${course}-${t}`)!)) : []), [e, course]);
  const KEY = e ? `loopdeck.event.${course}.${e.id}.${new Date().getFullYear()}` : "";
  const [best, setBest] = useState(0);
  useEffect(() => {
    try {
      setBest(KEY ? Number(localStorage.getItem(KEY) || 0) : 0);
    } catch {
      /* private mode */
    }
  }, [KEY]);
  useEffect(() => {
    if (left <= 0) return;
    const t = setTimeout(() => setLeft((x) => x - 1), 1000);
    return () => clearTimeout(t);
  }, [left]);
  useEffect(() => {
    if (left === 0 && hits > best && KEY) {
      setBest(hits);
      try {
        localStorage.setItem(KEY, String(hits));
      } catch {
        /* private mode */
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [left]);
  const next = () => {
    const l = phrases[Math.floor(Math.random() * phrases.length)]!;
    setLine(l);
    void say(l);
  };
  return (
    <div className="mk-show">
      <p>{ev ? (en ? `On now: ${ev.icon} ${ev.title.en}` : `Ahora: ${ev.icon} ${ev.title.es}`) : en ? "No event on right now: practise any of them." : "Ahora no hay ningún evento: practica cualquiera."}</p>
      <div className="row mk-modes" role="radiogroup">
        {EVENTS.map((x) => (
          <button key={x.id} role="radio" aria-checked={e?.id === x.id} className={`rp-chip small ${e?.id === x.id ? "on" : ""}`} onClick={() => (setChosen(x.id), setLeft(0))}>
            {x.icon} {x.title[en ? "en" : "es"]}
          </button>
        ))}
      </div>
      {e && (
        <>
          <p className="muted">{en ? `60 seconds: hear it, say it. Best this year: ${best}.` : `60 segundos: escúchala y dila. Récord de este año: ${best}.`}</p>
          {left === 0 ? (
            <button className="btn" onClick={() => (setHits(0), setLeft(60), next())}>
              ⏱️ {en ? "Start" : "Empieza"}
            </button>
          ) : (
            <>
              <p className="gym-timer">
                ⏱️ {left}s · ✓ {hits}
              </p>
              {line && (
                <>
                  <p className="mk-huge" lang={course}>
                    {line}
                  </p>
                  <SayCheck key={line + hits} target={line} lang={course} ui={ui(course)} onScore={(n) => n >= 85 && (setHits((h) => h + 1), next())} />
                  <p className="row">
                    <button className="btn ghost small" onClick={() => (setHits((h) => h + 1), next())}>
                      ✓ {en ? "I said it (no mic)" : "La dije (sin micro)"}
                    </button>
                    <button className="btn ghost small" onClick={next}>
                      {en ? "Skip" : "Saltar"}
                    </button>
                  </p>
                </>
              )}
            </>
          )}
        </>
      )}
    </div>
  );
}

/** Certificates of completion (#20): one per stage badge earned on this device. Not an official qualification. */
export function Certificates({ course }: { course: C }) {
  const en = course === "es";
  const [earned, setEarned] = useState<Record<string, string>>({});
  const [pick, setPick] = useState<string | null>(null);
  useEffect(() => setEarned(readBadges()), []);
  const stages = COURSE_MAP[course].filter((s) => earned[`${course}:${s.id}`]);
  const st = stages.find((s) => s.id === pick) ?? stages[0];
  if (!stages.length)
    return (
      <p>
        {en ? "No stage completed yet. Complete your first one (80% of a stage's activities) and its record appears here." : "Aún no has completado ninguna etapa. Completa la primera (el 80 % de las actividades de una etapa) y su registro aparecerá aquí."}{" "}
        <a href={`/level${course === "es" ? "?c=es" : ""}`}>{en ? "Your level report →" : "Tu informe de nivel →"}</a>
      </p>
    );
  const date = new Date(earned[`${course}:${st!.id}`]!).toLocaleDateString(en ? "en-GB" : "es-ES", { day: "numeric", month: "long", year: "numeric" });
  return (
    <div>
      <div className="row mk-modes no-print">
        {stages.map((s) => (
          <button key={s.id} className={`rp-chip small ${st?.id === s.id ? "on" : ""}`} onClick={() => setPick(s.id)}>
            🏅 {s.cefr}
          </button>
        ))}
        <button className="btn small" onClick={() => window.print()}>
          🖨️ {en ? "Print or save as PDF" : "Imprimir o guardar en PDF"}
        </button>
      </div>
      <div className="cert">
        <p className="cert-brand">Loop Deck</p>
        <h2>{en ? "Stage completed" : "Etapa completada"}</h2>
        <p className="cert-stage">
          {st!.cefr} · {st!.title[en ? "en" : "es"]}
        </p>
        <p>{en ? "The learner who practised on this device completed the stage:" : "El alumno que practicó en este dispositivo ha completado la etapa:"}</p>
        <p className="cert-blurb">{st!.blurb[en ? "en" : "es"]}</p>
        <p className="cert-line">{en ? "Name (write it by hand): " : "Nombre (escríbelo a mano): "}______________________________</p>
        <p>
          {en ? "Completed on " : "Completada el "}
          <b>{date}</b>
        </p>
        <p className="cert-small">{en ? "A record of completion from Loop Deck, estimated from practice on this device. Not an official qualification or a CEFR certificate: for one of those, see the real exams page." : "Un registro de etapa completada de Loop Deck, estimado con la práctica en este dispositivo. No es un título oficial ni un certificado del MCER: para eso, mira la página de exámenes oficiales."}</p>
      </div>
    </div>
  );
}
