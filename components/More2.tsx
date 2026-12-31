"use client";
/**
 * The second 30 (30 Dec): branching conversations (#1), boss levels (#2), culture in a minute (#18), the audio series
 * (#19), chants to a beat (#20), "say it without the word" (#5), the slip map (#6). The 🎙️ check listens only on a tap;
 * Loop Deck keeps no recordings of your voice.
 */
import { useEffect, useMemo, useRef, useState } from "react";
import { speak } from "@/lib/audio";
import { SayCheck } from "@/components/MakePlay";
import { lessonLines } from "@/components/TeacherExtras";
import { courseLessons } from "@/components/ProductExtras";
import { tries } from "@/lib/traps";
import { TRAP_EN } from "@/lib/spanish";
import { TAG_ES } from "@/lib/tags-es";
import { COURSE_MAP } from "@/content/course-map";
import { SCENES } from "@/content/real-life";
import { BRANCHES, CHANTS, CULTURE, SERIES, TABOO, type Branch } from "@/content/more-2";
import { WHY } from "@/content/more-3";

type C = "en" | "es";
const ui = (c: C) => (c === "es" ? "en" : "es");
export const useSay = (course: C) => {
  const ctl = useRef<AbortController | null>(null);
  useEffect(() => () => ctl.current?.abort(), []);
  return (t: string, rate = 0.92) => {
    ctl.current?.abort();
    const c = new AbortController();
    ctl.current = c;
    return speak(t, { lang: course, voice: "a", sex: "f", flavour: "spain", rate, signal: c.signal }).catch(() => {});
  };
};

/* ---------- #1 Branching conversations ---------- */
export function BranchRun({ b, course }: { b: Branch; course: C }) {
  const en = course === "es";
  const say = useSay(course);
  const [at, setAt] = useState(b.start);
  const [chosen, setChosen] = useState<number | null>(null);
  const [path, setPath] = useState<string[]>([]);
  const node = b.nodes.find((n) => n.id === at)!;
  useEffect(() => {
    void say(node.them);
    setChosen(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [at]);
  return (
    <div className="rl-step">
      <p className="rl-them" lang={course}>
        🗣️ {node.them}{" "}
        <button className="linklike small" onClick={() => void say(node.them, 0.7)}>
          🐢
        </button>
      </p>
      {node.end ? (
        <>
          <p className="mk-big">🎉 {node.end}</p>
          <p className="muted small">{en ? `Your path: ${path.length} choices. Try again and choose differently.` : `Tu camino: ${path.length} decisiones. Inténtalo otra vez y elige distinto.`}</p>
          <button className="btn ghost" onClick={() => (setPath([]), setAt(b.start))}>
            🔁 {en ? "Again, another way" : "Otra vez, por otro camino"}
          </button>
        </>
      ) : chosen === null ? (
        <>
          <p className="muted">{en ? "What do you want to say?" : "¿Qué quieres decir?"}</p>
          <div className="mk-point">
            {node.options!.map((o, k) => (
              <button key={o.you} className="mk-opt" onClick={() => setChosen(k)}>
                👉 {o.hint}
              </button>
            ))}
          </div>
        </>
      ) : (
        <>
          <p className="rl-hint">👉 {node.options![chosen]!.hint}</p>
          <details>
            <summary className="small">{en ? "Show me a way to say it" : "Enséñame cómo decirlo"}</summary>
            <p lang={course}>
              <b>{node.options![chosen]!.you}</b>{" "}
              <button className="linklike small" onClick={() => void say(node.options![chosen]!.you)}>
                🔊
              </button>
            </p>
          </details>
          <SayCheck key={`${at}-${chosen}`} target={node.options![chosen]!.you} lang={course} ui={ui(course)} />
          <button className="btn small" onClick={() => (setPath((p) => [...p, at]), setAt(node.options![chosen]!.next))}>
            {en ? "Say it and go on →" : "Dilo y sigue →"}
          </button>
        </>
      )}
    </div>
  );
}

/* ---------- #2 Boss level: a 3-minute mixed conversation for a stage ---------- */
export function bossLines(course: C, stageId: string, rnd = Math.random): string[] {
  const st = COURSE_MAP[course].find((s) => s.id === stageId);
  if (!st) return [];
  const ids = courseLessons(course).filter((l) => st.cando.some((d) => d.links.some((x) => x.href === l.href)));
  const pool = [...new Set([...ids.flatMap((l) => lessonLines(course, l.id)), ...(st.cefr === "A1" ? SCENES[course].filter((s) => s.group === "day").flatMap((s) => s.steps.map((x) => x.you)) : SCENES[course].filter((s) => s.group !== "day").flatMap((s) => s.steps.map((x) => x.you)))])];
  return pool.sort(() => rnd() - 0.5).slice(0, 10);
}
export const BOSS_KEY = "loopdeck.boss";

export function Boss({ course, stage }: { course: C; stage: string }) {
  const en = course === "es";
  const say = useSay(course);
  const [lines, setLines] = useState<string[]>([]);
  const [i, setI] = useState(-1);
  const [scores, setScores] = useState<number[]>([]);
  const [left, setLeft] = useState(180);
  useEffect(() => setLines(bossLines(course, stage)), [course, stage]);
  useEffect(() => {
    if (i < 0 || i >= lines.length || left <= 0) return;
    const t = setTimeout(() => setLeft((x) => x - 1), 1000);
    return () => clearTimeout(t);
  }, [i, left, lines.length]);
  const done = i >= lines.length || left <= 0;
  const avg = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
  useEffect(() => {
    if (!done || i < 0) return;
    if (avg >= 75 && scores.length >= 6) {
      try {
        const m = JSON.parse(localStorage.getItem(BOSS_KEY) || "{}") as Record<string, string>;
        m[`${course}:${stage}`] = new Date().toISOString();
        localStorage.setItem(BOSS_KEY, JSON.stringify(m));
      } catch {
        /* private mode */
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done]);
  if (!lines.length) return <p>{en ? "Nothing to play for this stage yet." : "Aún no hay nada para esta etapa."}</p>;
  if (i < 0)
    return (
      <div className="mk-show">
        <p>{en ? "Ten mixed lines from the whole stage, in three minutes. Hear the meaning in the voice, say it back clearly. Average 75% over at least six lines beats the boss." : "Diez frases mezcladas de toda la etapa, en tres minutos. Escucha la voz y repítela con claridad. Una media del 75 % en al menos seis frases vence al jefe."}</p>
        <button className="btn" onClick={() => (setI(0), void say(lines[0]!))}>
          ⚔️ {en ? "Start the boss level" : "Empieza el nivel final"}
        </button>
      </div>
    );
  if (done)
    return (
      <div className="mk-show">
        <p className="mk-big">{avg >= 75 && scores.length >= 6 ? (en ? "🏆 Boss beaten!" : "🏆 ¡Jefe vencido!") : en ? "Not this time." : "Esta vez no."}</p>
        <p>{en ? `${scores.length} lines, average ${avg}% (the phone's estimate).` : `${scores.length} frases, media ${avg} % (la estimación del móvil).`}</p>
        <button className="btn ghost" onClick={() => (setLines(bossLines(course, stage)), setScores([]), setLeft(180), setI(-1))}>
          🔁 {en ? "Try again" : "Otra vez"}
        </button>
      </div>
    );
  return (
    <div className="mk-show">
      <p className="gym-timer">
        ⏱️ {Math.floor(left / 60)}:{String(left % 60).padStart(2, "0")} · {i + 1}/{lines.length}
      </p>
      <p className="mk-big" lang={course}>
        {lines[i]}{" "}
        <button className="linklike small" onClick={() => void say(lines[i]!)}>
          🔊
        </button>
      </p>
      <SayCheck
        key={i}
        target={lines[i]!}
        lang={course}
        ui={ui(course)}
        onScore={(n) => {
          setScores((s) => [...s, n]);
          setTimeout(() => (setI(i + 1), lines[i + 1] && void say(lines[i + 1]!)), 900);
        }}
      />
      <button className="btn ghost small" onClick={() => (setI(i + 1), lines[i + 1] && void say(lines[i + 1]!))}>
        {en ? "Skip" : "Saltar"}
      </button>
    </div>
  );
}

/* ---------- #18 Culture in a minute ---------- */
export function Culture({ course }: { course: C }) {
  const en = course === "es";
  const say = useSay(course);
  return (
    <div className="mk-grid">
      {CULTURE[course].map((c) => (
        <section key={c.id} id={c.id} className="card">
          <h2>
            {c.icon} {c.title}
          </h2>
          {c.lines.map((l) => (
            <p key={l}>{l}</p>
          ))}
          <p lang={course}>
            <b>{c.say}</b> <span className="muted small">· {c.sayMeans}</span>{" "}
            <button className="linklike small" onClick={() => void say(c.say)}>
              🔊
            </button>
          </p>
          <SayCheck target={c.say} lang={course} ui={ui(course)} />
        </section>
      ))}
      <p className="note">{en ? "General habits, not rules: people and places vary." : "Costumbres generales, no reglas: cada persona y cada sitio es distinto."}</p>
    </div>
  );
}

/* ---------- #19 The audio series ---------- */
export function Series({ course }: { course: C }) {
  const en = course === "es";
  const say = useSay(course);
  const s = SERIES[course];
  const [ep, setEp] = useState(0);
  const e = s.episodes[ep]!;
  const play = async () => {
    for (const [, l] of e.lines) {
      await say(l);
      await new Promise((r) => setTimeout(r, 500));
    }
  };
  return (
    <div className="mk-show">
      <div className="row mk-modes">
        {s.episodes.map((x, k) => (
          <button key={x.n} className={`rp-chip small ${k === ep ? "on" : ""}`} onClick={() => setEp(k)}>
            {x.n}. {x.title}
          </button>
        ))}
      </div>
      <button className="btn" onClick={() => void play()}>
        ▶ {en ? `Play episode ${e.n}` : `Escucha el episodio ${e.n}`}
      </button>
      <details>
        <summary className="small">{en ? "Show the script" : "Enseña el guion"}</summary>
        <ul lang={course}>
          {e.lines.map(([who, l]) => (
            <li key={l}>
              <b>{who}:</b> {l}
            </li>
          ))}
        </ul>
      </details>
      <p className="rl-hint">
        🎙️ {en ? "Your turn: " : "Tu turno: "}
        {e.task}
      </p>
      <SayCheck key={ep} target={e.taskSay} lang={course} ui={ui(course)} />
      {ep + 1 < s.episodes.length && (
        <button className="btn ghost small" onClick={() => setEp(ep + 1)}>
          {en ? "Next episode →" : "Siguiente episodio →"}
        </button>
      )}
    </div>
  );
}

/* ---------- #20 Chants to a beat ---------- */
export function Chants({ course }: { course: C }) {
  const en = course === "es";
  const [k, setK] = useState(0);
  const [bpm, setBpm] = useState(80);
  const [now, setNow] = useState(-1);
  const stop = useRef(false);
  const ch = CHANTS[course][k]!;
  const run = async () => {
    stop.current = false;
    const ctx = typeof AudioContext !== "undefined" ? new AudioContext() : null;
    const tick = () => {
      if (!ctx) return;
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.frequency.value = 880;
      g.gain.setValueAtTime(0.15, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.08);
      o.connect(g).connect(ctx.destination);
      o.start();
      o.stop(ctx.currentTime + 0.1);
    };
    for (let i = 0; i < ch.lines.length && !stop.current; i++) {
      setNow(i);
      for (let b = 0; b < 2; b++) {
        tick();
        await new Promise((r) => setTimeout(r, 60000 / bpm));
      }
      await speak(ch.lines[i]!, { lang: course, voice: "a", sex: "f", flavour: "spain", rate: bpm / 85, signal: new AbortController().signal }).catch(() => {});
      // The echo: the class says it back on the next two beats.
      for (let b = 0; b < 3; b++) {
        tick();
        await new Promise((r) => setTimeout(r, 60000 / bpm));
      }
    }
    setNow(-1);
    void ctx?.close();
  };
  return (
    <div className="mk-show">
      <div className="row mk-modes">
        {CHANTS[course].map((c, i) => (
          <button key={c.id} className={`rp-chip small ${i === k ? "on" : ""}`} onClick={() => setK(i)}>
            {c.title}
          </button>
        ))}
      </div>
      <p className="muted">{en ? "Call and response: she says a line, you all say it back on the beat." : "Pregunta y respuesta: ella dice una frase y todos la repetís al ritmo."}</p>
      <label className="small">
        {en ? "Speed" : "Velocidad"} {bpm} bpm <input type="range" min={60} max={120} step={5} value={bpm} onChange={(e) => setBpm(Number(e.target.value))} />
      </label>
      <p className="row">
        <button className="btn" onClick={() => void run()} disabled={now >= 0}>
          🥁 {en ? "Start" : "Empieza"}
        </button>
        <button className="btn ghost small" onClick={() => (stop.current = true)}>
          ⏹ {en ? "Stop" : "Para"}
        </button>
      </p>
      <ol className="chant" lang={course}>
        {ch.lines.map((l, i) => (
          <li key={l} className={i === now ? "on" : ""}>
            {l}
          </li>
        ))}
      </ol>
      <p className="note">{en ? "Original chants written for Loop Deck." : "Ritmos originales escritos para Loop Deck."}</p>
    </div>
  );
}

/* ---------- #5 Say it without the word (group game) ---------- */
export function Taboo({ course }: { course: C }) {
  const en = course === "es";
  const [k, setK] = useState(() => 0);
  const [left, setLeft] = useState(0);
  const [pts, setPts] = useState(0);
  useEffect(() => {
    if (left <= 0) return;
    const t = setTimeout(() => setLeft((x) => x - 1), 1000);
    return () => clearTimeout(t);
  }, [left]);
  const list = TABOO[course];
  const card = list[k % list.length]!;
  return (
    <div className="mk-show">
      <p className="muted">{en ? "One player sees the card and describes the word in Spanish, without saying the banned words. The team guesses. 60 seconds." : "Un jugador ve la tarjeta y describe la palabra en inglés sin decir las prohibidas. El equipo adivina. 60 segundos."}</p>
      {left === 0 ? (
        <button className="btn" onClick={() => (setPts(0), setLeft(60))}>
          ⏱️ {en ? `Start a round${pts ? ` (last: ${pts})` : ""}` : `Empieza una ronda${pts ? ` (última: ${pts})` : ""}`}
        </button>
      ) : (
        <>
          <p className="gym-timer">
            ⏱️ {left}s · ✓ {pts}
          </p>
          <div className="taboo-card" lang={course}>
            <p className="mk-huge">{card.word}</p>
            <p>
              🚫 {card.banned.join(" · ")}
            </p>
          </div>
          <p className="row">
            <button className="btn" onClick={() => (setPts((p) => p + 1), setK(k + 1))}>
              ✓ {en ? "Guessed!" : "¡Adivinada!"}
            </button>
            <button className="btn ghost" onClick={() => setK(k + 1)}>
              {en ? "Pass" : "Pasar"}
            </button>
          </p>
        </>
      )}
    </div>
  );
}

/* ---------- #6 The slip map: which habits trip you most, from answers kept on this phone ---------- */
export type Slip = { tag: string; n: number; avg: number };
export function slipCounts(course: C, read = tries): Slip[] {
  const m = new Map<string, { n: number; sum: number }>();
  for (const t of read(course)) for (const tag of new Set(t.tags)) {
    const x = m.get(tag) ?? { n: 0, sum: 0 };
    m.set(tag, { n: x.n + 1, sum: x.sum + t.score });
  }
  return [...m.entries()].map(([tag, x]) => ({ tag, n: x.n, avg: Math.round(x.sum / x.n) })).sort((a, b) => b.n - a.n);
}

export function SlipMap({ course }: { course: C }) {
  const en = course === "es";
  const [rows, setRows] = useState<Slip[] | null>(null);
  const [answers, setAnswers] = useState(0);
  useEffect(() => {
    setRows(slipCounts(course));
    setAnswers(tries(course).length);
  }, [course]);
  const max = useMemo(() => Math.max(1, ...(rows ?? []).map((r) => r.n)), [rows]);
  const label = (t: string) => (en ? (TRAP_EN as Record<string, string>)[t] : (TAG_ES as Record<string, string>)[t]) ?? t;
  if (!rows) return null;
  if (!rows.length)
    return <p>{answers ? (en ? `No habits flagged in ${answers} answers. Keep going!` : `Ningún hábito marcado en ${answers} respuestas. ¡Sigue así!`) : en ? "Nothing yet: do a lesson and the habits that trip you up show here." : "Aún nada: haz una lección y aquí verás los hábitos que te hacen tropezar."}</p>;
  return (
    <>
      <p className="muted small">{en ? `From ${answers} answers on this phone. Longer bar = flagged more often; the % is your average on those lines (the phone's estimate).` : `De ${answers} respuestas en este móvil. Barra más larga = aparece más a menudo; el % es tu media en esas frases (la estimación del móvil).`}</p>
      <ul className="slip">
        {rows.map((r) => (
          <li key={r.tag} className={r.avg < 70 ? "hot" : r.avg < 85 ? "warm" : "cool"}>
            <span>
              {label(r.tag)}{" "}
              {WHY[course][r.tag] && (
                <a className="small" href={`/why${course === "es" ? "?c=es" : ""}#${r.tag}`}>
                  💡 {en ? "why?" : "¿por qué?"}
                </a>
              )}
            </span>
            <span className="slip-bar" style={{ ["--w" as string]: `${(r.n / max) * 100}%` }} aria-label={`${r.n}`} />
            <b>
              {r.n}× · {r.avg}% · {r.avg < 70 ? (en ? "work on it" : "a trabajar") : r.avg < 85 ? (en ? "getting there" : "casi") : en ? "got it" : "dominado"}
            </b>
          </li>
        ))}
      </ul>
    </>
  );
}

/** One line with a play button. */
export function SayLine({ text, course }: { text: string; course: C }) {
  const say = useSay(course);
  return (
    <span>
      {text}{" "}
      <button className="linklike small" aria-label="🔊" onClick={() => void say(text)}>
        🔊
      </button>
    </span>
  );
}
