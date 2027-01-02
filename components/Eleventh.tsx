"use client";
/**
 * The eleventh set (2 Jan 2027): say it kinder, subject quiz, word problems, practicals, a newcomer's first week,
 * milestones, the confidence map, homework by code, pair-work cards, subject cover lessons, the recording list and
 * Portuguese conversations. Everything stays on this device. Loop Deck keeps no recordings of your voice.
 */
import "@/styles/feat-ninth.css";
import { useEffect, useMemo, useRef, useState } from "react";
import { speak } from "@/lib/audio";
import { SayCheck } from "@/components/MakePlay";
import { markLab } from "@/lib/lab-progress";
import { BRANCHES, pickChoice } from "@/content/eighth";
import { MORE_BRANCHES } from "@/content/conversations-more";
import { CONF_TOPICS } from "@/content/ninth";
import { SUBJECTS } from "@/content/subjects";
import { FIRST_WEEK, HOMEWORK_MENU, KINDER, PRACTICAL, WORD_PROBLEMS, decodeHomework, encodeHomework, milestonesReached } from "@/content/eleventh";
import { PT_BRANCHES } from "@/content/portuguese";
import { hearPt, speakPt } from "@/lib/pt-voice";
import { canRecognise } from "@/lib/listen";
import { reviewItems } from "@/lib/tenth";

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
function useSay(course: C) {
  const ctl = useRef<AbortController | null>(null);
  useEffect(() => () => ctl.current?.abort(), []);
  return (t: string, rate = 0.92) => {
    ctl.current?.abort();
    ctl.current = new AbortController();
    return speak(t, { lang: course, voice: "a", sex: "f", flavour: course === "es" ? "spain" : "neutral", rate, signal: ctl.current.signal }).catch(() => {});
  };
}
function Say({ course, say, means, cue }: { course: C; say: string; means?: string; cue?: string }) {
  const s = useSay(course);
  return (
    <div className="card big-line">
      {cue && <p className="small muted">{cue}</p>}
      <p className="say-big">{say}</p>
      {means && <p className="small muted">{means}</p>}
      <button className="btn ghost small" onClick={() => void s(say)}>
        🔊 {t2(course, "Hear it", "Escúchalo")}
      </button>
      <SayCheck key={say} target={say} lang={course} ui={ui(course)} onScore={(n) => n >= 70 && markLab()} />
    </div>
  );
}

/* #7 */
export function SayKinder({ course }: { course: C }) {
  return (
    <>
      {KINDER[course].map((k) => (
        <div key={k.kind}>
          <p>
            ❌ <s>{k.blunt}</s>
          </p>
          <Say course={course} cue={t2(course, "Say it kinder:", "Dilo con más tacto:")} say={k.kind} means={k.means} />
        </div>
      ))}
    </>
  );
}

/* #16 Subject quiz: hear the meaning, say the word */
export function SubjectQuiz({ course }: { course: C }) {
  const pool = useMemo(() => SUBJECTS.flatMap((s) => [...s.ks3, ...s.ks4].flatMap((t) => t.words.map((w) => ({ subject: s, w })))), []);
  const [i, setI] = useState(0);
  const [show, setShow] = useState(false);
  const other = useRef<AbortController | null>(null);
  useEffect(() => setI(Math.floor(Math.random() * pool.length)), [pool.length]);
  const it = pool[i]!;
  const word = course === "es" ? it.w[0] : it.w[1];
  const meaning = course === "es" ? it.w[1] : it.w[0];
  const hearMeaning = () => {
    other.current?.abort();
    other.current = new AbortController();
    void speak(meaning, { lang: course === "es" ? "en" : "es", voice: "a", sex: "f", flavour: "spain", rate: 0.92, signal: other.current.signal }).catch(() => {});
  };
  return (
    <div className="card big-line">
      <p className="small muted">
        {it.subject.icon} {course === "es" ? it.subject.title[1] : it.subject.title[0]}
      </p>
      <p className="say-big">{meaning}</p>
      <button className="btn ghost small" onClick={hearMeaning}>
        🔊 {t2(course, "Hear the meaning", "Oye el significado")}
      </button>
      <p>{t2(course, "Now say the word in Spanish:", "Ahora di la palabra en inglés:")}</p>
      <SayCheck key={word} target={word} lang={course} ui={ui(course)} onScore={() => setShow(true)} />
      <button className="btn ghost small" onClick={() => setShow(true)}>
        {t2(course, "Show me", "Enséñamela")}
      </button>
      {show && <p className="say-big">{word}</p>}
      <button className="btn" onClick={() => (setI(Math.floor(Math.random() * pool.length)), setShow(false))}>
        {t2(course, "Next word", "Otra palabra")} →
      </button>
    </div>
  );
}

/* #14 */
export function WordProblems({ course }: { course: C }) {
  const s = useSay(course);
  const k = course === "es" ? 1 : 0;
  return (
    <>
      {WORD_PROBLEMS.map((w) => (
        <section key={w.problem[0]} className="card">
          <p className="say-big">{w.problem[k]}</p>
          <button className="btn ghost small" onClick={() => void s(w.problem[k])}>
            🔊 {t2(course, "Read it to me", "Léemelo")}
          </button>
          <p>{t2(course, "Say your working out loud:", "Di en voz alta cómo lo resuelves:")}</p>
          <Say course={course} say={w.working[k]} means={w.working[1 - k]} />
        </section>
      ))}
    </>
  );
}

/* #13 */
export function Practical({ course }: { course: C }) {
  const k = course === "es" ? 1 : 0;
  return (
    <>
      <p className="note">{t2(course, "Safety lines come first. Always follow your teacher's instructions in the lab.", "Primero, las frases de seguridad. En el laboratorio, haz siempre lo que diga tu profesor.")}</p>
      {PRACTICAL.map((p, i) => (
        <Say key={p[0]} course={course} cue={i < 3 ? t2(course, "⚠️ Safety", "⚠️ Seguridad") : undefined} say={p[k]} means={p[1 - k]} />
      ))}
    </>
  );
}

/* #15 A newcomer's first week (English course: Spanish screens) */
export function FirstWeek() {
  return (
    <>
      {FIRST_WEEK.map((d) => (
        <section key={d.day} className="card">
          <h2>
            {d.dia} · <span lang="en">{d.day}</span>
          </h2>
          <p>🎯 {d.goal[1]}</p>
          {d.lines.map(([say, means]) => (
            <Say key={say} course="en" say={say} means={means} />
          ))}
        </section>
      ))}
      <section className="card term-card buddy">
        <h2>🤝 Buddy card · Tarjeta para tu compañero</h2>
        <p lang="en">Hi! I'm new and I'm learning English. Please speak slowly and show me where things are. Thank you!</p>
        <p lang="es">¡Hola! Soy nuevo/a y estoy aprendiendo inglés. Habla despacio y enséñame dónde están las cosas. ¡Gracias!</p>
        <p className="no-print">
          <button className="btn" onClick={() => window.print()}>
            🖨️ Imprimir la tarjeta
          </button>
        </p>
      </section>
    </>
  );
}

/* #23 Quiet milestones */
export function Milestones({ course }: { course: C }) {
  const [n, setN] = useState<number | null>(null);
  useEffect(() => {
    try {
      setN(Number(localStorage.getItem(`loopdeck.sayCount.${course}`)) || 0);
    } catch {
      setN(0);
    }
  }, [course]);
  if (n === null) return null;
  const ms = milestonesReached(n);
  const next = ms.find((m) => !m.done);
  return (
    <>
      <p className="say-big">{t2(course, `${n} lines said out loud`, `${n} frases dichas en voz alta`)}</p>
      <ul className="plain">
        {ms.map((m) => (
          <li key={m.at}>
            {m.done ? "●" : "○"} {m.at}
          </li>
        ))}
      </ul>
      {next && <p className="small muted">{t2(course, `Next: ${next.at}.`, `Siguiente: ${next.at}.`)}</p>}
      <p className="small muted">{t2(course, "Counted on this phone since 2 January 2027. No streaks: a day off changes nothing.", "Contadas en este móvil desde el 2 de enero de 2027. Sin rachas: un día libre no cambia nada.")}</p>
    </>
  );
}

/* #25 Confidence map: every rating by topic, over time */
export function ConfidenceMap({ course }: { course: C }) {
  const [h, setH] = useState<{ topic: string; which: string; n: number; at: string }[]>([]);
  useEffect(() => setH(get(`loopdeck.confidence.history.${course}`, [])), [course]);
  if (!h.length)
    return (
      <p className="note">
        {t2(course, "Nothing yet. Rate a topic on ", "Aún nada. Puntúa un tema en ")}
        <a href={`/confidence${course === "es" ? "?c=es" : ""}`}>/confidence</a>
        {t2(course, " and it appears here.", " y aparecerá aquí.")}
      </p>
    );
  return (
    <div className="table-wrap">
      <table className="log">
        <thead>
          <tr>
            <th scope="col">{t2(course, "Topic", "Tema")}</th>
            <th scope="col">{t2(course, "Ratings, oldest first (B = before, A = after)", "Puntuaciones, de más antigua a más nueva (A = antes, D = después)")}</th>
          </tr>
        </thead>
        <tbody>
          {CONF_TOPICS[course].map((t) => {
            const xs = h.filter((x) => x.topic === t.id);
            return (
              <tr key={t.id}>
                <th scope="row">{t.title}</th>
                <td>{xs.length ? xs.map((x) => `${x.at.slice(5, 10)} ${x.which === "before" ? t2(course, "B", "A") : t2(course, "A", "D")}${x.n}`).join(" · ") : "—"}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

/* #27 Homework by code: the learner side */
export function HomeworkCode({ course }: { course: C }) {
  const [code, setCode] = useState("");
  useEffect(() => {
    const c = new URLSearchParams(location.search).get("code");
    if (c) setCode(c);
  }, []);
  const items = decodeHomework(code);
  const q = course === "es" ? "?c=es" : "";
  return (
    <>
      <label>
        {t2(course, "Homework code", "Código de deberes")} <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="HW-1-5-9" />
      </label>
      {code && !items.length && <p className="note">{t2(course, "That code doesn't look right. It starts with HW-.", "Ese código no parece correcto. Empieza por HW-.")}</p>}
      {items.length > 0 && (
        <ol>
          {items.map((n) => {
            const m = HOMEWORK_MENU[n - 1]!;
            return (
              <li key={n}>
                <a href={`${m.href}${q}`}>{t2(course, m.en, m.es)}</a>
              </li>
            );
          })}
        </ol>
      )}
    </>
  );
}

/* #27 Homework by code: the teacher side */
export function HomeworkBuilder() {
  const [pick, setPick] = useState<number[]>([]);
  const code = encodeHomework(pick);
  return (
    <>
      <ul className="plain">
        {HOMEWORK_MENU.map((m, i) => (
          <li key={m.href}>
            <label>
              <input type="checkbox" checked={pick.includes(i + 1)} onChange={() => setPick(pick.includes(i + 1) ? pick.filter((x) => x !== i + 1) : [...pick, i + 1])} /> {i + 1}. {m.en}
            </label>
          </li>
        ))}
      </ul>
      {pick.length > 0 && (
        <section className="card big-line">
          <p className="say-big">{code}</p>
          <p className="small">Pupils go to /homework-code and type it (Spanish course: /homework-code?c=es). The code lists activities only: nothing about any pupil, no sign-in.</p>
          <button className="btn ghost" onClick={() => void navigator.clipboard?.writeText(code)}>
            Copy the code
          </button>
        </section>
      )}
    </>
  );
}

/* #26 Pair-work cards */
export function PairCards({ course }: { course: C }) {
  const list = [...BRANCHES[course], ...MORE_BRANCHES[course]];
  const [b, setB] = useState(0);
  const br = list[b]!;
  const a: string[] = [];
  const bb: string[] = [];
  for (let at = br.start, n = 0; n < 12; n++) {
    const node = br.nodes[at]!;
    bb.push(node.them);
    if (node.end || !node.choices[0]) break;
    a.push(node.choices[0].model);
    at = node.choices[0].next;
  }
  return (
    <>
      <div className="row no-print">
        <label>
          Conversation{" "}
          <select value={b} onChange={(e) => setB(Number(e.target.value))}>
            {list.map((x, i) => (
              <option key={x.id} value={i}>
                {x.title}
              </option>
            ))}
          </select>
        </label>
        <button className="btn" onClick={() => window.print()}>
          🖨️ Print
        </button>
      </div>
      <div className="term-cards">
        <section className="card term-card">
          <h2>Role A · {br.title}</h2>
          <ol>
            {a.map((l, i) => (
              <li key={i} lang={course}>
                {l}
              </li>
            ))}
          </ol>
          <p className="small">Start after B's first line.</p>
        </section>
        <section className="card term-card">
          <h2>Role B · {br.title}</h2>
          <ol>
            {bb.map((l, i) => (
              <li key={i} lang={course}>
                {l}
              </li>
            ))}
          </ol>
          <p className="small">You start.</p>
        </section>
      </div>
    </>
  );
}

/* #28 A 30-minute cover lesson for any subject topic */
export function CoverSubjects() {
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
          Cover lesson (30 min) · {sub.title[1]} · {tp.ks} · {tp.x.title[1]}
        </h2>
        <p className="small">For any adult covering the class. No specialist knowledge needed. Pupils speak; nothing is collected.</p>
        <ol>
          <li>
            <strong>5 min · Words:</strong> read each word; the class repeats. {tp.x.words.map(([es, en]) => `${en} (${es})`).join(", ")}.
          </li>
          <li>
            <strong>10 min · Sentences in pairs:</strong> {tp.x.lines.map(([es, en]) => `“${en}” / “${es}”`).join(" · ")}
          </li>
          <li>
            <strong>10 min · Pairs quiz:</strong> one says a word in English, the other gives the Spanish, then swap.
          </li>
          <li>
            <strong>5 min · Cold call by seat number:</strong> “Use one of today's words in a sentence.”
          </li>
        </ol>
        <p className="small">On screen, if there is one: /subjects/{sub.id}</p>
      </section>
    </>
  );
}

/* #29 The recording list: lines still on a device voice, by pack */
export function RecordList() {
  const items = reviewItems();
  const packs = [...new Set(items.map((i) => i.pack))].map((p) => ({ p, n: items.filter((i) => i.pack === p).length }));
  const csv = () => {
    const rows = [["pack", "line", "meaning"], ...items.map((i) => [i.pack, i.say, i.means])].map((r) => r.map((x) => `"${x.replace(/"/g, '""')}"`).join(","));
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([rows.join("\n")], { type: "text/csv" }));
    a.download = "to-record.csv";
    a.click();
    URL.revokeObjectURL(a.href);
  };
  return (
    <>
      <p>These packs play on the phone's own voice: there's no recording slot for them yet. Use this as the script for a recording session.</p>
      <table className="log">
        <thead>
          <tr>
            <th scope="col">Pack</th>
            <th scope="col">Lines to record</th>
          </tr>
        </thead>
        <tbody>
          {packs.map((x) => (
            <tr key={x.p}>
              <td>{x.p}</td>
              <td>{x.n}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <button className="btn" onClick={csv}>
        ⬇️ Download the script (CSV)
      </button>
      <p className="small muted">
        Lesson lines already have a recording workflow: <a href="/studio/record-first">/studio/record-first</a>.
      </p>
    </>
  );
}

/* #30 Portuguese conversations, on the pilot's own voice and ears */
export function PtTalk() {
  const [b, setB] = useState(0);
  const br = PT_BRANCHES[b]!;
  const [at, setAt] = useState(br.start);
  const [log, setLog] = useState<{ who: "them" | "you"; t: string }[]>([]);
  const [miss, setMiss] = useState(false);
  const [busy, setBusy] = useState(false);
  const ctl = useRef<AbortController | null>(null);
  const node = br.nodes[at]!;
  const fresh = () => {
    ctl.current?.abort();
    ctl.current = new AbortController();
    return ctl.current.signal;
  };
  useEffect(() => {
    void speakPt(node.them, fresh());
    if (node.end) markLab();
  }, [node]);
  useEffect(() => () => ctl.current?.abort(), []);
  const go = (next: string, t: string) => {
    setLog((l) => [...l, { who: "them", t: node.them }, { who: "you", t }]);
    setMiss(false);
    setAt(next);
  };
  const answer = async () => {
    setBusy(true);
    try {
      const r = await hearPt(node.choices.map((c) => c.model).join(" "), fresh());
      const c = pickChoice(node, r.heard);
      if (c) go(c.next, r.heard);
      else setMiss(true);
    } catch {
      setMiss(true);
    }
    setBusy(false);
  };
  const restart = (k = b) => {
    setB(k);
    setAt(PT_BRANCHES[k]!.start);
    setLog([]);
    setMiss(false);
  };
  return (
    <>
      <div className="chips">
        {PT_BRANCHES.map((x, k) => (
          <button key={x.id} className={`rp-chip small ${k === b ? "on" : ""}`} aria-pressed={k === b} onClick={() => restart(k)}>
            {x.title}
          </button>
        ))}
      </div>
      <ol className="plain">
        {log.map((l, i) => (
          <li key={i} lang={l.who === "them" ? "pt-PT" : undefined}>
            {l.who === "them" ? "🗣️" : "🙂"} {l.t}
          </li>
        ))}
      </ol>
      <div className="card big-line">
        <p className="say-big" lang="pt-PT">
          {node.them}
        </p>
        <p className="small muted">{node.gloss}</p>
        {node.end ? (
          <button className="btn" onClick={() => restart()}>
            ↺ Again
          </button>
        ) : (
          <>
            {canRecognise() && (
              <button className="btn" onClick={() => void answer()} disabled={busy}>
                {busy ? "Listening…" : "🎙️ Answer out loud"}
              </button>
            )}
            {miss && <p className="note">Didn't catch that — try one of these, or tap it.</p>}
            <p className="small">Ideas (tap one if the phone can't listen):</p>
            {node.choices.map((c) => (
              <button key={c.model} className="btn ghost small" onClick={() => go(c.next, c.model)} lang="pt-PT">
                {c.model} <span className="muted" lang="en">· {c.gloss}</span>
              </button>
            ))}
          </>
        )}
      </div>
    </>
  );
}
