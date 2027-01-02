"use client";
/**
 * The ninth set (1 Jan 2027), learner side: cognates, build it longer, quick-fire, wishes / "if", signs, names and
 * places, a casual ladder, missions, a confidence check, a bedtime recap, the January reset, time to lock, the coach
 * and a tutor handover page. Everything stays on this device. Loop Deck keeps no recordings of your voice.
 */
import "@/styles/feat-ninth.css";
import { useEffect, useRef, useState } from "react";
import { speak } from "@/lib/audio";
import { SayCheck } from "@/components/MakePlay";
import { readCoach, readSayLog } from "@/lib/practice-log";
import { lockState, readAnswers } from "@/lib/report-extras";
import { BUILD_LONGER, COGNATES, CONF_TOPICS, MISSIONS, NAMES, QUICKFIRE, RESET_DAYS, SIGNS, SLANG_LADDER, SLIPS, WISH_IF, bedtimeLines, triesToLock } from "@/content/ninth";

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
const q = (c: C) => (c === "es" ? "?c=es" : "");
function useSay(course: C) {
  const ctl = useRef<AbortController | null>(null);
  useEffect(() => () => ctl.current?.abort(), []);
  return (t: string, rate = 0.9) => {
    ctl.current?.abort();
    ctl.current = new AbortController();
    return speak(t, { lang: course, voice: "a", sex: "f", flavour: course === "es" ? "spain" : "neutral", rate, signal: ctl.current.signal }).catch(() => {});
  };
}
function Hear({ course, text }: { course: C; text: string }) {
  const say = useSay(course);
  return (
    <button className="btn ghost" onClick={() => say(text)} aria-label={t2(course, `Hear: ${text}`, `Escuchar: ${text}`)}>
      🔊 {t2(course, "Hear it", "Escúchalo")}
    </button>
  );
}
function Stepper({ course, n, at, set }: { course: C; n: number; at: number; set: (i: number) => void }) {
  return (
    <div className="row">
      <button className="btn ghost" disabled={at === 0} onClick={() => set(at - 1)}>
        ← {t2(course, "Back", "Atrás")}
      </button>
      <span className="small muted">
        {at + 1} / {n}
      </span>
      <button className="btn" disabled={at >= n - 1} onClick={() => set(at + 1)}>
        {t2(course, "Next", "Siguiente")} →
      </button>
    </div>
  );
}

/* #1 */
export function Cognates({ course }: { course: C }) {
  const { rules, traps } = COGNATES[course];
  const [r, setR] = useState(0);
  const [k, setK] = useState(0);
  const rule = rules[r]!;
  const [from, to] = rule.ex[k % rule.ex.length]!;
  return (
    <>
      <div className="chips" role="group" aria-label={t2(course, "Word endings", "Terminaciones")}>
        {rules.map((x, i) => (
          <button key={x.from} className={`rp-chip small ${i === r ? "on" : ""}`} aria-pressed={i === r} onClick={() => (setR(i), setK(0))}>
            {x.from} → {x.to}
          </button>
        ))}
      </div>
      <div className="card big-line">
        <p className="small muted">{t2(course, "Say it in Spanish", "Dilo en inglés")}</p>
        <p className="say-big">{from}</p>
        <Hear course={course} text={to} />
        <SayCheck key={to} target={to} lang={course} ui={ui(course)} />
      </div>
      <Stepper course={course} n={rule.ex.length} at={k} set={setK} />
      <h2>{t2(course, "Look-alikes that trick you", "Palabras que parecen iguales y no lo son")}</h2>
      <ul className="plain">
        {traps.map(([a, b, why]) => (
          <li key={a}>
            <strong>{a}</strong> → {b} · <span className="muted">{why}</span>
          </li>
        ))}
      </ul>
    </>
  );
}

/* #2 */
export function BuildLonger({ course }: { course: C }) {
  const chains = BUILD_LONGER[course];
  const [c, setC] = useState(0);
  const [s, setS] = useState(0);
  const ch = chains[c]!;
  const [line, gloss] = ch.steps[s]!;
  return (
    <>
      <div className="chips">
        {chains.map((x, i) => (
          <button key={x.id} className={`rp-chip small ${i === c ? "on" : ""}`} aria-pressed={i === c} onClick={() => (setC(i), setS(0))}>
            {x.steps[0]![0]}
          </button>
        ))}
      </div>
      <ol className="track">
        {ch.steps.map((x, i) => (
          <li key={i} className={i < s ? "done" : i === s ? "now" : ""}>
            {i <= s ? x[0] : "…"}
          </li>
        ))}
      </ol>
      <div className="card big-line">
        <p className="small muted">{gloss}</p>
        <p className="say-big">{line}</p>
        <Hear course={course} text={line} />
        <SayCheck key={line} target={line} lang={course} ui={ui(course)} />
      </div>
      <Stepper course={course} n={ch.steps.length} at={s} set={setS} />
    </>
  );
}

/* #3 */
export function QuickFire({ course }: { course: C }) {
  const items = QUICKFIRE[course];
  const [i, setI] = useState(0);
  const [show, setShow] = useState(false);
  const it = items[i]!;
  return (
    <>
      <div className="card big-line">
        <p className="small muted">{t2(course, "Say it with el or la", "Dilo con a o an")}</p>
        <p className="say-big">{it.word}</p>
        <SayCheck key={it.answer} target={it.answer} lang={course} ui={ui(course)} onScore={() => setShow(true)} />
        <button className="btn ghost" onClick={() => setShow(true)}>
          {t2(course, "Show the answer", "Ver la respuesta")}
        </button>
        {show && (
          <p>
            <strong>{it.answer}</strong> · <span className="muted">{it.tip}</span>
          </p>
        )}
      </div>
      <Stepper course={course} n={items.length} at={i} set={(n) => (setI(n), setShow(false))} />
    </>
  );
}

/* #4 */
export function WishIf({ course }: { course: C }) {
  const items = WISH_IF[course];
  const [i, setI] = useState(0);
  const [show, setShow] = useState(false);
  const it = items[i]!;
  return (
    <>
      <div className="card big-line">
        <p className="small muted">{t2(course, "Say this in Spanish", "Dilo en inglés")}</p>
        <p className="say-big">{it.prompt}</p>
        <button className="btn ghost" onClick={() => setShow(!show)} aria-expanded={show}>
          {show ? t2(course, "Hide the answer", "Ocultar la respuesta") : t2(course, "Show the answer", "Ver la respuesta")}
        </button>
        {show && <p className="say-big">{it.answer}</p>}
        <Hear course={course} text={it.answer} />
        <SayCheck key={it.answer} target={it.answer} lang={course} ui={ui(course)} />
      </div>
      <Stepper course={course} n={items.length} at={i} set={(n) => (setI(n), setShow(false))} />
    </>
  );
}

/* #5 */
export function Signs({ course }: { course: C }) {
  const signs = SIGNS[course];
  const [i, setI] = useState(0);
  const s = signs[i]!;
  return (
    <>
      <div className="sign-wrap">
        <div className={`sign sign-${s.style}`} role="img" aria-label={t2(course, `A sign: ${s.text}`, `Un cartel: ${s.text}`)}>
          {s.text}
        </div>
      </div>
      <p className="center muted">{s.gloss}</p>
      <div className="card big-line">
        <Hear course={course} text={s.text.toLowerCase()} />
        <SayCheck key={s.id} target={s.text.toLowerCase()} lang={course} ui={ui(course)} />
      </div>
      <Stepper course={course} n={signs.length} at={i} set={setI} />
    </>
  );
}

/* #6 */
export function NamesPlaces({ course }: { course: C }) {
  const items = NAMES[course];
  const [i, setI] = useState(0);
  const it = items[i]!;
  return (
    <>
      <div className="card big-line">
        <p className="say-big">{it.say}</p>
        <p>
          {t2(course, "Sounds like", "Suena como")}: <strong>{it.sounds}</strong>
        </p>
        <p className="small muted">{it.tip}</p>
        <Hear course={course} text={it.say} />
        <SayCheck key={it.say} target={it.say} lang={course} ui={ui(course)} />
      </div>
      <Stepper course={course} n={items.length} at={i} set={setI} />
    </>
  );
}

/* #7 */
export function SlangLadder({ course }: { course: C }) {
  const rungs = SLANG_LADDER[course];
  const say = useSay(course);
  return (
    <>
      <p className="small">{t2(course, "The same idea three ways. The last column is for friends only.", "La misma idea de tres formas. La última columna, solo con amigos.")}</p>
      <div className="table-wrap">
        <table className="log">
          <thead>
            <tr>
              <th scope="col">{t2(course, "Idea", "Idea")}</th>
              <th scope="col">{t2(course, "Polite", "Educado")}</th>
              <th scope="col">{t2(course, "Casual", "Informal")}</th>
              <th scope="col">{t2(course, "Very casual", "Muy informal")} 🚫</th>
            </tr>
          </thead>
          <tbody>
            {rungs.map((r) => (
              <tr key={r.idea}>
                <th scope="row">{r.idea}</th>
                {[r.mild, r.casual, r.very].map((w, j) => (
                  <td key={j}>
                    <button className="btn ghost small" onClick={() => say(w)} aria-label={`🔊 ${w}`}>
                      🔊 {w}
                    </button>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="note">🚫 {t2(course, "Don't say the very casual ones to your boss, a customer or someone you've just met.", "No digas las muy informales a tu jefe, a un cliente o a alguien que acabas de conocer.")}</p>
    </>
  );
}

/* #10 */
export function Missions({ course }: { course: C }) {
  const list = MISSIONS[course];
  const key = `loopdeck.missions.${course}`;
  const [done, setDone] = useState<Record<string, string>>({});
  const [open, setOpen] = useState<string | null>(null);
  useEffect(() => setDone(get(key, {})), [key]);
  const mark = (id: string, how: string) => {
    const n = { ...done, [id]: how };
    setDone(n);
    put(key, n);
  };
  const HOW: [string, string, string][] = [
    ["easy", "It went well", "Salió bien"],
    ["ok", "I got through it", "Lo conseguí"],
    ["hard", "It was hard — I'll try again", "Fue difícil: lo vuelvo a intentar"],
  ];
  return (
    <>
      <p className="note">{t2(course, "Only do a mission where you feel safe and comfortable. You never have to.", "Haz una misión solo donde te sientas seguro y cómodo. Nunca es obligatorio.")}</p>
      <ul className="cards">
        {list.map((m) => (
          <li key={m.id} className="card">
            <h2>
              {done[m.id] ? "✅ " : "🎯 "}
              {m.title}
            </h2>
            <p className="small muted">{m.where}</p>
            <button className="btn ghost" aria-expanded={open === m.id} onClick={() => setOpen(open === m.id ? null : m.id)}>
              {t2(course, "Get ready", "Prepárate")}
            </button>
            {open === m.id && (
              <>
                {m.lines.map((l) => (
                  <div key={l}>
                    <p className="say-big">{l}</p>
                    <SayCheck target={l} lang={course} ui={ui(course)} />
                  </div>
                ))}
                <p>{t2(course, "After you've done it, how did it go?", "Cuando lo hayas hecho, ¿qué tal fue?")}</p>
                <div className="row">
                  {HOW.map(([id, en, es]) => (
                    <button key={id} className={`btn ${done[m.id] === id ? "" : "ghost"}`} aria-pressed={done[m.id] === id} onClick={() => mark(m.id, id)}>
                      {t2(course, en, es)}
                    </button>
                  ))}
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}

/* #11 */
type Conf = Record<string, { before?: number; after?: number }>;
export function Confidence({ course }: { course: C }) {
  const topics = CONF_TOPICS[course];
  const key = `loopdeck.confidence.${course}`;
  const [all, setAll] = useState<Conf>({});
  const [t, setT] = useState(0);
  useEffect(() => setAll(get(key, {})), [key]);
  const tp = topics[t]!;
  const rec = all[tp.id] ?? {};
  const rate = (which: "before" | "after", n: number) => {
    const v = { ...all, [tp.id]: { ...rec, [which]: n } };
    setAll(v);
    put(key, v);
    // 2 Jan 2027 (confidence map): a dated history too, on this device.
    const hk = `loopdeck.confidence.history.${course}`;
    put(hk, [...get<{ topic: string; which: string; n: number; at: string }[]>(hk, []), { topic: tp.id, which, n, at: new Date().toISOString() }].slice(-300));
  };
  const Scale = ({ which }: { which: "before" | "after" }) => (
    <div className="row" role="group" aria-label={which === "before" ? t2(course, "How sure before", "Confianza antes") : t2(course, "How sure after", "Confianza después")}>
      {[1, 2, 3, 4, 5].map((n) => (
        <button key={n} className={`btn ${rec[which] === n ? "" : "ghost"}`} aria-pressed={rec[which] === n} onClick={() => rate(which, n)}>
          {n}
        </button>
      ))}
    </div>
  );
  return (
    <>
      <div className="chips">
        {topics.map((x, i) => (
          <button key={x.id} className={`rp-chip small ${i === t ? "on" : ""}`} aria-pressed={i === t} onClick={() => setT(i)}>
            {x.title}
          </button>
        ))}
      </div>
      <h2>1 · {t2(course, "How sure do you feel? (1 = not at all, 5 = very)", "¿Cuánta seguridad sientes? (1 = nada, 5 = mucha)")}</h2>
      <Scale which="before" />
      <h2>2 · {t2(course, "Practise", "Practica")}</h2>
      {tp.lines.map((l) => (
        <div key={l} className="card">
          <p className="say-big">{l}</p>
          <SayCheck target={l} lang={course} ui={ui(course)} />
        </div>
      ))}
      <h2>3 · {t2(course, "And now?", "¿Y ahora?")}</h2>
      <Scale which="after" />
      {rec.before && rec.after ? (
        <p className="note">
          {rec.after > rec.before
            ? t2(course, `Up from ${rec.before} to ${rec.after}.`, `Has subido de ${rec.before} a ${rec.after}.`)
            : rec.after === rec.before
              ? t2(course, `The same: ${rec.after}. Another round often helps.`, `Igual: ${rec.after}. Otra ronda suele ayudar.`)
              : t2(course, `Down to ${rec.after}. That's normal after trying it for real — come back tomorrow.`, `Baja a ${rec.after}. Es normal tras probarlo de verdad: vuelve mañana.`)}
        </p>
      ) : null}
    </>
  );
}

/* #12 */
export function Bedtime({ course }: { course: C }) {
  const [lines, setLines] = useState<string[]>([]);
  const [on, setOn] = useState(false);
  const [at, setAt] = useState(-1);
  const ctl = useRef<AbortController | null>(null);
  useEffect(() => setLines(bedtimeLines(readSayLog(), course, new Date().toISOString().slice(0, 10))), [course]);
  useEffect(() => () => ctl.current?.abort(), []);
  const play = async () => {
    ctl.current?.abort();
    const c = new AbortController();
    ctl.current = c;
    setOn(true);
    const end = Date.now() + 5 * 60_000;
    const o = { lang: course, voice: "a" as const, sex: "f" as const, flavour: course === "es" ? ("spain" as const) : ("neutral" as const), rate: 0.8, signal: c.signal };
    try {
      for (let round = 0; Date.now() < end && !c.signal.aborted; round++)
        for (let i = 0; i < lines.length && Date.now() < end && !c.signal.aborted; i++) {
          setAt(i);
          await speak(lines[i]!, o);
          await new Promise((r) => setTimeout(r, 4000));
          await speak(lines[i]!, o);
          await new Promise((r) => setTimeout(r, 3000));
        }
    } catch {
      /* stopped */
    }
    setOn(false);
    setAt(-1);
  };
  const stop = () => {
    ctl.current?.abort();
    setOn(false);
  };
  if (!lines.length)
    return <p className="note">{t2(course, "Nothing to replay tonight: lines you miss today (under 60%) appear here.", "Nada que repasar esta noche: aquí salen las frases que hoy fallas (menos del 60%).")}</p>;
  return (
    <div className="bedtime">
      <p>{t2(course, `${lines.length} lines from today, each said twice with a pause. Up to 5 minutes. No microphone.`, `${lines.length} frases de hoy, cada una dos veces con una pausa. Hasta 5 minutos. Sin micrófono.`)}</p>
      {on ? (
        <button className="btn" onClick={stop}>
          ⏹ {t2(course, "Stop", "Parar")}
        </button>
      ) : (
        <button className="btn" onClick={play}>
          🌙 {t2(course, "Play the recap", "Poner el repaso")}
        </button>
      )}
      <ol className="plain">
        {lines.map((l, i) => (
          <li key={l} className={i === at ? "now" : ""}>
            {l}
          </li>
        ))}
      </ol>
    </div>
  );
}

/* #13 */
export function JanuaryReset({ course }: { course: C }) {
  const key = "loopdeck.reset2027";
  const [ticks, setTicks] = useState<Record<number, boolean>>({});
  useEffect(() => setTicks(get(key, {})), []);
  const toggle = (i: number) => {
    const n = { ...ticks, [i]: !ticks[i] };
    setTicks(n);
    put(key, n);
  };
  const count = Object.values(ticks).filter(Boolean).length;
  return (
    <>
      <p className="note">{t2(course, `${count} of 30 done. Any order, any pace: a missed day doesn't reset anything.`, `${count} de 30 hechas. En cualquier orden y a tu ritmo: saltarte un día no borra nada.`)}</p>
      <ol className="reset-list">
        {RESET_DAYS.map(([href, en, es], i) => (
          <li key={i}>
            <input type="checkbox" id={`reset-${i}`} checked={!!ticks[i]} onChange={() => toggle(i)} aria-label={t2(course, `Done: ${en}`, `Hecho: ${es}`)} />{" "}
            <a href={`${href}${q(course)}`}>{t2(course, en, es)}</a>
          </li>
        ))}
      </ol>
    </>
  );
}

/* #14 */
export function TimeToLock({ course }: { course: C }) {
  const [r, setR] = useState<ReturnType<typeof triesToLock> | null>(null);
  const [state, setState] = useState({ locked: 0, settling: 0 });
  useEffect(() => {
    const a = readAnswers(course);
    setR(triesToLock(a));
    setState(lockState(a));
  }, [course]);
  if (!r) return null;
  return (
    <>
      <p className="say-big">{r.average === null ? "—" : t2(course, `${r.average} tries`, `${r.average} intentos`)}</p>
      <p>{t2(course, "On average, how many tries a line takes before it's locked in (two clean answers in a row).", "De media, cuántos intentos necesita una frase hasta quedar fijada (dos respuestas limpias seguidas).")}</p>
      <p className="small muted">{t2(course, `${state.locked} locked · ${state.settling} still settling.`, `${state.locked} fijadas · ${state.settling} asentándose.`)}</p>
      {r.lines.length > 0 && (
        <p className="small">
          {t2(course, "Quickest", "Las más rápidas")}: {r.lines.slice(0, 3).map((l) => `${l.tries}`).join(", ")} · {t2(course, "slowest", "las más lentas")}: {r.lines.slice(-3).map((l) => `${l.tries}`).join(", ")}
        </p>
      )}
    </>
  );
}

/* #15 */
export function Coach({ course }: { course: C }) {
  const [counts, setCounts] = useState<Record<string, number>>({});
  useEffect(() => setCounts(readCoach(course)), [course]);
  const slips = [...SLIPS[course]].sort((a, b) => (counts[b.id] ?? 0) - (counts[a.id] ?? 0));
  const any = Object.values(counts).some((n) => n > 0);
  return (
    <>
      <p className="small">
        {any
          ? t2(course, "From what the phone heard when you spoke: the slips that came up most, first.", "Según lo que el móvil oyó al hablar: primero los despistes más frecuentes.")
          : t2(course, "No notes yet. As you speak in drills, slips the phone hears are counted here. Meanwhile, these are the usual ones.", "Aún no hay notas. Cuando hables en los ejercicios, aquí se cuentan los despistes que oiga el móvil. Mientras, estos son los habituales.")}
      </p>
      {slips.map((s) => (
        <div key={s.id} className="card">
          <h2>
            {s.title} {counts[s.id] ? <span className="pill">×{counts[s.id]}</span> : null}
          </h2>
          <p>{s.tip}</p>
          {s.drill.map((l) => (
            <div key={l}>
              <p className="say-big">{l}</p>
              <SayCheck target={l} lang={course} ui={ui(course)} />
            </div>
          ))}
        </div>
      ))}
      <p className="small muted">{t2(course, "The phone's recogniser sometimes tidies up what you said, so this is a guide, not a mark.", "El reconocedor a veces corrige lo que dices, así que esto es una guía, no una nota.")}</p>
    </>
  );
}

/* #16 */
export function TutorHandover({ course }: { course: C }) {
  const [d, setD] = useState<{ locked: number; settling: number; avg: number | null; slips: [string, number][]; misses: string[]; conf: Conf } | null>(null);
  useEffect(() => {
    const a = readAnswers(course);
    const st = lockState(a);
    const coach = readCoach(course);
    const misses = [...new Set(readSayLog().filter((e) => e.c === course && e.s < 60).map((e) => e.t).reverse())].slice(0, 10);
    setD({ ...st, avg: triesToLock(a).average, slips: Object.entries(coach).sort((x, y) => y[1] - x[1]).slice(0, 4), misses, conf: get(`loopdeck.confidence.${course}`, {}) });
  }, [course]);
  if (!d) return null;
  const title = (id: string) => SLIPS[course].find((s) => s.id === id)?.title ?? id;
  return (
    <div className="handover">
      <p className="no-print">
        <button className="btn" onClick={() => window.print()}>
          🖨️ {t2(course, "Print or save as PDF", "Imprimir o guardar en PDF")}
        </button>
      </p>
      <p className="small muted">{t2(course, "From this phone only. No name on it: hand it over as you like.", "Solo de este móvil. Sin nombre: entrégala como quieras.")}</p>
      <h2>{t2(course, "Where I am", "Dónde estoy")}</h2>
      <p>{t2(course, `${d.locked} lines locked in, ${d.settling} still settling. Average tries to lock: ${d.avg ?? "—"}.`, `${d.locked} frases fijadas, ${d.settling} asentándose. Intentos medios para fijar: ${d.avg ?? "—"}.`)}</p>
      <h2>{t2(course, "Slips the phone heard most", "Despistes que más oyó el móvil")}</h2>
      {d.slips.length ? (
        <ul>
          {d.slips.map(([id, n]) => (
            <li key={id}>
              {title(id)} ×{n}
            </li>
          ))}
        </ul>
      ) : (
        <p className="muted">—</p>
      )}
      <h2>{t2(course, "Lines I keep missing", "Frases que sigo fallando")}</h2>
      {d.misses.length ? (
        <ol>
          {d.misses.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ol>
      ) : (
        <p className="muted">—</p>
      )}
      <h2>{t2(course, "How sure I feel (1–5, before → after)", "Cuánta seguridad siento (1–5, antes → después)")}</h2>
      <ul>
        {CONF_TOPICS[course].map((t) => (
          <li key={t.id}>
            {t.title}: {d.conf[t.id]?.before ?? "—"} → {d.conf[t.id]?.after ?? "—"}
          </li>
        ))}
      </ul>
      <p className="small muted">{t2(course, "Scores are the phone's estimate, not a certificate.", "Las puntuaciones son una estimación del móvil, no un certificado.")}</p>
    </div>
  );
}
