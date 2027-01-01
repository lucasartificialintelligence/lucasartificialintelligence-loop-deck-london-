"use client";
/**
 * The sixth set (31 Dec), learner side: grammar reference (#5), verb trainer (#4), dictation from any lines (#6),
 * accent keyboard trainer (#7), writing checks on the device (#8), graded stories (#9), daily listening (#10),
 * the Latin American track (#11), weak spots (#2), the weekly plan (#3), reminders (#26), phrase of the day (#27)
 * and the progress letter (#28). Everything stays on this device; no AI, nothing sent.
 */
import { useEffect, useMemo, useRef, useState } from "react";
import { speak } from "@/lib/audio";
import { markDictation } from "@/lib/dictation";
import { readKinds, readSayLog } from "@/lib/practice-log";
import { sessionsOf, type Session } from "@/lib/talk-time";
import { dueCards, readCards } from "@/lib/review";
import { rowsFor } from "@/components/MonthReport";
import { buildReport, monthName, monthOf } from "@/lib/month-report";
import { checkWriting, conjugate, DAILY, dailyEpisode, EN_VERBS, ES_TENSES, ES_VERBS, GRADED, GRAMMAR, LATAM_TRACK, PERSONS, TENSE_NAMES, WRITE_TASKS, type EsTense } from "@/content/more-6";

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
function useVoice(course: C) {
  const ctl = useRef<AbortController | null>(null);
  useEffect(() => () => ctl.current?.abort(), []);
  return (t: string, sex: "f" | "m" = "f", rate = 0.92) => {
    ctl.current?.abort();
    const c = new AbortController();
    ctl.current = c;
    return speak(t, { lang: course, voice: sex === "f" ? "a" : "b", sex, flavour: "spain", rate, signal: c.signal }).catch(() => {});
  };
}
const Hear = ({ t, course, sex }: { t: string; course: C; sex?: "f" | "m" }) => {
  const say = useVoice(course);
  return (
    <button className="linklike small" aria-label={`${course === "es" ? "Hear" : "Oír"}: ${t}`} onClick={() => void say(t, sex)}>
      🔊
    </button>
  );
};

/* ---------- #5 Grammar reference ---------- */
export function GrammarRef({ course }: { course: C }) {
  const en = course === "es";
  const [q, setQ] = useState("");
  const list = GRAMMAR[course].filter((r) => !q || (r.title + r.rule + r.examples.flat().join(" ")).toLowerCase().includes(q.toLowerCase()));
  const qs = en ? "?c=es&" : "?";
  return (
    <>
      <label className="row">
        🔎 <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={en ? "Search: past, gustar, ser…" : "Busca: past, much, at…"} aria-label={en ? "Search the grammar" : "Buscar en la gramática"} />
      </label>
      {list.map((r) => (
        <details key={r.id} className="card" id={r.id}>
          <summary>
            <b>{r.title}</b>
          </summary>
          <p>{r.rule}</p>
          <ul className="pack-list">
            {r.examples.map(([t, g]) => (
              <li key={t}>
                <b lang={course}>{t}</b> <Hear t={t} course={course} /> <span className="muted small">· {g}</span>
              </li>
            ))}
          </ul>
          <p className="small">
            <a href={`/find${qs}q=${encodeURIComponent(r.find)}`}>{en ? "Lines in the course that use it →" : "Frases del curso que lo usan →"}</a>
          </p>
        </details>
      ))}
    </>
  );
}

/* ---------- #4 Verb trainer ---------- */
export function VerbTrainer({ course }: { course: C }) {
  return course === "es" ? <EsVerbs /> : <EnVerbs />;
}
function EsVerbs() {
  const [v, setV] = useState(0);
  const [t, setT] = useState<EsTense>("present");
  const [quiz, setQuiz] = useState<{ v: number; t: EsTense; p: number } | null>(null);
  const [typed, setTyped] = useState("");
  const [shown, setShown] = useState(false);
  const [score, setScore] = useState({ right: 0, of: 0 });
  const verb = ES_VERBS[v]!;
  const forms = conjugate(verb, t);
  const next = () => {
    setQuiz({ v: Math.floor(Math.random() * ES_VERBS.length), t: ES_TENSES[Math.floor(Math.random() * ES_TENSES.length)]!, p: Math.floor(Math.random() * 6) });
    setTyped("");
    setShown(false);
  };
  const answer = quiz ? conjugate(ES_VERBS[quiz.v]!, quiz.t)[quiz.p]! : "";
  const plain = (s: string) => s.trim().toLowerCase();
  return (
    <>
      <div className="row">
        <label>
          Verb{" "}
          <select value={v} onChange={(e) => setV(Number(e.target.value))}>
            {ES_VERBS.map((x, k) => (
              <option key={x.inf} value={k}>
                {x.inf} ({x.means})
              </option>
            ))}
          </select>
        </label>
        <label>
          Form{" "}
          <select value={t} onChange={(e) => setT(e.target.value as EsTense)}>
            {ES_TENSES.map((x) => (
              <option key={x} value={x}>
                {TENSE_NAMES[x]}
              </option>
            ))}
          </select>
        </label>
      </div>
      <table className="log">
        <tbody lang="es">
          {forms.map((f, k) => (
            <tr key={k}>
              <th>{PERSONS[k]}</th>
              <td>
                <b>{t === "subjunctive" ? `que ${f}` : f}</b> <Hear t={f} course="es" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <section className="card">
        <h2>Quick quiz</h2>
        {!quiz ? (
          <button className="btn" onClick={next}>
            Start
          </button>
        ) : (
          <>
            <p>
              <b lang="es">{ES_VERBS[quiz.v]!.inf}</b> · {TENSE_NAMES[quiz.t]} · <b lang="es">{PERSONS[quiz.p]}</b>
            </p>
            <label>
              Your answer{" "}
              <input
                lang="es"
                value={typed}
                onChange={(e) => setTyped(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !shown) {
                    setShown(true);
                    setScore((s) => ({ right: s.right + (plain(typed) === plain(answer) ? 1 : 0), of: s.of + 1 }));
                  }
                }}
              />
            </label>{" "}
            {shown ? (
              <p aria-live="polite">
                {plain(typed) === plain(answer) ? "✅" : "❌"} <b lang="es">{answer}</b>{" "}
                <button className="btn small" onClick={next}>
                  Next →
                </button>
              </p>
            ) : (
              <button className="btn small" onClick={() => (setShown(true), setScore((s) => ({ right: s.right + (plain(typed) === plain(answer) ? 1 : 0), of: s.of + 1 })))}>
                Check
              </button>
            )}
            <p className="small muted">
              {score.right}/{score.of}
            </p>
          </>
        )}
      </section>
    </>
  );
}
function EnVerbs() {
  const [i, setI] = useState(0);
  const [typed, setTyped] = useState("");
  const [shown, setShown] = useState(false);
  const order = useMemo(() => EN_VERBS.map((_, k) => k).sort(() => Math.random() - 0.5), []);
  const v = EN_VERBS[order[i % order.length]!]!;
  const ok = v[1].split(" / ").includes(typed.trim().toLowerCase());
  return (
    <>
      <section className="card">
        <h2>Prueba rápida: el pasado</h2>
        <p>
          <b lang="en">{v[0]}</b> ({v[3]}) → ?
        </p>
        <label>
          Tu respuesta <input lang="en" value={typed} onChange={(e) => setTyped(e.target.value)} onKeyDown={(e) => e.key === "Enter" && setShown(true)} />
        </label>{" "}
        {shown ? (
          <p aria-live="polite">
            {ok ? "✅" : "❌"} <b lang="en">{v[1]}</b> · <span lang="en">I have {v[2]}</span>{" "}
            <button className="btn small" onClick={() => (setI(i + 1), setTyped(""), setShown(false))}>
              Siguiente →
            </button>
          </p>
        ) : (
          <button className="btn small" onClick={() => setShown(true)}>
            Comprobar
          </button>
        )}
      </section>
      <div className="six-scroll" tabIndex={0} role="region" aria-label="Verbos irregulares">
        <table className="log">
          <thead>
            <tr>
              <th>Verbo</th>
              <th>Pasado</th>
              <th>Participio</th>
              <th>Significa</th>
            </tr>
          </thead>
          <tbody>
            {EN_VERBS.map(([b, p, pp, es]) => (
              <tr key={b}>
                <td lang="en">
                  <b>{b}</b> <Hear t={b} course="en" />
                </td>
                <td lang="en">{p}</td>
                <td lang="en">{pp}</td>
                <td>{es}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

/* ---------- #6 Dictation from any lines ---------- */
export function Dictation({ course, lines }: { course: C; lines: string[] }) {
  const en = course === "es";
  const say = useVoice(course);
  const [i, setI] = useState(0);
  const [typed, setTyped] = useState("");
  const [res, setRes] = useState<ReturnType<typeof markDictation> | null>(null);
  const line = lines[i % Math.max(1, lines.length)] ?? "";
  if (!line) return null;
  return (
    <div className="card">
      <p className="row">
        <button className="btn" onClick={() => void say(line)}>
          🔊 {en ? "Hear it" : "Oír"}
        </button>
        <button className="btn ghost" onClick={() => void say(line, "f", 0.7)}>
          🐢 {en ? "Slower" : "Más despacio"}
        </button>
      </p>
      <label>
        {en ? "Type what you heard" : "Escribe lo que has oído"}
        <input lang={course} value={typed} onChange={(e) => setTyped(e.target.value)} onKeyDown={(e) => e.key === "Enter" && setRes(markDictation(typed, line))} />
      </label>{" "}
      <button className="btn small" onClick={() => setRes(markDictation(typed, line))}>
        {en ? "Check" : "Comprobar"}
      </button>
      {res && (
        <div aria-live="polite">
          <p className="words" lang={course}>
            {res.marks.map((m, k) => (
              <span key={k} className={m.mark === "ok" ? "ok" : m.mark === "accent" ? "near" : "missed"}>
                {m.word}{" "}
              </span>
            ))}
          </p>
          <p className="small">{res.right ? (en ? "✅ Spot on." : "✅ Perfecto.") : en ? `Green is right, amber is an accent slip, red is missing or wrong.` : "Verde: bien; ámbar: falta una tilde; rojo: falta o está mal."}</p>
          <button className="btn small" onClick={() => (setI(i + 1), setTyped(""), setRes(null))}>
            {en ? "Next →" : "Siguiente →"}
          </button>
        </div>
      )}
    </div>
  );
}

/* ---------- #7 Accent keyboard trainer ---------- */
const ES_KEYS = ["á", "é", "í", "ó", "ú", "ñ", "ü", "¿", "¡"];
const ES_WORDS = ["mañana", "¿Qué tal?", "también", "¡Olé!", "pingüino", "España", "café", "¿Dónde está?", "árbol", "camión"];
const EN_WORDS = ["I'm", "it's", "don't", "London", "I've", "they're", "can't", "Thames", "Monday", "she's"];
export function AccentTrainer({ course }: { course: C }) {
  const en = course === "es";
  const words = en ? ES_WORDS : EN_WORDS;
  const [i, setI] = useState(0);
  const [typed, setTyped] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const target = words[i % words.length]!;
  const ok = typed.trim() === target;
  const add = (k: string) => {
    setTyped((t) => t + k);
    input.current?.focus();
  };
  return (
    <>
      <section className="card">
        <h2>{en ? "How to type them" : "Cómo escribirlos"}</h2>
        {en ? (
          <ul className="pack-list">
            <li>Phone: press and hold a letter (a, e, n, ?) and slide to the accented one.</li>
            <li>Mac: Option+e then the vowel for á; Option+n then n for ñ; Option+Shift+? for ¿; Option+1 for ¡.</li>
            <li>Windows: add the «Spanish» or «United States-International» keyboard in Settings; then ' then a gives á.</li>
            <li>Or tap the buttons below.</li>
          </ul>
        ) : (
          <ul className="pack-list">
            <li>El apóstrofo (') va donde faltan letras: I am → I&apos;m, do not → don&apos;t.</li>
            <li>«It&apos;s» es «it is»; «its» es «su» (de una cosa).</li>
            <li>En inglés van con mayúscula: I (yo), los días, los meses, los idiomas y los lugares.</li>
          </ul>
        )}
      </section>
      <section className="card">
        <p className="mk-huge" lang={course}>
          {target} <Hear t={target} course={course} />
        </p>
        <input ref={input} lang={course} value={typed} onChange={(e) => setTyped(e.target.value)} aria-label={en ? "Type it" : "Escríbelo"} />
        {en && (
          <div className="row">
            {ES_KEYS.map((k) => (
              <button key={k} className="rp-chip" onClick={() => add(k)} aria-label={`Type ${k}`}>
                {k}
              </button>
            ))}
          </div>
        )}
        <p aria-live="polite">
          {typed && (ok ? "✅" : "…")}{" "}
          {ok && (
            <button className="btn small" onClick={() => (setI(i + 1), setTyped(""))}>
              {en ? "Next →" : "Siguiente →"}
            </button>
          )}
        </p>
      </section>
    </>
  );
}

/* ---------- #8 Writing checks ---------- */
export function WritingCheck({ course }: { course: C }) {
  const en = course === "es";
  const [task, setTask] = useState(0);
  const [text, setText] = useState("");
  const tips = useMemo(() => checkWriting(course, text), [course, text]);
  return (
    <>
      <p className="card">
        ✍️ {WRITE_TASKS[course][task]}{" "}
        <button className="linklike small" onClick={() => setTask((task + 1) % WRITE_TASKS[course].length)}>
          {en ? "Another task" : "Otra tarea"}
        </button>
      </p>
      <textarea lang={course} rows={6} value={text} onChange={(e) => setText(e.target.value)} aria-label={en ? "Your text" : "Tu texto"} style={{ width: "100%" }} />
      {text.trim().length > 5 &&
        (tips.length ? (
          <ul className="pack-list" aria-live="polite">
            {tips.map((t) => (
              <li key={t.tip}>
                <b lang={course}>«{t.at}»</b>: {t.tip}
              </li>
            ))}
          </ul>
        ) : (
          <p aria-live="polite">{en ? "✅ None of the common slips we check for. That doesn't mean it's perfect: read it out loud too." : "✅ Ninguno de los fallos típicos que revisamos. No quiere decir que sea perfecto: léelo en voz alta también."}</p>
        ))}
      <p className="note">{en ? "Checked on this phone against a list of common learner slips. No AI, and your text isn't sent anywhere." : "Se revisa en este móvil con una lista de fallos típicos. Sin IA, y tu texto no se envía a ningún sitio."}</p>
    </>
  );
}

/* ---------- #9 Graded stories ---------- */
export function GradedStories({ course }: { course: C }) {
  const en = course === "es";
  const say = useVoice(course);
  return (
    <div className="mk-grid">
      {GRADED[course].map((s) => (
        <article key={s.id} className="card" id={s.id}>
          <p className="small muted">{s.level}</p>
          <h3>{s.title}</h3>
          <button className="linklike small" onClick={async () => { for (const [l] of s.lines) await say(l); }}>
            ▶️ {en ? "Read it to me" : "Léemela"}
          </button>
          {s.lines.map(([l, g]) => (
            <div key={l}>
              <span lang={course}>{l}</span> <Hear t={l} course={course} />
              <details>
                <summary className="small">{en ? "Meaning" : "Significado"}</summary>
                <span className="small">{g}</span>
              </details>
            </div>
          ))}
        </article>
      ))}
    </div>
  );
}

/* ---------- #10 Daily listening ---------- */
export function DailyListen({ course }: { course: C }) {
  const en = course === "es";
  const say = useVoice(course);
  const [day, setDay] = useState<number | null>(null);
  const [show, setShow] = useState(false);
  useEffect(() => setDay(Math.floor(Date.now() / 86_400_000)), []);
  if (day === null) return null;
  const ep = dailyEpisode(course, day);
  const who = [...new Set(ep.lines.map((l) => l[0]))];
  const play = async (rate: number) => {
    for (const [w, l] of ep.lines) await say(l, who.indexOf(w) === 0 ? "f" : "m", rate);
  };
  return (
    <section className="card">
      <p className="small muted">{DAILY[course].cast}</p>
      <h2>🎧 {ep.title}</h2>
      <p className="row">
        <button className="btn" onClick={() => void play(0.92)}>
          ▶️ {en ? "Play" : "Escuchar"}
        </button>
        <button className="btn ghost" onClick={() => void play(0.72)}>
          🐢 {en ? "Slower" : "Más despacio"}
        </button>
      </p>
      <p>
        <b>{ep.q}</b>{" "}
        <button className="linklike" onClick={() => setShow(true)}>
          {en ? "Answer" : "Respuesta"}
        </button>{" "}
        {show && <span>{ep.a}</span>}
      </p>
      <details>
        <summary>{en ? "Script" : "Guion"}</summary>
        <ul className="pack-list">
          {ep.lines.map(([w, l, g]) => (
            <li key={l}>
              <b>{w}:</b> <span lang={course}>{l}</span> <span className="muted small">· {g}</span>
            </li>
          ))}
        </ul>
      </details>
      <p className="small muted">{en ? "A new episode every day; the same two people. Invented names." : "Un episodio nuevo cada día, con las mismas dos personas. Nombres inventados."}</p>
    </section>
  );
}

/* ---------- #11 Latin American track ---------- */
export function LatamTrack() {
  const [done, setDone] = useState<Record<string, boolean>>({});
  useEffect(() => setDone(get("loopdeck.latamTrack", {})), []);
  const n = LATAM_TRACK.filter((u) => done[u.id]).length;
  return (
    <>
      <p>
        <b>
          {n}/{LATAM_TRACK.length}
        </b>{" "}
        units ticked.
      </p>
      <ol className="track">
        {LATAM_TRACK.map((u) => (
          <li key={u.id} className="card">
            <label>
              <input
                type="checkbox"
                checked={!!done[u.id]}
                onChange={(e) => {
                  const d = { ...done, [u.id]: e.target.checked };
                  setDone(d);
                  put("loopdeck.latamTrack", d);
                }}
              />{" "}
              <b>{u.title}</b>
            </label>
            <span className="muted small"> · {u.why}</span> <a href={u.href}>Open →</a>
          </li>
        ))}
      </ol>
    </>
  );
}

/* ---------- #2 Weak spots ---------- */
export const SOUNDS: Record<C, { name: string; re: RegExp }[]> = {
  es: [
    { name: "rr / strong r", re: /rr|\br/i },
    { name: "r between vowels (pero)", re: /[aeiou]r[aeiou]/i },
    { name: "j and g (jamón, gente)", re: /j|g[ei]/i },
    { name: "ñ", re: /ñ/i },
    { name: "ll and y", re: /ll|\by[aeiou]/i },
    { name: "z and c (Spain's 'th')", re: /z|c[ei]/i },
    { name: "two vowels together (bueno, ciudad)", re: /[aeiou][aeiouáéíóú]/i },
  ],
  en: [
    { name: "th (think, the)", re: /th/i },
    { name: "h (hello, house)", re: /\bh/i },
    { name: "w y v", re: /\bw|v/i },
    { name: "i corta (ship, sit)", re: /\b\w*i[^aeiouy\s]\w*\b/i },
    { name: "-ed del pasado", re: /\w+ed\b/i },
    { name: "s + consonante al empezar (Spain, street)", re: /\bs[ptkcmnl]/i },
    { name: "terminaciones flojas (water, London)", re: /er\b|on\b/i },
  ],
};
export function weakSpots(course: C, rows: { line: string; score: number }[]) {
  const byLine = new Map<string, number[]>();
  for (const r of rows) byLine.set(r.line, [...(byLine.get(r.line) ?? []), r.score]);
  const lines = [...byLine].map(([line, s]) => ({ line, avg: Math.round(s.reduce((a, b) => a + b, 0) / s.length), tries: s.length })).sort((a, b) => a.avg - b.avg);
  const sounds = SOUNDS[course]
    .map((x) => {
      const hit = lines.filter((l) => x.re.test(l.line));
      return { name: x.name, avg: hit.length ? Math.round(hit.reduce((a, b) => a + b.avg, 0) / hit.length) : null, n: hit.length };
    })
    .filter((x) => x.n >= 2)
    .sort((a, b) => (a.avg ?? 100) - (b.avg ?? 100));
  return { lines: lines.slice(0, 10), sounds };
}
/** 1 Jan (#27): the phone's average estimate week by week, oldest first, last 8 weeks with any practice. */
export function weeklyTimeline(rows: { score: number; at: string }[], now = Date.now()) {
  const wk = (t: number) => Math.floor((now - t) / (7 * 86_400_000));
  const by = new Map<number, number[]>();
  for (const r of rows) {
    const t = Date.parse(r.at);
    if (Number.isNaN(t) || t > now) continue;
    const w = wk(t);
    if (w < 8) by.set(w, [...(by.get(w) ?? []), r.score]);
  }
  return [...by].sort((a, b) => b[0] - a[0]).map(([w, s]) => ({ weeksAgo: w, avg: Math.round(s.reduce((a, b) => a + b, 0) / s.length), n: s.length }));
}
export function WeakSpots({ course }: { course: C }) {
  const en = course === "es";
  const [r, setR] = useState<ReturnType<typeof weakSpots> | null>(null);
  const [talk, setTalk] = useState<Session[]>([]);
  const [tl, setTl] = useState<ReturnType<typeof weeklyTimeline>>([]);
  const [kinds, setKinds] = useState<Record<string, number>>({});
  useEffect(() => {
    if (course === "en") setTalk(sessionsOf(get<{ at: string; timing?: { ms: number } }[]>("loopdeck.attempts", []).map((a) => ({ at: a.at, ms: a.timing?.ms ?? 0 }))).slice(-5));
    const rows = [...rowsFor(course).map((x) => ({ line: x.line, score: x.score, at: x.at })), ...readSayLog().filter((x) => x.c === course).map((x) => ({ line: x.t, score: x.s, at: x.at }))];
    setTl(weeklyTimeline(rows));
    setKinds(readKinds(course));
    setR(weakSpots(course, rows));
  }, [course]);
  if (!r) return null;
  if (!r.lines.length) return <p className="card">{en ? "Nothing yet: say a few lines in a lesson or a pack and your weak spots appear here." : "Aún nada: di unas frases en una lección y aquí aparecerán tus puntos débiles."}</p>;
  return (
    <>
      {Object.keys(kinds).length > 0 && (
        <section className="card">
          <h2>🔎 {en ? "What kind of misses" : "Qué tipo de fallos"}</h2>
          <ul className="pack-list">
            {Object.entries(kinds)
              .sort((a, b) => b[1] - a[1])
              .map(([k, n]) => (
                <li key={k}>
                  {(en ? { mic: "Nothing heard (mic or noise)", "hear-slow": "Most words missing", build: "Some words missing", sound: "A sound not clear", later: "Tired: rested for later" } : { mic: "No se oyó nada (micro o ruido)", "hear-slow": "Faltaban casi todas las palabras", build: "Faltaban algunas palabras", sound: "Un sonido no claro", later: "Cansancio: para luego" })[k as "mic"] ?? k}: <b>{n}</b>
                </li>
              ))}
          </ul>
        </section>
      )}
      {tl.length > 1 && (
        <section className="card">
          <h2>📈 {en ? "Week by week" : "Semana a semana"}</h2>
          <ul className="pack-list timeline">
            {tl.map((w) => (
              <li key={w.weeksAgo}>
                <span className="small">{w.weeksAgo === 0 ? (en ? "This week" : "Esta semana") : en ? `${w.weeksAgo} wk ago` : `Hace ${w.weeksAgo} sem.`}</span> <b>{w.avg}%</b> <span className="muted small">({w.n})</span>
                <div className="bar" aria-hidden="true">
                  <div style={{ width: `${w.avg}%` }} />
                </div>
              </li>
            ))}
          </ul>
          <p className="small muted">{en ? "The phone's average estimate each week. A guide, not a grade." : "La estimación media del móvil cada semana. Una guía, no una nota."}</p>
        </section>
      )}
      {talk.length > 0 && (
        <section className="card">
          <h2>🗣️ Cuánto hablas</h2>
          <ul className="pack-list">
            {talk.map((t) => (
              <li key={t.start}>
                {new Date(t.start).toLocaleDateString("es-ES", { weekday: "short", day: "numeric", month: "short" })}: {t.spokenSec} s hablando en unos {t.minutes} min ({t.share} %)
              </li>
            ))}
          </ul>
          <p className="small muted">Solo cuenta el tiempo con tu voz; escuchar el modelo y pensar también son práctica. Una estimación aproximada.</p>
        </section>
      )}
      <h2>{en ? "Sounds" : "Sonidos"}</h2>
      {r.sounds.length ? (
        <ul className="pack-list">
          {r.sounds.map((s) => (
            <li key={s.name}>
              <b>{s.name}</b>: {s.avg}% <span className="muted small">({s.n} {en ? "lines" : "frases"})</span>
              <div className="bar" aria-hidden="true">
                <div style={{ width: `${s.avg}%` }} />
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="small">{en ? "Say a few more lines for a picture of your sounds." : "Di unas frases más para ver tus sonidos."}</p>
      )}
      <h2>{en ? "Lines to work on" : "Frases que trabajar"}</h2>
      <ul className="pack-list">
        {r.lines.map((l) => (
          <li key={l.line}>
            <span lang={course}>{l.line}</span> <Hear t={l.line} course={course} /> · {l.avg}% <span className="muted small">({l.tries}×)</span>
          </li>
        ))}
      </ul>
      <p>
        <a className="btn" href={en ? "/review?c=es" : "/review"}>
          {en ? "Practise them in your review →" : "Practícalas en tu repaso →"}
        </a>
      </p>
      <p className="note">{en ? "From the phone's estimates, kept on this device. A guide, not a test." : "Con las estimaciones del móvil, guardadas en este dispositivo. Una guía, no un examen."}</p>
    </>
  );
}

/* ---------- #3 Weekly plan ---------- */
export type Goal = "travel" | "work" | "exam" | "chat";
export type PlanLesson = { href: string; label: { en: string; es: string } };
export function weekPlan(course: C, goal: Goal, minutes: number, due: number, missed: number, lessons: PlanLesson[]) {
  const en = course === "es";
  const q = en ? "?c=es" : "";
  const goalHref: Record<Goal, string> = { travel: `/trip${q}`, work: `/work/hospitality${q}`, exam: `/exams${q}`, chat: `/partners${q}` };
  const days = en ? ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] : ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];
  const light = missed >= 2;
  return days.map((d, k) => {
    const items: { label: string; href: string }[] = [];
    if (due > 0 || k % 2 === 0) items.push({ label: en ? `Review (${Math.max(due, 5)} lines)` : `Repaso (${Math.max(due, 5)} frases)`, href: `/review${q}` });
    if (!light || k % 2 === 1) {
      const l = lessons[k % Math.max(1, lessons.length)];
      if (l && minutes >= 10) items.push({ label: l.label[en ? "en" : "es"], href: l.href });
    }
    if (minutes >= 20 && k !== 6) items.push({ label: en ? "Your goal" : "Tu objetivo", href: goalHref[goal] });
    if (k === 6) items.push({ label: en ? "Daily listening" : "Escucha del día", href: `/daily${q}` });
    return { day: d, items };
  });
}
export function WeeklyPlan({ course, lessons }: { course: C; lessons: PlanLesson[] }) {
  const en = course === "es";
  const [goal, setGoal] = useState<Goal>("chat");
  const [minutes, setMinutes] = useState(10);
  const [ticks, setTicks] = useState<Record<string, boolean>>({});
  const [due, setDue] = useState(0);
  const now = new Date();
  const week = new Date(now.getFullYear(), now.getMonth(), now.getDate() - ((now.getDay() + 6) % 7)).toDateString();
  useEffect(() => {
    const s = get<{ goal?: Goal; minutes?: number }>(`loopdeck.plan.${course}`, {});
    if (s.goal) setGoal(s.goal);
    if (s.minutes) setMinutes(s.minutes);
    setTicks(get(`loopdeck.planTicks.${course}`, {}));
    setDue(dueCards(course).length);
  }, [course]);
  const today = (new Date().getDay() + 6) % 7;
  const missed = Array.from({ length: today }, (_, k) => k).filter((k) => !ticks[`${week}:${k}`]).length;
  const plan = weekPlan(course, goal, minutes, due, missed, lessons);
  const save = (g: Goal, m: number) => put(`loopdeck.plan.${course}`, { goal: g, minutes: m });
  const G: [Goal, string, string][] = [["chat", "Chatting", "Conversar"], ["travel", "Travel", "Viajar"], ["work", "Work", "Trabajo"], ["exam", "An exam", "Un examen"]];
  return (
    <>
      <div className="row">
        <label>
          {en ? "Goal" : "Objetivo"}{" "}
          <select value={goal} onChange={(e) => (setGoal(e.target.value as Goal), save(e.target.value as Goal, minutes))}>
            {G.map(([g, a, b]) => (
              <option key={g} value={g}>
                {en ? a : b}
              </option>
            ))}
          </select>
        </label>
        <label>
          {en ? "Minutes a day" : "Minutos al día"}{" "}
          <select value={minutes} onChange={(e) => (setMinutes(Number(e.target.value)), save(goal, Number(e.target.value)))}>
            {[5, 10, 20, 30].map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </label>
      </div>
      {missed >= 2 && <p className="card">{en ? "You've missed a couple of days: this week's plan is lighter, so it's easy to get back in." : "Te has saltado un par de días: el plan de esta semana es más ligero para volver fácil."}</p>}
      <ol className="track">
        {plan.map((d, k) => {
          const key = `${week}:${k}`;
          return (
            <li key={d.day} className={`card ${k === today ? "on" : ""}`}>
              <label>
                <input
                  type="checkbox"
                  checked={!!ticks[key]}
                  onChange={(e) => {
                    const t = { ...ticks, [key]: e.target.checked };
                    setTicks(t);
                    put(`loopdeck.planTicks.${course}`, t);
                  }}
                />{" "}
                <b>{d.day}</b>
              </label>{" "}
              {d.items.map((it) => (
                <a key={it.href + it.label} className="rp-chip small" href={it.href}>
                  {it.label}
                </a>
              ))}
            </li>
          );
        })}
      </ol>
    </>
  );
}

/* ---------- #26 Reminders, with no server: a calendar repeat ---------- */
export function reminderIcs(course: C, time: string, now = new Date()) {
  const [h, m] = time.split(":").map(Number);
  const d = new Date(now);
  d.setHours(h!, m!, 0, 0);
  const pad = (n: number) => String(n).padStart(2, "0");
  const local = `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(h!)}${pad(m!)}00`;
  const url = `https://lucasartificialintelligence-loop-de.vercel.app/today${course === "es" ? "?c=es" : ""}`;
  const title = course === "es" ? "Loop Deck: five minutes of Spanish" : "Loop Deck: cinco minutos de inglés";
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Loop Deck//Reminder//EN", "BEGIN:VEVENT", `UID:loopdeck-reminder-${course}@loopdeck`, `DTSTAMP:${now.toISOString().replace(/[-:]/g, "").slice(0, 15)}Z`, `DTSTART:${local}`, "DURATION:PT5M", "RRULE:FREQ=DAILY", `SUMMARY:${title}`, `DESCRIPTION:${url}`, `URL:${url}`, "BEGIN:VALARM", "ACTION:DISPLAY", `DESCRIPTION:${title}`, "TRIGGER:PT0M", "END:VALARM", "END:VEVENT", "END:VCALENDAR"].join("\r\n");
}
export function Reminders({ course }: { course: C }) {
  const en = course === "es";
  const [time, setTime] = useState("19:00");
  const download = () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([reminderIcs(course, time)], { type: "text/calendar" }));
    a.download = "loop-deck-reminder.ics";
    a.click();
  };
  return (
    <div className="card">
      <label>
        ⏰ {en ? "Remind me every day at" : "Recuérdamelo cada día a las"} <input type="time" value={time} onChange={(e) => setTime(e.target.value)} />
      </label>{" "}
      <button className="btn" onClick={download}>
        📅 {en ? "Add to my calendar" : "Añadir a mi calendario"}
      </button>
      <p className="note">{en ? "One gentle reminder a day, from your own calendar app: no account, no server, no streak. Delete the event to stop it." : "Un recordatorio suave al día, desde tu propio calendario: sin cuenta, sin servidor y sin rachas. Borra el evento para pararlo."}</p>
    </div>
  );
}

/* ---------- #27 Phrase of the day ---------- */
export function phraseOfDay(course: C, day = Math.floor(Date.now() / 86_400_000)) {
  const pool = [...GRAMMAR[course].flatMap((r) => r.examples), ...GRADED[course].flatMap((s) => s.lines.slice(0, 2)), ...DAILY[course].eps.flatMap((e) => e.lines.map((l): [string, string] => [l[1], l[2]]))];
  return pool[day % pool.length]!;
}
export function PhraseOfDay({ course }: { course: C }) {
  const en = course === "es";
  const [p, setP] = useState<[string, string] | null>(null);
  useEffect(() => setP(phraseOfDay(course)), [course]);
  if (!p) return null;
  return (
    <section className="card">
      <p className="mk-huge" lang={course}>
        {p[0]} <Hear t={p[0]} course={course} />
      </p>
      <p>{p[1]}</p>
      <p className="note">
        {en
          ? "A new phrase every day. To keep it a tap away: in your phone's browser menu choose «Add to Home Screen». (A true home-screen widget needs an app-store app, which we're not building yet.)"
          : "Una frase nueva cada día. Para tenerla a un toque: en el menú del navegador elige «Añadir a pantalla de inicio». (Un widget de verdad necesita una app de tienda, que de momento no hacemos)."}
      </p>
    </section>
  );
}

/* ---------- #28 Monthly progress letter, sent by the learner's own email ---------- */
export function progressLetter(course: C, month: string) {
  const en = course === "es";
  const r = buildReport(rowsFor(course), month, readCards().filter((c) => c.course === course).length);
  const lines = en
    ? [`My Loop Deck month: ${monthName(month, "en")}`, `Lines said out loud: ${r.said} (last month ${r.saidBefore}).`, `Days practised: ${r.days}.`, r.avg !== null ? `Average estimate: ${r.avg}%${r.avgBefore !== null ? ` (was ${r.avgBefore}%)` : ""}.` : "", r.improved.length ? `Most improved: ${r.improved.slice(0, 3).map((l) => l.line).join(" · ")}` : "", `Lines waiting in my review: ${r.due}.`]
    : [`Mi mes con Loop Deck: ${monthName(month, "es")}`, `Frases dichas en voz alta: ${r.said} (el mes pasado ${r.saidBefore}).`, `Días de práctica: ${r.days}.`, r.avg !== null ? `Estimación media: ${r.avg} %${r.avgBefore !== null ? ` (antes ${r.avgBefore} %)` : ""}.` : "", r.improved.length ? `Lo que más ha mejorado: ${r.improved.slice(0, 3).map((l) => l.line).join(" · ")}` : "", `Frases esperando en mi repaso: ${r.due}.`];
  return lines.filter(Boolean).join("\n");
}
export function ProgressLetter({ course }: { course: C }) {
  const en = course === "es";
  const [text, setText] = useState("");
  useEffect(() => setText(progressLetter(course, monthOf(new Date().toISOString()))), [course]);
  if (!text) return null;
  const subject = text.split("\n")[0]!;
  return (
    <div className="card no-print">
      <h3>📧 {en ? "Your monthly letter" : "Tu carta del mes"}</h3>
      <pre className="small" style={{ whiteSpace: "pre-wrap" }}>
        {text}
      </pre>
      <a className="btn" href={`mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`}>
        {en ? "Email it to myself" : "Enviármela por correo"}
      </a>
      <p className="note">{en ? "Opens your own email app with the letter written; you choose who gets it. Loop Deck sends nothing." : "Abre tu app de correo con la carta escrita; tú eliges a quién va. Loop Deck no envía nada."}</p>
    </div>
  );
}
