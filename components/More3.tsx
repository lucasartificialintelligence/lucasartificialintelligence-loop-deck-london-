"use client";
/**
 * The third 30 (30 Dec, evening), for learners: stress taps (#3), swap drills (#4), spot the mistake (#5), story retell
 * (#6), spelling out loud (#8), message replies (#9), "why" cards (#12), minutes spoken (#13), the pocket phrasebook
 * (#15), the weekly can-do diary (#16) and milestones (#17). The 🎙️ check listens only on a tap; Loop Deck keeps no
 * recordings of your voice.
 */
import { useEffect, useMemo, useState } from "react";
import { SayCheck } from "@/components/MakePlay";
import { useSay } from "@/components/More2";
import { readMine } from "@/components/LearnerExtras";
import { hearFree } from "@/lib/say-check";
import { readSpoken } from "@/lib/spoken";
import { tries } from "@/lib/traps";
import { TRAP_EN } from "@/lib/spanish";
import { TAG_ES } from "@/lib/tags-es";
import { CANDO_WEEK, FIXES, MESSAGES, SPELL, SPELL_TIPS, STORIES, STRESS, SWAPS, WHY } from "@/content/more-3";

type C = "en" | "es";
const ui = (c: C) => (c === "es" ? "en" : "es");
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
    /* private mode */
  }
};
const Next = ({ en, onClick }: { en: boolean; onClick: () => void }) => (
  <button className="btn small" onClick={onClick}>
    {en ? "Next →" : "Siguiente →"}
  </button>
);

/* ---------- #3 Stress: hear it, tap the strong word ---------- */
export function StressTap({ course }: { course: C }) {
  const en = course === "es";
  const say = useSay(course);
  const list = STRESS[course];
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [right, setRight] = useState(0);
  const it = list[i % list.length]!;
  const words = it.line.split(" ");
  // The voice can't stress on demand, so the strong word is said alone after the line, louder and slower.
  const play = async () => {
    await say(it.line);
    await new Promise((r) => setTimeout(r, 350));
    await say(words[it.stress]!.replace(/[¿?¡!]/g, ""), 0.7);
  };
  return (
    <div className="mk-show">
      <p className="muted">{en ? "Hear the line, then the strong word on its own. Tap the word that carries the beat, then say the line with it." : "Escucha la frase y luego la palabra fuerte sola. Toca la palabra que lleva el golpe y di la frase así."}</p>
      <button className="btn" onClick={() => void play()}>
        🔊 {en ? "Hear it" : "Escúchala"}
      </button>
      <p className="stress-words" lang={course}>
        {words.map((w, k) => (
          <button key={k} className={`stress-w ${pick !== null && k === it.stress ? "ok" : pick === k ? "no" : ""}`} disabled={pick !== null} onClick={() => (setPick(k), k === it.stress && setRight((r) => r + 1))}>
            {w}
          </button>
        ))}
      </p>
      {pick !== null && (
        <>
          <p aria-live="polite">
            {pick === it.stress ? "✅ " : "👉 "}
            {it.why}
          </p>
          <SayCheck key={i} target={it.line} lang={course} ui={ui(course)} />
          <Next en={en} onClick={() => (setPick(null), setI(i + 1))} />
        </>
      )}
      <p className="muted small">
        {right}/{i + (pick !== null ? 1 : 0)} {en ? "right" : "aciertos"}
      </p>
    </div>
  );
}

/* ---------- #4 Swap drills ---------- */
export function SwapDrill({ course }: { course: C }) {
  const en = course === "es";
  const say = useSay(course);
  const [f, setF] = useState(0);
  const [k, setK] = useState(0);
  const fr = SWAPS[course][f]!;
  const line = fr.frame.replace("___", fr.swaps[k % fr.swaps.length]!);
  return (
    <div className="mk-show">
      <div className="row mk-modes">
        {SWAPS[course].map((x, i) => (
          <button key={x.id} className={`rp-chip small ${i === f ? "on" : ""}`} onClick={() => (setF(i), setK(0))}>
            {x.frame}
          </button>
        ))}
      </div>
      <p className="muted">
        {fr.means} · {en ? "Say each swap as fast as you can, then tap next." : "Di cada cambio lo más rápido que puedas y pasa al siguiente."}
      </p>
      <p className="mk-huge swap-slot" lang={course}>
        {fr.swaps[k % fr.swaps.length]}
      </p>
      <p className="mk-big" lang={course}>
        {line}{" "}
        <button className="linklike small" onClick={() => void say(line)}>
          🔊
        </button>
      </p>
      <SayCheck key={`${f}-${k}`} target={line} lang={course} ui={ui(course)} />
      <p className="row">
        <Next en={en} onClick={() => setK(k + 1)} />
        <span className="muted small">
          {(k % fr.swaps.length) + 1}/{fr.swaps.length}
        </span>
      </p>
    </div>
  );
}

/* ---------- #5 Spot the mistake ---------- */
export function FixIt({ course }: { course: C }) {
  const en = course === "es";
  const say = useSay(course);
  const [i, setI] = useState(0);
  const [show, setShow] = useState(false);
  const it = FIXES[course][i % FIXES[course].length]!;
  return (
    <div className="mk-show">
      <p className="muted">{en ? "Someone says this. Something's wrong. Say it right, then check." : "Alguien dice esto. Algo falla. Dilo bien y luego comprueba."}</p>
      <p className="mk-big fix-wrong" lang={course}>
        ❌ {it.wrong}{" "}
        <button className="linklike small" onClick={() => void say(it.wrong)}>
          🔊
        </button>
      </p>
      <SayCheck key={i} target={it.right} lang={course} ui={ui(course)} />
      {show ? (
        <>
          <p className="mk-big" lang={course}>
            ✅ {it.right}{" "}
            <button className="linklike small" onClick={() => void say(it.right)}>
              🔊
            </button>
          </p>
          <p>{it.why}</p>
          <Next en={en} onClick={() => (setShow(false), setI(i + 1))} />
        </>
      ) : (
        <button className="btn ghost small" onClick={() => setShow(true)}>
          {en ? "Show the fix" : "Enseña la corrección"}
        </button>
      )}
    </div>
  );
}

/* ---------- #6 Story retell ---------- */
export function keyHits(said: string, keys: string[]): string[] {
  const f = ` ${said.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, " ")} `;
  return keys.filter((k) => f.includes(k.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()));
}
export function Retell({ course }: { course: C }) {
  const en = course === "es";
  const say = useSay(course);
  const [i, setI] = useState(0);
  const [script, setScript] = useState(false);
  const [busy, setBusy] = useState(false);
  const [hits, setHits] = useState<string[] | null>(null);
  const st = STORIES[course][i % STORIES[course].length]!;
  const go = async () => {
    setBusy(true);
    try {
      const said = await hearFree(course, { signal: new AbortController().signal, ms: 30000 });
      setHits(keyHits(said, st.keys));
    } catch {
      setHits([]);
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="mk-show">
      <div className="row mk-modes">
        {STORIES[course].map((s, k) => (
          <button key={s.id} className={`rp-chip small ${k === i ? "on" : ""}`} onClick={() => (setI(k), setHits(null), setScript(false))}>
            {s.title}
          </button>
        ))}
      </div>
      <p className="row">
        <button className="btn" onClick={() => void say(st.text, 0.88)}>
          ▶ {en ? "Hear the story" : "Escucha la historia"}
        </button>
        <button className="btn ghost small" onClick={() => void say(st.text, 0.7)}>
          🐢
        </button>
      </p>
      <details open={script} onToggle={(e) => setScript((e.target as HTMLDetailsElement).open)}>
        <summary className="small">{en ? "Show the text (try without it first)" : "Enseña el texto (prueba antes sin él)"}</summary>
        <p lang={course}>{st.text}</p>
      </details>
      <p className="rl-hint">🎙️ {st.prompt}</p>
      <button className="btn" disabled={busy} onClick={() => void go()}>
        {busy ? (en ? "Listening… (up to 30 seconds)" : "Escuchando… (hasta 30 segundos)") : en ? "🎙️ Retell it in your own words" : "🎙️ Cuéntala con tus palabras"}
      </button>
      {hits && (
        <p aria-live="polite">
          {en ? `You used ${hits.length} of ${st.keys.length} key words: ` : `Has usado ${hits.length} de ${st.keys.length} palabras clave: `}
          {st.keys.map((k) => (
            <span key={k} className={`mk-level ${hits.includes(k) ? "done" : ""}`}>
              {hits.includes(k) ? "✓" : "·"} {k}
            </span>
          ))}
          <span className="muted small"> {en ? "· the phone's estimate. Your own words are fine: it only looks for the key ideas." : "· la estimación del móvil. Tus palabras valen: solo busca las ideas clave."}</span>
        </p>
      )}
    </div>
  );
}

/* ---------- #8 Spell it out loud ---------- */
export function SpellIt({ course }: { course: C }) {
  const en = course === "es";
  const say = useSay(course);
  const list = SPELL[course];
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<string | null>(null);
  const it = list[i % list.length]!;
  const options = useMemo(() => {
    const others = list.filter((x) => x.word !== it.word && x.kind === it.kind).slice(0, 2);
    return [it, ...others].map((x) => x.word).sort();
  }, [i, it, list]);
  const play = async () => {
    for (const l of it.letters) {
      await say(l, 0.8);
      await new Promise((r) => setTimeout(r, 250));
    }
  };
  return (
    <div className="mk-show">
      <ul className="small muted">
        {SPELL_TIPS[course].map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      <p className="muted">{en ? `Listen: someone spells a ${it.kind}. Which one is it?` : `Escucha: alguien deletrea un ${it.kind}. ¿Cuál es?`}</p>
      <button className="btn" onClick={() => void play()}>
        🔊 {en ? "Hear it spelled" : "Escucha cómo se deletrea"}
      </button>
      <div className="mk-point" lang={course}>
        {options.map((o) => (
          <button key={o} className={`mk-opt ${pick && o === it.word ? "ok" : pick === o ? "no" : ""}`} disabled={!!pick} onClick={() => setPick(o)}>
            {o}
          </button>
        ))}
      </div>
      {pick && (
        <>
          <p>
            {pick === it.word ? "✅" : "👉"} {it.word}: <span lang={course}>{it.letters.join(" · ")}</span>
          </p>
          <p className="rl-hint">{en ? "Now spell it back yourself, out loud." : "Ahora deletréalo tú en voz alta."}</p>
          <SayCheck key={i} target={it.letters.join(" ")} lang={course} ui={ui(course)} />
          <Next en={en} onClick={() => (setPick(null), setI(i + 1))} />
        </>
      )}
      <p className="note">{en ? "Practise spelling your own name and email out loud too: nothing you say is kept." : "Practica también tu nombre y tu email en voz alta: no se guarda nada de lo que dices."}</p>
    </div>
  );
}

/* ---------- #9 Message replies ---------- */
export function Messages({ course }: { course: C }) {
  const en = course === "es";
  const say = useSay(course);
  const [i, setI] = useState(0);
  const [show, setShow] = useState(false);
  const m = MESSAGES[course][i % MESSAGES[course].length]!;
  return (
    <div className="mk-show">
      <div className="msg-phone" lang={course}>
        <p className="muted small">{m.from}</p>
        <p className="msg-in">{m.msg}</p>
        {show && <p className="msg-out">{m.reply}</p>}
      </div>
      <p className="rl-hint">👉 {m.hint}</p>
      <p className="muted small">{en ? "Reply out loud, as if it were a voice note." : "Contesta en voz alta, como si fuera un audio."}</p>
      <SayCheck key={i} target={m.reply} lang={course} ui={ui(course)} />
      {show ? (
        <p className="row">
          <button className="linklike small" onClick={() => void say(m.reply)}>
            🔊 {en ? "Hear the reply" : "Escucha la respuesta"}
          </button>
          <Next en={en} onClick={() => (setShow(false), setI(i + 1))} />
        </p>
      ) : (
        <button className="btn ghost small" onClick={() => setShow(true)}>
          {en ? "Show one way to reply" : "Enseña una forma de contestar"}
        </button>
      )}
    </div>
  );
}

/* ---------- #12 "Why" cards ---------- */
export function WhyCards({ course, only }: { course: C; only?: string }) {
  const en = course === "es";
  const say = useSay(course);
  const label = (t: string) => (en ? (TRAP_EN as Record<string, string>)[t] : (TAG_ES as Record<string, string>)[t]) ?? t;
  const cards = Object.entries(WHY[course]).filter(([t]) => !only || t === only);
  return (
    <div className="mk-grid">
      {cards.map(([t, c]) => (
        <section key={t} id={t} className="card">
          <h2>{label(t)}</h2>
          <p>{c.why}</p>
          <ul lang={course}>
            {c.say.map((s) => (
              <li key={s}>
                {s}{" "}
                <button className="linklike small" aria-label="🔊" onClick={() => void say(s)}>
                  🔊
                </button>
              </li>
            ))}
          </ul>
          <SayCheck target={c.say[0]!} lang={course} ui={ui(course)} />
        </section>
      ))}
    </div>
  );
}

/* ---------- #13 Minutes spoken ---------- */
export function MinutesSpoken({ course }: { course: C }) {
  const en = course === "es";
  const [t, setT] = useState<ReturnType<typeof readSpoken> | null>(null);
  useEffect(() => setT(readSpoken(course)), [course]);
  if (!t) return null;
  const mins = Math.round(t.secs / 60);
  const week = Object.entries(t.days)
    .filter(([d]) => Date.now() - new Date(d).getTime() < 7 * 86_400_000)
    .reduce((a, [, s]) => a + s, 0);
  return (
    <div className="card spoken">
      <p className="mk-huge">
        🗣️ {mins < 1 && t.secs > 0 ? "<1" : mins} min
      </p>
      <p>
        {en ? `spoken out loud in Spanish so far · ${Math.round(week / 60)} min this week · ${t.words} words` : `hablados en inglés en voz alta · ${Math.round(week / 60)} min esta semana · ${t.words} palabras`}
      </p>
      <p className="muted small">{en ? "Estimated from the words the phone recognised. Only the total is kept on this phone: never your words or your voice." : "Estimado por las palabras que reconoció el móvil. Solo se guarda el total en este móvil: nunca tus palabras ni tu voz."}</p>
    </div>
  );
}

/* ---------- #15 Pocket phrasebook: one A4 folded into an 8-page booklet ---------- */
export const BOOK_FALLBACK: Record<C, { text: string; meaning: string }[]> = {
  es: [
    { text: "Perdona, ¿cómo?", meaning: "Sorry, what was that?" },
    { text: "Más despacio, por favor.", meaning: "Slower, please." },
    { text: "¿Me pone un café?", meaning: "Could I have a coffee?" },
    { text: "¿Dónde está el baño?", meaning: "Where's the toilet?" },
    { text: "La cuenta, por favor.", meaning: "The bill, please." },
    { text: "¿Cuánto es?", meaning: "How much is it?" },
  ],
  en: [
    { text: "Sorry, could you say that again?", meaning: "Perdona, ¿cómo?" },
    { text: "A bit slower, please.", meaning: "Más despacio, por favor." },
    { text: "Could I have a coffee, please?", meaning: "¿Me pones un café?" },
    { text: "Where's the toilet?", meaning: "¿Dónde está el baño?" },
    { text: "Could I have the bill, please?", meaning: "La cuenta, por favor." },
    { text: "How much is it?", meaning: "¿Cuánto es?" },
  ],
};
/**
 * The 8 panels of a one-sheet zine, in print order (panel 0 is the front cover, 1–6 the inside pages, 7 the back).
 * Top row, printed upside down: pages 5 4 3 2. Bottom row: pages 6 7, the back, the front.
 */
export const ZINE_ORDER = [4, 3, 2, 1, 5, 6, 7, 0];
/** Six inside pages, the phrases spread evenly (one a page for six, four a page for 24). */
export function bookPages(list: { text: string; meaning: string }[]): { text: string; meaning: string }[][] {
  const per = Math.max(1, Math.ceil(list.length / 6));
  return Array.from({ length: 6 }, (_, k) => list.slice(k * per, k * per + per));
}
export function Phrasebook({ course }: { course: C }) {
  const en = course === "es";
  const [mine, setMine] = useState<{ text: string; meaning: string }[] | null>(null);
  useEffect(() => setMine(readMine(course)), [course]);
  if (!mine) return null;
  const list = [...mine, ...BOOK_FALLBACK[course].filter((f) => !mine.some((m) => m.text === f.text))].slice(0, 24);
  const pages = bookPages(list);
  const panels: React.ReactNode[] = [
    <div key="cover" className="zine-cover">
      <p className="mk-huge">📒</p>
      <p className="mk-big">{en ? "My Spanish phrases" : "Mis frases en inglés"}</p>
      <p className="small">Loop Deck</p>
    </div>,
    ...pages.map((p, k) => (
      <ul key={k} className="zine-list" lang={course}>
        {p.map((x) => (
          <li key={x.text}>
            <b>{x.text}</b>
            <br />
            <span className="small">{x.meaning}</span>
          </li>
        ))}
      </ul>
    )),
    <div key="back" className="zine-cover small">
      <p>{en ? "Fold, cut along the middle line, fold into a booklet." : "Dobla, corta por la línea del medio y dóblalo en librito."}</p>
    </div>,
  ];
  return (
    <>
      <p className="noprint">
        {mine.length
          ? en
            ? `${mine.length} of your saved phrases${mine.length < 24 ? ", plus a few starters" : ""}.`
            : `${mine.length} de tus frases guardadas${mine.length < 24 ? ", más unas básicas" : ""}.`
          : en
            ? "You haven't saved any phrases yet (tap ⭐ in a scene), so here are the starters."
            : "Aún no has guardado frases (toca ⭐ en una escena), así que van las básicas."}
      </p>
      <div className="zine" aria-label={en ? "The booklet sheet" : "La hoja del librito"}>
        {ZINE_ORDER.map((k, pos) => (
          <div key={pos} className={`zine-panel ${pos < 4 ? "flip" : ""}`}>
            {panels[k]}
          </div>
        ))}
      </div>
      <p className="note noprint">{en ? "Print on one A4 sheet, landscape. Fold in half three times, cut the middle fold halfway, and fold it into an 8-page booklet." : "Imprime en un A4 apaisado. Dóblalo por la mitad tres veces, corta la mitad del pliegue central y dóblalo en un librito de 8 páginas."}</p>
      <button className="btn noprint" onClick={() => print()}>
        🖨️ {en ? "Print the booklet" : "Imprime el librito"}
      </button>
    </>
  );
}

/* ---------- #16 Weekly can-do diary ---------- */
export const DIARY_KEY = "loopdeck.diary";
const weekId = (d = new Date()) => {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  x.setDate(x.getDate() - ((x.getDay() + 6) % 7));
  return x.toISOString().slice(0, 10);
};
export function Diary({ course }: { course: C }) {
  const en = course === "es";
  const key = `${DIARY_KEY}.${course}`;
  const [all, setAll] = useState<Record<string, number[]> | null>(null);
  const wk = weekId();
  useEffect(() => setAll(get(key, {})), [key]);
  if (!all) return null;
  const now = all[wk] ?? CANDO_WEEK[course].map(() => 0);
  const set = (k: number, v: number) => {
    const next = { ...all, [wk]: now.map((x, i) => (i === k ? v : x)) };
    setAll(next);
    put(key, next);
  };
  const weeks = Object.keys(all).sort().slice(-6);
  const L = en ? ["Not yet", "With help", "Yes", "Easily"] : ["Aún no", "Con ayuda", "Sí", "Con soltura"];
  return (
    <>
      <p className="muted">{en ? `Week of ${wk}. Be honest: it's for you.` : `Semana del ${wk}. Sé sincero: es para ti.`}</p>
      <ol className="diary">
        {CANDO_WEEK[course].map((s, k) => (
          <li key={s}>
            <span>{s}</span>
            <span className="row" role="radiogroup" aria-label={s}>
              {L.map((l, v) => (
                <button key={l} role="radio" aria-checked={now[k] === v} className={`rp-chip small ${now[k] === v ? "on" : ""}`} onClick={() => set(k, v)}>
                  {l}
                </button>
              ))}
            </span>
          </li>
        ))}
      </ol>
      {weeks.length > 1 && (
        <section>
          <h2>{en ? "Your last weeks" : "Tus últimas semanas"}</h2>
          <p className="diary-trend">
            {weeks.map((w) => {
              const s = (all[w] ?? []).reduce((a, b) => a + b, 0);
              return (
                <span key={w} className="diary-bar" style={{ ["--h" as string]: `${(s / (CANDO_WEEK[course].length * 3)) * 100}%` }} title={w}>
                  <span className="small">{w.slice(5)}</span>
                </span>
              );
            })}
          </p>
        </section>
      )}
      <p className="note">{en ? "Your own estimate, kept on this phone. It isn't a certificate or a CEFR level." : "Tu propia estimación, guardada en este móvil. No es un certificado ni un nivel del MCER."}</p>
    </>
  );
}

/* ---------- #17 Milestones ---------- */
export type Milestone = { id: string; icon: string; en: string; es: string; done: boolean };
export function milestones(course: C, d: { answers: number; spokenSecs: number; boss: number; scenesNoHint: number; phrases: number; weeks: number }): Milestone[] {
  return [
    { id: "first", icon: "🌱", en: "First line spoken", es: "Primera frase dicha", done: d.answers >= 1 },
    { id: "100", icon: "💯", en: "100 lines spoken", es: "100 frases dichas", done: d.answers >= 100 },
    { id: "500", icon: "🚀", en: "500 lines spoken", es: "500 frases dichas", done: d.answers >= 500 },
    { id: "10min", icon: "🗣️", en: "10 minutes spoken out loud", es: "10 minutos hablados en voz alta", done: d.spokenSecs >= 600 },
    { id: "60min", icon: "⏱️", en: "An hour spoken out loud", es: "Una hora hablada en voz alta", done: d.spokenSecs >= 3600 },
    { id: "boss", icon: "⚔️", en: "First boss level beaten", es: "Primer nivel final superado", done: d.boss >= 1 },
    { id: "phrases", icon: "⭐", en: "10 phrases saved", es: "10 frases guardadas", done: d.phrases >= 10 },
    { id: "diary", icon: "📓", en: "Can-do diary kept for 3 weeks", es: "Diario de logros 3 semanas", done: d.weeks >= 3 },
  ].map((m) => ({ ...m, done: m.done }));
}
export function Milestones({ course }: { course: C }) {
  const en = course === "es";
  const [ms, setMs] = useState<Milestone[] | null>(null);
  useEffect(() => {
    const boss = Object.keys(get<Record<string, string>>("loopdeck.boss", {})).filter((k) => k.startsWith(`${course}:`)).length;
    setMs(
      milestones(course, {
        answers: tries(course).length,
        spokenSecs: readSpoken(course).secs,
        boss,
        scenesNoHint: 0,
        phrases: readMine(course).length,
        weeks: Object.keys(get(`${DIARY_KEY}.${course}`, {})).length,
      }),
    );
  }, [course]);
  if (!ms) return null;
  return (
    <section>
      <h2>
        🏁 {en ? "Milestones" : "Hitos"} · {ms.filter((m) => m.done).length}/{ms.length}
      </h2>
      <ul className="milestones">
        {ms.map((m) => (
          <li key={m.id} className={m.done ? "done" : ""}>
            <span aria-hidden="true">{m.done ? m.icon : "🔒"}</span> {m[en ? "en" : "es"]}
          </li>
        ))}
      </ul>
    </section>
  );
}
