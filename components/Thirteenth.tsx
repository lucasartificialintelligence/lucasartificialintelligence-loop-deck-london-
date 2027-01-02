"use client";
/**
 * The thirteenth set (2 Jan 2027), learner side. Everything stays on this device. Loop Deck keeps no recordings of
 * your voice.
 */
import "@/styles/feat-ninth.css";
import { useEffect, useRef, useState } from "react";
import { speak } from "@/lib/audio";
import { SayCheck } from "@/components/MakePlay";
import { markLab } from "@/lib/lab-progress";
import { readSayLog } from "@/lib/practice-log";
import { ListenQuiz, Lines } from "@/components/Tenth";
import { SUBJECTS } from "@/content/subjects";
import { CONTINUE, ECHO, EXPLAIN, GRADED, MAP_PLACES, MATHS_ALOUD, METHOD, PHONE_IN, PT_LISTEN, SCENARIO, STRESS } from "@/content/thirteenth";
import { moveUp, placeProgress, topicIcs } from "@/lib/thirteenth";
import { hearIn, pilotVoice, speakIn } from "@/lib/pilot-voice";
import { speakPt } from "@/lib/pt-voice";
import { canRecognise } from "@/lib/listen";
import { honestCap } from "@/lib/score";

type C = "en" | "es";
const ui = (c: C): C => (c === "es" ? "en" : "es");
const t2 = (c: C, en: string, es: string) => (c === "es" ? en : es);
function useSay(course: C) {
  const ctl = useRef<AbortController | null>(null);
  useEffect(() => () => ctl.current?.abort(), []);
  return (t: string, rate = 0.92, voice: "a" | "b" = "a") => {
    ctl.current?.abort();
    ctl.current = new AbortController();
    return speak(t, { lang: course, voice, sex: voice === "a" ? "f" : "m", flavour: course === "es" ? "spain" : "neutral", rate, signal: ctl.current.signal }).catch(() => {});
  };
}
const Check = ({ course, target }: { course: C; target: string }) => <SayCheck key={target} target={target} lang={course} ui={ui(course)} onScore={(n) => n >= 70 && markLab()} />;
const pick = <X,>(xs: X[]) => xs[Math.floor(Math.random() * xs.length)]!;

/* #1 Scenario cards */
export function ScenarioCards({ course }: { course: C }) {
  const S = SCENARIO[course];
  const [card, setCard] = useState<{ place: string; problem: (typeof S.problems)[number]; person: string } | null>(null);
  const deal = () => setCard({ place: pick(S.places), problem: pick(S.problems), person: pick(S.people) });
  useEffect(deal, [course]);
  if (!card) return null;
  return (
    <>
      <section className="card scenario-card">
        <p>📍 {card.place}</p>
        <p>⚠️ {card.problem.p}</p>
        <p>🧑 {t2(course, "You're talking to", "Hablas con")} {card.person}</p>
      </section>
      <p>{t2(course, "Talk it through out loud. If you're stuck, try these:", "Resuélvelo en voz alta. Si te atascas, prueba con esto:")}</p>
      <Lines course={course} lines={card.problem.lines} />
      <button className="btn" onClick={deal}>
        🎲 {t2(course, "New card", "Otra tarjeta")}
      </button>
    </>
  );
}

/* #8 Story continuation */
export function StoryContinue({ course }: { course: C }) {
  const [k, setK] = useState(0);
  const [show, setShow] = useState(false);
  const say = useSay(course);
  const s = CONTINUE[course][k]!;
  return (
    <div className="card big-line">
      <p className="say-big">{s.start}</p>
      <button className="btn ghost small" onClick={() => void say(s.start, 0.9, "b")}>
        🔊 {t2(course, "Hear the start", "Oye el principio")}
      </button>
      <p>{t2(course, "Say what happens next, out loud. Then compare with one idea:", "Di en voz alta qué pasa después. Luego compara con una idea:")}</p>
      <button className="btn ghost small" onClick={() => setShow(true)}>
        {t2(course, "Show one idea", "Ver una idea")}
      </button>
      {show && (
        <>
          <p className="say-big">{s.model}</p>
          <p className="small muted">{s.means}</p>
          <Check course={course} target={s.model} />
        </>
      )}
      <button className="btn" onClick={() => (setK((k + 1) % CONTINUE[course].length), setShow(false))}>
        {t2(course, "Another story", "Otra historia")} →
      </button>
    </div>
  );
}

/* #9 Graded listening ladder */
export function GradedLadder({ course }: { course: C }) {
  const [k, setK] = useState(0);
  const g = GRADED[course];
  return (
    <>
      <div className="chips">
        {g.map((x, i) => (
          <button key={x.level} className={`rp-chip small ${i === k ? "on" : ""}`} aria-pressed={i === k} onClick={() => setK(i)}>
            {x.level}
          </button>
        ))}
      </div>
      <p className="small">{t2(course, "The same story at three levels. Start where it's comfortable, then climb.", "La misma historia en tres niveles. Empieza donde estés cómodo y sube.")}</p>
      <ListenQuiz key={k} course={course} items={[g[k]!.item]} />
    </>
  );
}

/* #10 Radio phone-in */
export function PhoneIn({ course }: { course: C }) {
  return (
    <>
      {PHONE_IN[course].map((p) => (
        <section key={p.item.id}>
          <ListenQuiz course={course} items={[p.item]} />
          <p>{t2(course, "You're the presenter. Answer the caller:", "Eres el presentador. Contesta al oyente:")}</p>
          <Lines course={course} lines={[p.reply]} />
        </section>
      ))}
    </>
  );
}

/* #11 Echo dictation */
export function EchoDictation({ course }: { course: C }) {
  const [k, setK] = useState(0);
  const [show, setShow] = useState(false);
  const say = useSay(course);
  const line = ECHO[course][k]!;
  return (
    <div className="card big-line">
      <p>{t2(course, "Hear it, then say it back exactly. The words appear once you've tried.", "Óyela y repítela exactamente. Las palabras salen cuando lo hayas intentado.")}</p>
      <button className="btn" onClick={() => void say(line)}>
        ▶️ {t2(course, "Hear it", "Escúchala")}
      </button>
      <button className="btn ghost small" onClick={() => void say(line, 0.7)}>
        🐢 {t2(course, "Slower", "Más despacio")}
      </button>
      <SayCheck key={line} target={line} lang={course} ui={ui(course)} onScore={(n) => (setShow(true), n >= 70 && markLab())} />
      {show && <p className="say-big">{line}</p>}
      <button className="btn" onClick={() => (setK((k + 1) % ECHO[course].length), setShow(false))}>
        {t2(course, "Next", "Siguiente")} →
      </button>
    </div>
  );
}

/* #12 Stress that changes meaning */
export function StressMeaning({ course }: { course: C }) {
  return (
    <>
      <p className="note">{t2(course, "The phone can't judge stress, so this one's for your own ear: lean hard on the highlighted word.", "El móvil no puede juzgar el énfasis, así que esto es para tu oído: carga la voz en la palabra resaltada.")}</p>
      {STRESS[course].map((s, i) => {
        const words = s.line.split(" ");
        const at = words.findIndex((w) => w.replace(/[¿?.,!]/g, "").toLowerCase() === s.stress.toLowerCase());
        return (
          <div key={i} className="card big-line">
            <p className="say-big" aria-label={`${s.line} (${t2(course, "stress on", "énfasis en")} ${s.stress})`}>
              {words.map((w, k) => (
                <span key={k}>
                  {k ? " " : ""}
                  {k === at ? <strong className="stress">{w.toUpperCase()}</strong> : w}
                </span>
              ))}
            </p>
            <p className="small muted">→ {s.means}</p>
            <Check course={course} target={s.line} />
          </div>
        );
      })}
    </>
  );
}

/* #13 Reading maths aloud */
export function MathsAloud({ course }: { course: C }) {
  return (
    <>
      {MATHS_ALOUD.map(([w, en, es]) => (
        <div key={w} className="card big-line">
          <p className="say-big" style={{ fontFamily: "ui-monospace, monospace" }}>
            {w}
          </p>
          <Check course={course} target={course === "es" ? es : en} />
          <details>
            <summary>{t2(course, "How to say it", "Cómo se dice")}</summary>
            <p>{course === "es" ? es : en}</p>
          </details>
        </div>
      ))}
    </>
  );
}

/* #14 Science method, spoken */
export function ScienceMethod({ course }: { course: C }) {
  const lines = METHOD.map(([en, es]) => (course === "es" ? [es, en] : [en, es]) as [string, string]);
  return (
    <>
      <p className="small">{t2(course, "Fill the gaps with your own experiment as you say each one.", "Rellena los huecos con tu propio experimento al decir cada frase.")}</p>
      {lines.map(([say, means], i) => (
        <div key={i} className="card big-line">
          <p className="small muted">{i + 1} / {lines.length}</p>
          <p className="say-big">{say}</p>
          <p className="small muted">{means}</p>
          <Check course={course} target={say.replace(/…|\/.*?(?=\s|$)/g, "").replace(/\s+/g, " ").trim()} />
        </div>
      ))}
    </>
  );
}

/* #15 Newcomer timetable card: pick a subject per lesson, print in both languages */
const DAYS: [string, string][] = [["Monday", "Lunes"], ["Tuesday", "Martes"], ["Wednesday", "Miércoles"], ["Thursday", "Jueves"], ["Friday", "Viernes"]];
export function Timetable() {
  const key = "loopdeck.timetable";
  const [t, setT] = useState<string[][]>(DAYS.map(() => Array(5).fill("")));
  useEffect(() => {
    try {
      const v = JSON.parse(localStorage.getItem(key) || "null") as string[][] | null;
      if (Array.isArray(v) && v.length === 5) setT(v);
    } catch {
      /* fresh */
    }
  }, []);
  const set = (d: number, p: number, v: string) => {
    const n = t.map((row, i) => (i === d ? row.map((x, j) => (j === p ? v : x)) : row));
    setT(n);
    try {
      localStorage.setItem(key, JSON.stringify(n));
    } catch {
      /* not kept */
    }
  };
  const name = (id: string) => SUBJECTS.find((s) => s.id === id);
  return (
    <>
      <p className="no-print">
        <button className="btn" onClick={() => window.print()}>
          🖨️ Imprimir · Print
        </button>
      </p>
      <div className="table-wrap">
        <table className="log timetable">
          <thead>
            <tr>
              <th scope="col">#</th>
              {DAYS.map(([en, es]) => (
                <th key={en} scope="col">
                  {es}
                  <br />
                  <span lang="en">{en}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[0, 1, 2, 3, 4].map((p) => (
              <tr key={p}>
                <th scope="row">{p + 1}</th>
                {DAYS.map(([en], d) => {
                  const s = name(t[d]![p]!);
                  return (
                    <td key={en}>
                      <select className="no-print" value={t[d]![p]} onChange={(e) => set(d, p, e.target.value)} aria-label={`${en}, lesson ${p + 1}`}>
                        <option value="">—</option>
                        {SUBJECTS.map((x) => (
                          <option key={x.id} value={x.id}>
                            {x.icon} {x.title[0]}
                          </option>
                        ))}
                      </select>
                      {s && (
                        <span className="tt-cell">
                          {s.icon} {s.title[0]}
                          <br />
                          <span lang="en">{s.title[1]}</span>
                        </span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="small muted">Se guarda solo en este móvil. Sin nombres. · Kept on this phone only. No names.</p>
    </>
  );
}

/* #16 Explain it to a friend in 30 seconds */
export function ExplainIt({ course }: { course: C }) {
  const [k, setK] = useState(0);
  const [left, setLeft] = useState(0);
  const [show, setShow] = useState(false);
  const e = EXPLAIN[k]!;
  const i = course === "es" ? 1 : 0;
  useEffect(() => {
    if (left <= 0) return;
    const h = setTimeout(() => setLeft(left - 1), 1000);
    return () => clearTimeout(h);
  }, [left]);
  return (
    <div className="card big-line">
      <p className="say-big">{t2(course, `Explain ${e.idea[1]} to a friend.`, `Explica ${e.idea[0]} a un amigo.`)}</p>
      <p>
        {t2(course, "Use:", "Usa:")} {e.prompts.map((p) => p[i]).join(" · ")}
      </p>
      <button className="btn" onClick={() => (setLeft(30), setShow(false))} disabled={left > 0}>
        {left > 0 ? `⏱️ ${left}s` : t2(course, "⏱️ Start 30 seconds", "⏱️ Empezar 30 segundos")}
      </button>
      <button className="btn ghost small" onClick={() => setShow(true)}>
        {t2(course, "Show a model explanation", "Ver una explicación modelo")}
      </button>
      {show && (
        <>
          <p className="say-big">{e.model[i]}</p>
          <Check course={course} target={e.model[i]} />
        </>
      )}
      <button className="btn" onClick={() => (setK((k + 1) % EXPLAIN.length), setShow(false), setLeft(0))}>
        {t2(course, "Another idea", "Otra idea")} →
      </button>
    </div>
  );
}

/* #17 End-of-topic page for families, printed from the learner's phone */
export function FamilyTopic({ course }: { course: C }) {
  const [s, setS] = useState(0);
  const [t, setT] = useState(0);
  const [said, setSaid] = useState<Set<string>>(new Set());
  useEffect(() => setSaid(new Set(readSayLog().filter((e) => e.s >= 70).map((e) => e.t))), []);
  const sub = SUBJECTS[s]!;
  const topics = [...sub.ks3, ...sub.ks4];
  const tp = topics[t] ?? topics[0]!;
  return (
    <>
      <div className="row no-print">
        <select value={s} onChange={(e) => (setS(Number(e.target.value)), setT(0))} aria-label="Subject">
          {SUBJECTS.map((x, i) => (
            <option key={x.id} value={i}>
              {x.title[0]} · {x.title[1]}
            </option>
          ))}
        </select>
        <select value={t} onChange={(e) => setT(Number(e.target.value))} aria-label="Topic">
          {topics.map((x, i) => (
            <option key={x.id} value={i}>
              {x.title[0]} · {x.title[1]}
            </option>
          ))}
        </select>
        <button className="btn" onClick={() => window.print()}>
          🖨️
        </button>
      </div>
      <section className="card term-card">
        <h2 lang="es">Esta semana en {sub.title[0].toLowerCase()}: {tp.title[0]}</h2>
        <h3 lang="en">This week in {sub.title[1]}: {tp.title[1]}</h3>
        <table className="log">
          <tbody>
            {tp.words.map(([es, en]) => (
              <tr key={en}>
                <td lang="es">{es}</td>
                <td lang="en">{en}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p lang="es">Frases para decir en voz alta en casa · Sentences to say out loud at home:</p>
        <ul>
          {tp.lines.map(([es, en]) => (
            <li key={en}>
              {(course === "es" ? said.has(es) : said.has(en)) ? "✅ " : ""}
              {es} · <span lang="en">{en}</span>
            </li>
          ))}
        </ul>
        <p className="small">✅ = dicha bien en este móvil · said well on this phone. Sin nombre · no name.</p>
      </section>
    </>
  );
}

/* #18 Phrase map */
export function PhraseMap({ course }: { course: C }) {
  const [log, setLog] = useState<{ t: string; s: number }[]>([]);
  useEffect(() => setLog(readSayLog().filter((e) => e.c === course)), [course]);
  const places = MAP_PLACES[course];
  return (
    <>
      <div className="scene" role="img" aria-label={t2(course, "A city map with a café, a station, a shop, a doctor's and an office", "Un mapa con una cafetería, una estación, una tienda, un médico y una oficina")}>
        {places.map((p) => {
          const pr = placeProgress(log, p.lines);
          return (
            <span key={p.id} className={`scene-item map-place ${pr.locked === pr.of ? "full" : pr.locked ? "some" : ""}`} style={{ left: `${p.x}%`, top: `${p.y}%` }}>
              {p.pic}
            </span>
          );
        })}
      </div>
      <ul className="plain">
        {places.map((p) => {
          const pr = placeProgress(log, p.lines);
          return (
            <li key={p.id}>
              {p.pic} <a href={p.href}>{p.name}</a>: {pr.locked}/{pr.of} {t2(course, "locked in", "fijadas")}
            </li>
          );
        })}
      </ul>
      <p className="small muted">{t2(course, "A line locks in here once you've said it well (70+) twice, in any drill.", "Una frase queda fijada aquí cuando la has dicho bien (70+) dos veces, en cualquier ejercicio.")}</p>
    </>
  );
}

/* #19 Move up? */
export function MoveUp({ course }: { course: C }) {
  const [r, setR] = useState<ReturnType<typeof moveUp> | null>(null);
  useEffect(() => {
    let total = 0;
    try {
      total = Number(localStorage.getItem(`loopdeck.sayCount.${course}`)) || 0;
    } catch {
      /* 0 */
    }
    setR(moveUp(readSayLog().filter((e) => e.c === course), total));
  }, [course]);
  if (!r) return null;
  return (
    <section className="card big-line">
      {r.need > 0 ? (
        <p>{t2(course, `Say ${r.need} more lines and this page will suggest whether to try the next level.`, `Di ${r.need} frases más y esta página te dirá si probar el nivel siguiente.`)}</p>
      ) : r.ready ? (
        <p className="say-big">{t2(course, `Your last 100 lines average ${r.avg}%. You could try the next level.`, `Tus últimas 100 frases dan una media del ${r.avg}%. Podrías probar el nivel siguiente.`)}</p>
      ) : (
        <p>{t2(course, `Your last 100 lines average ${r.avg}%. Stay at this level a little longer: 80% is a comfortable point to move up.`, `Tus últimas 100 frases dan una media del ${r.avg}%. Quédate un poco más en este nivel: el 80% es un buen punto para subir.`)}</p>
      )}
      <p className="small muted">{t2(course, "The phone's estimate, not a test. Your level is always your own choice.", "Estimación del móvil, no un examen. Tu nivel lo eliges siempre tú.")}</p>
      <a className="btn ghost" href={`/start${course === "es" ? "?c=es" : ""}`}>
        {t2(course, "Change my level", "Cambiar mi nivel")}
      </a>
    </section>
  );
}

/* #20 Topic reminders: one weekly calendar event per topic */
const TOPICS: { href: string; en: string; es: string }[] = [
  { href: "/conversations", en: "A conversation", es: "Una conversación" },
  { href: "/review", en: "Your review", es: "Tu repaso" },
  { href: "/subjects", en: "School subjects", es: "Asignaturas" },
  { href: "/announcements", en: "Listening", es: "Escuchar" },
  { href: "/my-mix", en: "Your mix", es: "Tu mezcla" },
];
const WD: [string, string][] = [["Mon", "lun"], ["Tue", "mar"], ["Wed", "mié"], ["Thu", "jue"], ["Fri", "vie"], ["Sat", "sáb"], ["Sun", "dom"]];
export function TopicReminders({ course }: { course: C }) {
  const [plan, setPlan] = useState<Record<string, number>>({});
  const [hour, setHour] = useState(8);
  const make = () => {
    const base = location.origin;
    const q = course === "es" ? "?c=es" : "";
    const items = TOPICS.filter((x) => plan[x.href] !== undefined).map((x) => ({ title: `Loop Deck: ${t2(course, x.en, x.es)}`, day: plan[x.href]!, hour, url: `${base}${x.href}${q}` }));
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([topicIcs(items, new Date())], { type: "text/calendar" }));
    a.download = "loop-deck-topics.ics";
    a.click();
    URL.revokeObjectURL(a.href);
  };
  return (
    <>
      <p>{t2(course, "Pick a day for each thing you want to practise. You get one calendar file with a weekly reminder for each: no account, nothing sent.", "Elige un día para cada cosa que quieras practicar. Recibes un archivo de calendario con un recordatorio semanal para cada una: sin cuenta, sin enviar nada.")}</p>
      {TOPICS.map((x) => (
        <p key={x.href} className="row">
          <span style={{ minWidth: "10em" }}>{t2(course, x.en, x.es)}</span>
          {WD.map(([en, es], d) => (
            <button key={en} className={`rp-chip small ${plan[x.href] === d ? "on" : ""}`} aria-pressed={plan[x.href] === d} onClick={() => setPlan({ ...plan, [x.href]: plan[x.href] === d ? (undefined as unknown as number) : d })}>
              {t2(course, en, es)}
            </button>
          ))}
        </p>
      ))}
      <p className="row">
        <label>
          {t2(course, "Time", "Hora")}{" "}
          <select value={hour} onChange={(e) => setHour(Number(e.target.value))}>
            {[7, 8, 9, 12, 13, 17, 18, 19, 20, 21].map((h) => (
              <option key={h} value={h}>
                {h}:00
              </option>
            ))}
          </select>
        </label>
        <button className="btn" onClick={make} disabled={!Object.values(plan).some((v) => v !== undefined)}>
          📅 {t2(course, "Add to my calendar", "Añadir a mi calendario")}
        </button>
      </p>
    </>
  );
}

/* #29 Italian pilot (and any pilot language): own voice and ears */
export function PilotCourse({ lang, units }: { lang: string; units: { id: string; title: string; lines: { pt: string; en: string; sounds: string }[] }[] }) {
  const [u, setU] = useState(0);
  const [i, setI] = useState(0);
  const [has, setHas] = useState<boolean | null>(null);
  const [res, setRes] = useState<{ n: number; heard: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const ctl = useRef<AbortController | null>(null);
  useEffect(() => {
    const f = () => setHas(!!pilotVoice(lang));
    f();
    if (typeof speechSynthesis !== "undefined") speechSynthesis.addEventListener?.("voiceschanged", f);
    return () => {
      ctl.current?.abort();
      if (typeof speechSynthesis !== "undefined") speechSynthesis.removeEventListener?.("voiceschanged", f);
    };
  }, [lang]);
  const fresh = () => {
    ctl.current?.abort();
    ctl.current = new AbortController();
    return ctl.current.signal;
  };
  const unit = units[u]!;
  const line = unit.lines[i]!;
  const go = (a: number, b: number) => (setU(a), setI(b), setRes(null));
  const check = async () => {
    setBusy(true);
    try {
      const r = await hearIn(lang, line.pt, fresh());
      setRes({ n: honestCap(r.share * 100, r.share >= 0.7), heard: r.heard });
    } catch {
      setRes({ n: 0, heard: "" });
    }
    setBusy(false);
  };
  return (
    <>
      {has === false && <p className="note">This phone has no voice for this language, so you'll see the lines and the sounds-like guide but won't hear them. Adding one in your phone's settings fixes that.</p>}
      <div className="chips">
        {units.map((x, k) => (
          <button key={x.id} className={`rp-chip small ${k === u ? "on" : ""}`} aria-pressed={k === u} onClick={() => go(k, 0)}>
            {x.title}
          </button>
        ))}
      </div>
      <div className="card big-line" lang={lang}>
        <p className="small muted" lang="en">
          {i + 1} / {unit.lines.length} · {line.en}
        </p>
        <p className="say-big">{line.pt}</p>
        <p lang="en">
          Sounds like: <strong>{line.sounds}</strong>
        </p>
        <div className="row" lang="en">
          <button className="btn ghost" onClick={() => void speakIn(lang, line.pt, fresh())} disabled={!has}>
            🔊 Hear it
          </button>
          {typeof window !== "undefined" && canRecognise() ? (
            <button className="btn" onClick={() => void check()} disabled={busy}>
              {busy ? "Listening…" : "🎙️ Say it"}
            </button>
          ) : (
            <span className="small muted">This browser can't listen: say it out loud without a score.</span>
          )}
        </div>
        {res && <p lang="en">{res.heard ? <>Pronunciation, the phone's estimate: <strong>{res.n}%</strong> · heard «<span lang={lang}>{res.heard}</span>»</> : "Nothing heard. Try a bit closer to the phone."}</p>}
      </div>
      <div className="row" lang="en">
        <button className="btn ghost" disabled={i === 0} onClick={() => go(u, i - 1)}>
          ← Back
        </button>
        <button className="btn" disabled={i >= unit.lines.length - 1} onClick={() => go(u, i + 1)}>
          Next →
        </button>
      </div>
    </>
  );
}

/* #30 Portuguese listening quizzes (pilot voice) */
export function PtListen() {
  const [picked, setPicked] = useState<Record<string, number>>({});
  const ctl = useRef<AbortController | null>(null);
  useEffect(() => () => ctl.current?.abort(), []);
  return (
    <>
      {PT_LISTEN.map((x) => {
        const p = picked[x.id];
        return (
          <section key={x.id} className="card">
            <button
              className="btn"
              onClick={() => {
                ctl.current?.abort();
                ctl.current = new AbortController();
                void speakPt(x.text, ctl.current.signal, 0.95);
              }}
            >
              ▶️ Listen
            </button>
            <p>
              <strong>{x.q}</strong>
            </p>
            <div className="row" role="group" aria-label={x.q}>
              {x.options.map((o, i) => (
                <button key={o} className={`btn small ${p === i ? "" : "ghost"}`} aria-pressed={p === i} onClick={() => setPicked({ ...picked, [x.id]: i })}>
                  {o}
                </button>
              ))}
            </div>
            {p !== undefined && (
              <p className="note">
                {p === x.answer ? "✅" : "Not quite — listen again."} {p === x.answer && <span className="muted" lang="pt-PT">{x.text}</span>}
              </p>
            )}
          </section>
        );
      })}
    </>
  );
}
