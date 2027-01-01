"use client";
/**
 * The fourth set (31 Dec), for learners: "next best thing" (#1), the C1 nuance lab (#2), long conversations with a
 * mood meter (#3), interpreting (#4), top words (#5), the debate club (#9), your own decks (#10), phrase packs for
 * newcomers, teens and primary (#11–13), the screen-reader lesson (#14), lesson slides (#16), the weekly progress
 * card (#24) and the big-screen mode (#25). The 🎙️ check listens only on a tap; Loop Deck keeps no recordings of
 * your voice.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { SayCheck } from "@/components/MakePlay";
import { useSay } from "@/components/More2";
import { readMine } from "@/components/LearnerExtras";
import { tries } from "@/lib/traps";
import { dueCards, addCards } from "@/lib/review";
import { readSpoken } from "@/lib/spoken";
import { speak } from "@/lib/audio";
import { sayCheck } from "@/lib/say-check";
import { TRACKS } from "@/content/more-2";
import { WHY } from "@/content/more-3";
import { FRAMES, INTERPRET, MOTIONS, NUANCE, type MoodBranch } from "@/content/more-4";
import { SCENES } from "@/content/real-life";
import { CHANTS } from "@/content/more-2";

type C = "en" | "es";
const ui = (c: C) => (c === "es" ? "en" : "es");
const q = (c: C) => (c === "es" ? "?c=es" : "");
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

/* ---------- #1 Next best thing ---------- */
export type NextIn = { due: number; slips: { tag: string; n: number; avg: number }[]; whyTags: string[]; track?: { id: string; next?: { href: string; label: string } }; bossDone: boolean; answers: number };
export type Next = { href: string; why: { en: string; es: string }; icon: string };
/** The rules, in order: reviews due, a habit tripping you up, your goal track, the stage's boss, then the map. */
export function nextBest(course: C, d: NextIn): Next {
  const Q = q(course);
  if (d.due >= 5) return { href: `/review${Q}`, icon: "🔁", why: { en: `${d.due} lines are due for review: five minutes now saves forgetting them.`, es: `Tienes ${d.due} frases para repasar: cinco minutos ahora y no se te olvidan.` } };
  const slip = d.slips.find((s) => s.n >= 3 && s.avg < 70 && d.whyTags.includes(s.tag));
  if (slip) return { href: `/why${Q}#${slip.tag}`, icon: "💡", why: { en: "One habit keeps tripping you up. Here's why, and three lines to fix it.", es: "Hay un hábito que te hace tropezar. Aquí tienes el porqué y tres frases para corregirlo." } };
  if (d.track?.next) return { href: d.track.next.href, icon: "🧭", why: { en: `Next on your track: ${d.track.next.label}.`, es: `Lo siguiente de tu camino: ${d.track.next.label}.` } };
  if (d.answers >= 40 && !d.bossDone) return { href: `/boss${Q}`, icon: "⚔️", why: { en: "You've done a lot of this stage: try its boss level.", es: "Llevas mucho de esta etapa: prueba su nivel final." } };
  if (d.answers === 0) return { href: `/start${Q}`, icon: "🌱", why: { en: "Start here: a minute to set your goal, then lesson one.", es: "Empieza aquí: un minuto para tu objetivo y luego la primera lección." } };
  return { href: `/map${Q}`, icon: "🗺️", why: { en: "Carry on with the next lesson on your map.", es: "Sigue con la siguiente lección de tu mapa." } };
}
export function NextBest({ course }: { course: C }) {
  const en = course === "es";
  const [n, setN] = useState<Next | null>(null);
  useEffect(() => {
    const m = new Map<string, { n: number; s: number }>();
    for (const t of tries(course)) for (const tag of new Set(t.tags)) {
      const x = m.get(tag) ?? { n: 0, s: 0 };
      m.set(tag, { n: x.n + 1, s: x.s + t.score });
    }
    const slips = [...m].map(([tag, x]) => ({ tag, n: x.n, avg: x.s / x.n })).sort((a, b) => b.n - a.n);
    const done = get<Record<string, string[]>>(`loopdeck.tracks.${course}`, {});
    const tk = TRACKS.find((t) => (done[t.id]?.length ?? 0) > 0 && done[t.id]!.length < t.steps[course].length);
    const step = tk?.steps[course].find((s) => !done[tk.id]!.includes(s.href));
    const boss = Object.keys(get<Record<string, string>>("loopdeck.boss", {})).some((k) => k.startsWith(`${course}:`));
    setN(nextBest(course, { due: dueCards(course).length, slips, whyTags: Object.keys(WHY[course]), track: tk ? { id: tk.id, next: step ? { href: step.href, label: step.label[en ? "en" : "es"] } : undefined } : undefined, bossDone: boss, answers: tries(course).length }));
  }, [course, en]);
  if (!n) return null;
  // 1 Jan (review #6): a quick three minutes, for a short hop; the lesson stops itself at three minutes.
  const quick = /^\/lesson\//.test(n.href) ? `${n.href}${n.href.includes("?") ? "&" : "?"}min=3` : en ? "/review?c=es" : "/review";
  return (
    <>
    <p className="row">
      <a className="rp-chip" href={quick}>
        ⚡ {en ? "Quick 3 min" : "Rápido: 3 min"}
      </a>
    </p>
    <a className="card next-best" href={n.href}>
      <span className="mk-huge" aria-hidden="true">
        {n.icon}
      </span>
      <span>
        <b>{en ? "Your next best thing" : "Lo mejor que puedes hacer ahora"} →</b>
        <br />
        {n.why[en ? "en" : "es"]}
      </span>
    </a>
    </>
  );
}

/* ---------- #2 The C1 nuance lab ---------- */
export function NuanceLab({ course }: { course: C }) {
  const en = course === "es";
  const say = useSay(course);
  const mods = NUANCE[course];
  const [m, setM] = useState(0);
  const [i, setI] = useState(0);
  const [show, setShow] = useState(false);
  const mod = mods[m]!;
  const it = mod.items[i % mod.items.length]!;
  const irony = mod.id === "irony";
  return (
    <div className="mk-show">
      <div className="row mk-modes">
        {mods.map((x, k) => (
          <button key={x.id} className={`rp-chip small ${k === m ? "on" : ""}`} onClick={() => (setM(k), setI(0), setShow(false))}>
            {x.title[en ? "en" : "es"]}
          </button>
        ))}
      </div>
      <p className="muted">{mod.intro}</p>
      <p className="mk-big" lang={course}>
        {irony ? "🎭" : "🔨"} {it.plain}{" "}
        <button className="linklike small" onClick={() => void say(it.plain.replace(/^\(.*?\)\s*/, ""), irony ? 0.75 : 0.92)}>
          🔊
        </button>
      </p>
      {show ? (
        <>
          {!irony && (
            <p className="mk-big" lang={course}>
              🪶 {it.better}{" "}
              <button className="linklike small" onClick={() => void say(it.better)}>
                🔊
              </button>
            </p>
          )}
          <p>{it.why}</p>
          <SayCheck key={`${m}-${i}`} target={it.better} lang={course} ui={ui(course)} />
          <button className="btn small" onClick={() => (setShow(false), setI(i + 1))}>
            {en ? "Next →" : "Siguiente →"}
          </button>
        </>
      ) : (
        <button className="btn ghost small" onClick={() => setShow(true)}>
          {irony ? (en ? "What does it really mean?" : "¿Qué significa de verdad?") : en ? "Try your own, then see a better way" : "Prueba tú y luego mira una forma mejor"}
        </button>
      )}
    </div>
  );
}

/* ---------- #3 Long conversations with a mood meter ---------- */
export function LongRun({ b, course }: { b: MoodBranch; course: C }) {
  const en = course === "es";
  const say = useSay(course);
  const [at, setAt] = useState(b.start);
  const [mood, setMood] = useState(0);
  const [chosen, setChosen] = useState<number | null>(null);
  const node = b.nodes.find((n) => n.id === at)!;
  useEffect(() => {
    void say(node.them);
    setChosen(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [at]);
  const face = mood >= 4 ? "😄" : mood >= 1 ? "🙂" : mood >= -1 ? "😐" : "😠";
  const pct = Math.max(0, Math.min(100, 50 + mood * 8));
  return (
    <div className="rl-step">
      <p className="mood" aria-live="polite">
        <span aria-hidden="true">{face}</span>
        <span className="mood-bar" style={{ ["--w" as string]: `${pct}%` }} />
        <span className="small">{en ? "How they feel" : "Cómo se siente"}</span>
      </p>
      <p className="rl-them" lang={course}>
        🗣️ {node.them}
      </p>
      {node.end ? (
        <>
          <p className="mk-big">🎉 {node.end}</p>
          <button className="btn ghost" onClick={() => (setMood(0), setAt(b.start))}>
            🔁 {en ? "Again: try for a happier ending" : "Otra vez: busca un final más feliz"}
          </button>
        </>
      ) : chosen === null ? (
        <div className="mk-point">
          {node.options!.map((o, k) => (
            <button key={o.you} className="mk-opt" onClick={() => setChosen(k)}>
              👉 {o.hint}
            </button>
          ))}
        </div>
      ) : (
        <>
          <details>
            <summary className="small">{en ? "Show me a way to say it" : "Enséñame cómo decirlo"}</summary>
            <p lang={course}>
              <b>{node.options![chosen]!.you}</b>
            </p>
          </details>
          <SayCheck key={`${at}-${chosen}`} target={node.options![chosen]!.you} lang={course} ui={ui(course)} />
          <button className="btn small" onClick={() => (setMood((x) => x + (b.mood[at]?.[chosen] ?? 0)), setAt(node.options![chosen]!.next))}>
            {en ? "Say it and go on →" : "Dilo y sigue →"}
          </button>
        </>
      )}
    </div>
  );
}

/* ---------- #4 Interpreting ---------- */
export function Interpret({ course }: { course: C }) {
  const en = course === "es";
  const [dir, setDir] = useState<"toTarget" | "toHome">("toTarget");
  const [lvl, setLvl] = useState<"all" | "A2" | "B1" | "B2">("all");
  const [rate, setRate] = useState(0.85);
  const [i, setI] = useState(0);
  const [show, setShow] = useState(false);
  const list = INTERPRET.filter((x) => lvl === "all" || x.level === lvl);
  const it = list[i % list.length]!;
  const home: C = course === "es" ? "en" : "es";
  // toTarget: hear your own language, say it in the one you're learning. toHome: the other way.
  const hearLang = dir === "toTarget" ? home : course;
  const sayLang = dir === "toTarget" ? course : home;
  const hear = it[hearLang];
  const target = it[sayLang];
  const ctl = useRef<AbortController | null>(null);
  const play = () => {
    ctl.current?.abort();
    ctl.current = new AbortController();
    void speak(hear, { lang: hearLang, voice: "a", sex: "f", flavour: "spain", rate, signal: ctl.current.signal }).catch(() => {});
  };
  return (
    <div className="mk-show">
      <div className="row mk-modes">
        <button className={`rp-chip small ${dir === "toTarget" ? "on" : ""}`} onClick={() => setDir("toTarget")}>
          {en ? "English → Spanish" : "Español → inglés"}
        </button>
        <button className={`rp-chip small ${dir === "toHome" ? "on" : ""}`} onClick={() => setDir("toHome")}>
          {en ? "Spanish → English" : "Inglés → español"}
        </button>
        {(["all", "A2", "B1", "B2"] as const).map((l) => (
          <button key={l} className={`rp-chip small ${l === lvl ? "on" : ""}`} onClick={() => (setLvl(l), setI(0))}>
            {l === "all" ? (en ? "All" : "Todos") : l}
          </button>
        ))}
      </div>
      <p className="muted">{en ? "Hear it, then say it in the other language straight away, like an interpreter. Each one you get right speeds the voice up a little." : "Escúchalo y dilo en el otro idioma enseguida, como un intérprete. Cada acierto acelera un poco la voz."}</p>
      <button className="btn" onClick={play}>
        🔊 {en ? "Hear it" : "Escúchalo"} <span className="small">· {Math.round(rate * 100)}%</span>
      </button>
      <SayCheck
        key={`${dir}-${i}`}
        target={target}
        lang={sayLang}
        ui={ui(course)}
        onScore={(n) => {
          if (n >= 75) setRate((r) => Math.min(1.25, r + 0.05));
        }}
      />
      {show ? (
        <>
          <p lang={hearLang} className="muted">
            {hear}
          </p>
          <p lang={sayLang} className="mk-big">
            ✅ {target}
          </p>
          <button className="btn small" onClick={() => (setShow(false), setI(i + 1))}>
            {en ? "Next →" : "Siguiente →"}
          </button>
        </>
      ) : (
        <button className="btn ghost small" onClick={() => setShow(true)}>
          {en ? "Show both" : "Enseña las dos"}
        </button>
      )}
    </div>
  );
}

/* ---------- #5 Top words: practise a set of 100 as spoken lines ---------- */
export function WordSet({ course, words }: { course: C; words: { w: string; n: number; line: string }[] }) {
  const en = course === "es";
  const say = useSay(course);
  const [added, setAdded] = useState(false);
  return (
    <>
      <p className="row noprint">
        <button
          className="btn"
          disabled={added}
          onClick={() => {
            addCards(words.slice(0, 50).map((x) => ({ course, prompt: en ? `Say a line with «${x.w}»` : `Di una frase con «${x.w}»`, model: x.line, from: en ? "Top words" : "Palabras más usadas", href: `/words${q(course)}`, src: "quick" as const })));
            setAdded(true);
          }}
        >
          🔁 {added ? (en ? "Added to your review" : "Añadidas a tu repaso") : en ? "Add the first 50 to my review" : "Añade las 50 primeras a mi repaso"}
        </button>
      </p>
      <ol className="words">
        {words.map((x) => (
          <li key={x.w}>
            <b lang={course}>{x.w}</b> <span className="muted small">×{x.n}</span>
            <br />
            <span lang={course}>{x.line}</span>{" "}
            <button className="linklike small" aria-label="🔊" onClick={() => void say(x.line)}>
              🔊
            </button>
          </li>
        ))}
      </ol>
    </>
  );
}

/* ---------- #9 Debate club ---------- */
export function Debate({ course }: { course: C }) {
  const en = course === "es";
  const say = useSay(course);
  const [m, setM] = useState(0);
  const [side, setSide] = useState<"for" | "against">("for");
  const [turn, setTurn] = useState(-1);
  const [left, setLeft] = useState(0);
  const [secs, setSecs] = useState(60);
  const turns = ["A", "B", "A", "B"];
  useEffect(() => {
    if (turn < 0 || left <= 0) return;
    const t = setTimeout(() => setLeft((x) => x - 1), 1000);
    return () => clearTimeout(t);
  }, [left, turn]);
  const motion = MOTIONS[course][m % MOTIONS[course].length]!;
  const stage = FRAMES[course][Math.max(0, Math.min(3, turn))]!;
  return (
    <div className="mk-show">
      <p className="mk-big" lang={course}>
        🎤 {motion}{" "}
        <button className="linklike small" onClick={() => void say(motion)}>
          🔊
        </button>
      </p>
      <p className="row">
        <button className="btn ghost small" onClick={() => (setM(m + 1), setTurn(-1))}>
          🔀 {en ? "Another motion" : "Otro tema"}
        </button>
        <button className={`rp-chip small ${side === "for" ? "on" : ""}`} onClick={() => setSide("for")}>
          👍 {en ? "I'm for" : "A favor"}
        </button>
        <button className={`rp-chip small ${side === "against" ? "on" : ""}`} onClick={() => setSide("against")}>
          👎 {en ? "I'm against" : "En contra"}
        </button>
        <label className="small">
          {en ? "Turn" : "Turno"} {secs}s <input type="range" min={30} max={120} step={15} value={secs} onChange={(e) => setSecs(Number(e.target.value))} />
        </label>
      </p>
      {turn < 0 ? (
        <>
          <p className="muted">{en ? "In pairs: A opens, B answers back, A rebuts, B closes. Use the frames on screen. Solo? Play both sides." : "Por parejas: A abre, B contesta, A rebate, B cierra. Usa las frases de la pantalla. ¿Solo? Haz los dos papeles."}</p>
          <button className="btn" onClick={() => (setTurn(0), setLeft(secs))}>
            ▶ {en ? "Start the debate" : "Empieza el debate"}
          </button>
        </>
      ) : turn < 4 ? (
        <>
          <p className="gym-timer">
            {en ? "Speaker" : "Habla"} {turns[turn]} · {stage.stage[en ? "en" : "es"]} · ⏱️ {left}s
          </p>
          <ul className="frames" lang={course}>
            {stage.lines.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
          <button className="btn small" onClick={() => (setTurn(turn + 1), setLeft(secs))}>
            {en ? "Next speaker →" : "Siguiente →"}
          </button>
        </>
      ) : (
        <>
          <p className="mk-big">🏁 {en ? "Done. Vote: who argued better, and why?" : "Terminado. Votad: ¿quién argumentó mejor y por qué?"}</p>
          <button className="btn ghost" onClick={() => setTurn(-1)}>
            🔁 {en ? "Swap sides and go again" : "Cambiad de lado y otra vez"}
          </button>
        </>
      )}
    </div>
  );
}

/* ---------- #10 Your own decks ---------- */
export const DECKS_KEY = "loopdeck.decks";
export type Deck = { id: string; name: string; course: C; lines: { text: string; meaning: string }[] };
export function readDecks(course: C): Deck[] {
  return get<Deck[]>(DECKS_KEY, []).filter((d) => d.course === course);
}
export function MyDecks({ course }: { course: C }) {
  const en = course === "es";
  const say = useSay(course);
  const [all, setAll] = useState<Deck[] | null>(null);
  const [open, setOpen] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [meaning, setMeaning] = useState("");
  const [drill, setDrill] = useState(-1);
  useEffect(() => setAll(get<Deck[]>(DECKS_KEY, [])), []);
  if (!all) return null;
  const save = (d: Deck[]) => (setAll(d), put(DECKS_KEY, d));
  const mine = all.filter((d) => d.course === course);
  const deck = mine.find((d) => d.id === open);
  return (
    <>
      <form
        className="row noprint"
        onSubmit={(e) => {
          e.preventDefault();
          if (!name.trim()) return;
          const id = `${Date.now()}`;
          save([...all, { id, name: name.trim().slice(0, 40), course, lines: [] }]);
          setOpen(id);
          setName("");
        }}
      >
        <label>
          {en ? "New deck" : "Nueva baraja"} <input value={name} maxLength={40} onChange={(e) => setName(e.target.value)} placeholder={en ? "e.g. My job" : "p. ej. Mi trabajo"} />
        </label>
        <button className="btn small">＋ {en ? "Make it" : "Crear"}</button>
      </form>
      <p className="row">
        {mine.map((d) => (
          <button key={d.id} className={`rp-chip small ${d.id === open ? "on" : ""}`} onClick={() => (setOpen(d.id), setDrill(-1))}>
            📇 {d.name} · {d.lines.length}
          </button>
        ))}
        {mine.length === 0 && <span className="muted">{en ? "No decks yet. Make one for your job, your hobby, your family." : "Aún no hay barajas. Haz una para tu trabajo, tu afición o tu familia."}</span>}
      </p>
      {deck && (
        <section className="card">
          <h2>📇 {deck.name}</h2>
          {drill < 0 ? (
            <>
              <form
                className="log-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!text.trim()) return;
                  save(all.map((d) => (d.id === deck.id ? { ...d, lines: [...d.lines, { text: text.trim().slice(0, 140), meaning: meaning.trim().slice(0, 140) }].slice(0, 100) } : d)));
                  setText("");
                  setMeaning("");
                }}
              >
                <label>
                  {en ? "Phrase in Spanish" : "Frase en inglés"} <input value={text} onChange={(e) => setText(e.target.value)} maxLength={140} lang={course} required />
                </label>
                <label>
                  {en ? "What it means (optional)" : "Qué significa (opcional)"} <input value={meaning} onChange={(e) => setMeaning(e.target.value)} maxLength={140} />
                </label>
                <button className="btn small">{en ? "Add" : "Añadir"}</button>
              </form>
              <ul className="mine-list">
                {deck.lines.map((l, k) => (
                  <li key={k} className="row">
                    <span lang={course}>
                      <b>{l.text}</b> {l.meaning && <span className="muted small">· {l.meaning}</span>}
                    </span>
                    <button className="linklike small" aria-label="🔊" onClick={() => void say(l.text)}>
                      🔊
                    </button>
                    <button className="linklike small" aria-label={en ? "Remove" : "Quitar"} onClick={() => save(all.map((d) => (d.id === deck.id ? { ...d, lines: d.lines.filter((_, j) => j !== k) } : d)))}>
                      ✕
                    </button>
                  </li>
                ))}
              </ul>
              <p className="row">
                <button className="btn" disabled={!deck.lines.length} onClick={() => setDrill(0)}>
                  🎙️ {en ? "Drill this deck" : "Practica esta baraja"}
                </button>
                <button
                  className="btn ghost small"
                  disabled={!deck.lines.length}
                  onClick={() => addCards(deck.lines.map((l) => ({ course, prompt: l.meaning || l.text, model: l.text, from: deck.name, href: `/decks${q(course)}`, src: "quick" as const })))}
                >
                  🔁 {en ? "Add to my review" : "Añadir a mi repaso"}
                </button>
                <button className="linklike small" onClick={() => (save(all.filter((d) => d.id !== deck.id)), setOpen(null))}>
                  🗑️ {en ? "Delete deck" : "Borrar baraja"}
                </button>
              </p>
            </>
          ) : drill < deck.lines.length ? (
            <div className="mk-show">
              <p className="muted small">
                {drill + 1}/{deck.lines.length}
              </p>
              <p className="mk-big">{deck.lines[drill]!.meaning || "🔊"}</p>
              <button className="btn ghost small" onClick={() => void say(deck.lines[drill]!.text)}>
                🔊 {en ? "Hear it" : "Escúchala"}
              </button>
              <SayCheck key={drill} target={deck.lines[drill]!.text} lang={course} ui={ui(course)} />
              <button className="btn small" onClick={() => setDrill(drill + 1)}>
                {en ? "Next →" : "Siguiente →"}
              </button>
            </div>
          ) : (
            <p>
              🎉 {en ? "Deck done." : "Baraja terminada."}{" "}
              <button className="linklike" onClick={() => setDrill(-1)}>
                {en ? "Back to the deck" : "Volver a la baraja"}
              </button>
            </p>
          )}
        </section>
      )}
      <p className="note">{en ? "Your decks stay on this phone. The voice is your phone's, so check spelling: it reads exactly what you type." : "Tus barajas se quedan en este móvil. La voz es la de tu móvil: revisa la ortografía, lee exactamente lo que escribes."}</p>
    </>
  );
}

/* ---------- Phrase packs (newcomers, teens) ---------- */
export function PhraseGroups({ course, groups }: { course: C; groups: { head: string; lines: [string, string][] }[] }) {
  const say = useSay(course);
  return (
    <div className="mk-grid">
      {groups.map((g) => (
        <section key={g.head} className="card">
          <h2>{g.head}</h2>
          <ul lang={course}>
            {g.lines.map(([s, m]) => (
              <li key={s}>
                <b>{s}</b>{" "}
                <button className="linklike small" aria-label="🔊" onClick={() => void say(s)}>
                  🔊
                </button>{" "}
                <span className="muted small">· {m}</span>
              </li>
            ))}
          </ul>
          <SayCheck target={g.lines[0]![0]} lang={course} ui={ui(course)} />
        </section>
      ))}
    </div>
  );
}

/* ---------- #14 Screen-reader lesson: audio only, keyboard only ---------- */
export function AudioLesson({ course, lines, title }: { course: C; lines: string[]; title: string }) {
  const en = course === "es";
  const [i, setI] = useState(0);
  const [msg, setMsg] = useState(en ? "Press Space to hear the line." : "Pulsa Espacio para oír la frase.");
  const ctl = useRef<AbortController | null>(null);
  const line = lines[i];
  const hear = useCallback(
    (rate = 0.9) => {
      if (!line) return;
      ctl.current?.abort();
      ctl.current = new AbortController();
      void speak(line, { lang: course, voice: "a", sex: "f", flavour: "spain", rate, signal: ctl.current.signal }).catch(() => {});
    },
    [line, course],
  );
  const check = useCallback(async () => {
    if (!line) return;
    setMsg(en ? "Listening. Say the line now." : "Escuchando. Di la frase ahora.");
    try {
      const r = await sayCheck(line, course, { signal: new AbortController().signal });
      setMsg(en ? `About ${Math.round(r.share * 100)} percent of the words, the phone's estimate. Press N for the next line, or Enter to try again.` : `Más o menos un ${Math.round(r.share * 100)} por ciento de las palabras, la estimación del móvil. Pulsa N para la siguiente o Intro para repetir.`);
    } catch {
      setMsg(en ? "The microphone isn't available. Press N to go on." : "El micrófono no está disponible. Pulsa N para seguir.");
    }
  }, [line, course, en]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest("input, textarea, select")) return;
      if (e.key === " ") (e.preventDefault(), hear());
      else if (e.key === "s" || e.key === "S") hear(0.65);
      else if (e.key === "Enter") (e.preventDefault(), void check());
      else if (e.key === "n" || e.key === "N") {
        setI((x) => Math.min(lines.length, x + 1));
        setMsg(en ? "Next line. Press Space to hear it." : "Siguiente frase. Pulsa Espacio para oírla.");
      } else if (e.key === "p" || e.key === "P") setI((x) => Math.max(0, x - 1));
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [hear, check, lines.length, en]);
  return (
    <section aria-label={title}>
      <p>{en ? "Keys: Space hears the line · S hears it slowly · Enter checks you saying it · N next · P previous." : "Teclas: Espacio oye la frase · S la oye despacio · Intro comprueba cómo la dices · N siguiente · P anterior."}</p>
      <p role="status" aria-live="assertive" className="mk-big">
        {i >= lines.length ? (en ? "Lesson finished. Well done." : "Lección terminada. Muy bien.") : `${i + 1} / ${lines.length}. ${msg}`}
      </p>
      <p className="row">
        <button className="btn" onClick={() => hear()}>
          {en ? "Hear (Space)" : "Oír (Espacio)"}
        </button>
        <button className="btn ghost" onClick={() => void check()}>
          {en ? "Check me (Enter)" : "Comprobar (Intro)"}
        </button>
        <button className="btn ghost" onClick={() => setI((x) => Math.min(lines.length, x + 1))}>
          {en ? "Next (N)" : "Siguiente (N)"}
        </button>
      </p>
      <details>
        <summary>{en ? "Show the line as text" : "Ver la frase en texto"}</summary>
        <p lang={course}>{line}</p>
      </details>
    </section>
  );
}

/* ---------- #16 Lesson slides ---------- */
export function Slides({ course, lines, title }: { course: C; lines: string[]; title: string }) {
  const en = course === "es";
  const say = useSay(course);
  const [i, setI] = useState(0);
  const n = lines.length + 2;
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "PageDown") setI((x) => Math.min(n - 1, x + 1));
      if (e.key === "ArrowLeft" || e.key === "PageUp") setI((x) => Math.max(0, x - 1));
      if (e.key === "a" || e.key === "A") {
        const l = lines[i - 1];
        if (l) void say(l);
      }
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [i, n, lines, say]);
  return (
    <div className="slides">
      <div className="slide" aria-live="polite">
        {i === 0 ? (
          <div>
            <p className="slide-kicker">Loop Deck</p>
            <h2 className="slide-title">{title}</h2>
            <p>{en ? `${lines.length} lines · say each one out loud` : `${lines.length} frases · di cada una en voz alta`}</p>
          </div>
        ) : i === n - 1 ? (
          <div>
            <h2 className="slide-title">🏁 {en ? "Seat check" : "Por puestos"}</h2>
            <p>{en ? "Cold call by number: each seat says one line from memory." : "Por número: cada puesto dice una frase de memoria."}</p>
          </div>
        ) : (
          <div>
            <p className="slide-kicker">
              {i}/{lines.length}
            </p>
            <p className="slide-line" lang={course}>
              {lines[i - 1]}
            </p>
            <button className="btn" onClick={() => void say(lines[i - 1]!)}>
              🔊 {en ? "Hear it (A)" : "Escúchala (A)"}
            </button>
          </div>
        )}
      </div>
      <p className="row noprint">
        <button className="btn ghost small" onClick={() => setI(Math.max(0, i - 1))}>
          ←
        </button>
        <button className="btn ghost small" onClick={() => setI(Math.min(n - 1, i + 1))}>
          →
        </button>
        <button className="btn ghost small" onClick={() => void document.documentElement.requestFullscreen?.().catch(() => {})}>
          ⛶ {en ? "Full screen" : "Pantalla completa"}
        </button>
        <span className="muted small">{en ? "Arrow keys or a clicker move the slides." : "Las flechas o un mando pasan las diapositivas."}</span>
      </p>
    </div>
  );
}

/* ---------- #24 The weekly progress card (an image, no names) ---------- */
export function weekStats(course: C, now = Date.now()) {
  const week = tries(course).filter((t) => now - Date.parse(t.at) < 7 * 86_400_000).length;
  const sp = readSpoken(course);
  const mins = Object.entries(sp.days)
    .filter(([d]) => now - new Date(d).getTime() < 7 * 86_400_000)
    .reduce((a, [, s]) => a + s, 0);
  return { lines: week, mins: Math.round(mins / 60), phrases: readMine(course).length };
}
export function ProgressCard({ course }: { course: C }) {
  const en = course === "es";
  const ref = useRef<HTMLCanvasElement>(null);
  const [url, setUrl] = useState("");
  useEffect(() => {
    const s = weekStats(course);
    const c = ref.current;
    if (!c) return;
    const g = c.getContext("2d");
    if (!g) return;
    c.width = 1080;
    c.height = 1080;
    const grad = g.createLinearGradient(0, 0, 1080, 1080);
    grad.addColorStop(0, "#1b1640");
    grad.addColorStop(1, "#4b2fb3");
    g.fillStyle = grad;
    g.fillRect(0, 0, 1080, 1080);
    g.fillStyle = "#fff";
    g.font = "700 64px system-ui, sans-serif";
    g.fillText(en ? "My week in Spanish" : "Mi semana en inglés", 80, 180);
    const rows: [string, string][] = [
      [`${s.mins}`, en ? "minutes spoken out loud" : "minutos hablando en voz alta"],
      [`${s.lines}`, en ? "lines said" : "frases dichas"],
      [`${s.phrases}`, en ? "phrases saved" : "frases guardadas"],
    ];
    rows.forEach(([n, l], k) => {
      g.font = "800 150px system-ui, sans-serif";
      g.fillText(n, 80, 400 + k * 210);
      const w = g.measureText(n).width;
      g.font = "500 46px system-ui, sans-serif";
      g.fillText(l, 80 + w + 36, 400 + k * 210);
    });
    g.font = "500 36px system-ui, sans-serif";
    g.fillStyle = "#d8ccff";
    g.fillText("Loop Deck", 80, 1000);
    setUrl(c.toDataURL("image/png"));
  }, [course, en]);
  return (
    <>
      <canvas ref={ref} className="progress-card" aria-label={en ? "Your weekly progress card" : "Tu tarjeta de progreso semanal"} role="img" />
      <p className="row">
        {url && (
          <a className="btn" download={en ? "my-week-in-spanish.png" : "mi-semana-en-ingles.png"} href={url}>
            ⬇️ {en ? "Save the picture" : "Guarda la imagen"}
          </a>
        )}
      </p>
      <p className="note">{en ? "Numbers only: no name, no photo, no words you said. Made on this phone; share it if you like." : "Solo números: sin nombre, sin foto, sin lo que dijiste. Se hace en este móvil; compártela si quieres."}</p>
    </>
  );
}

/* ---------- #25 Big-screen mode ---------- */
export function BigScreen({ course }: { course: C }) {
  const en = course === "es";
  const say = useSay(course);
  const items = useMemo(
    () => [
      ...SCENES[course].slice(0, 8).flatMap((s) => s.steps.slice(0, 3).map((st) => ({ head: `${s.icon} ${s.title[en ? "en" : "es"]}`, line: st.you }))),
      ...CHANTS[course].flatMap((c) => c.lines.map((l) => ({ head: `🥁 ${c.title}`, line: l }))),
    ],
    [course, en],
  );
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(false);
  const it = items[i % items.length]!;
  useEffect(() => {
    if (!auto) return;
    let stop = false;
    void (async () => {
      await say(it.line, 0.85);
      await new Promise((r) => setTimeout(r, 3500));
      if (!stop) setI((x) => x + 1);
    })();
    return () => {
      stop = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [auto, i]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") setI((x) => x + 1);
      if (e.key === "ArrowLeft") setI((x) => Math.max(0, x - 1));
      if (e.key === "Enter" || e.key === " ") setAuto((a) => !a);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);
  return (
    <div className="tv">
      <p className="tv-head">{it.head}</p>
      <p className="tv-line" lang={course}>
        {it.line}
      </p>
      <p className="row">
        <button className="btn" onClick={() => setAuto((a) => !a)}>
          {auto ? "⏸" : "▶"} {auto ? (en ? "Pause" : "Pausa") : en ? "Play: say each one back" : "Reproducir: repite cada una"}
        </button>
        <button className="btn ghost" onClick={() => void say(it.line)}>
          🔊
        </button>
        <button className="btn ghost" onClick={() => setI(i + 1)}>
          →
        </button>
        <button className="btn ghost small" onClick={() => void document.documentElement.requestFullscreen?.().catch(() => {})}>
          ⛶
        </button>
      </p>
      <p className="muted small">{en ? "On a TV: open this page in the TV's browser, or cast your laptop. Remote arrows move on; OK plays or pauses." : "En una tele: abre esta página en el navegador de la tele o comparte el portátil. Las flechas del mando avanzan; OK reproduce o pausa."}</p>
    </div>
  );
}
