"use client";
import "@/styles/feat-gc.css";
/**
 * GCSE Spanish speaking and listening practice (19 Dec). Four parts in the shapes of the test (role-play, reading
 * aloud then unseen questions, a picture then unseen questions, listening with dictation), then a practice report
 * with the next practice built from the weakest area. Words only: no recording at all in this part of the app (it's
 * for pupils), nothing sent anywhere, no AI. The report is an estimate, never a mark.
 */
import { useEffect, useRef, useState } from "react";
import { THEMES, theme as themeOf, type Tier } from "@/content/gcse";
import { GCSE_KEY, band, features, missing, photoChecklist, proof, readCaught, report, roleOk, soundsIn, weakest, type Criterion, type Part, type Result } from "@/lib/gcse";
import { modelHits } from "@/lib/talk";
import { markDictation } from "@/lib/dictation";
import { canRecognise, listen, micReason, primeMic, releaseMic } from "@/lib/listen";
import { speak, ding } from "@/lib/audio";
import { markLab } from "@/lib/lab-progress";
import GcseScene from "./GcseScene";

const PARTS: { id: Part; label: string }[] = [
  { id: "role", label: "1 · Role-play" },
  { id: "read", label: "2 · Reading aloud" },
  { id: "photo", label: "3 · Picture card" },
  { id: "listen", label: "4 · Listening" },
];
const CRIT: Record<Criterion["id"], string> = {
  message: "Getting the message across",
  range: "Saying more: when, why, what you think",
  going: "Keeping going on questions you haven't seen",
  reading: "Reading aloud: words the phone caught",
  listening: "Listening and dictation",
};
const BAND = { start: "Getting going", solid: "Solid", strong: "Strong" };
const SHORT: Record<Criterion["id"], string> = { message: "getting your message across", range: "saying when, why and what you think", going: "keeping going on new questions", reading: "reading aloud", listening: "listening and dictation" };
const FIX: Record<"past" | "future" | "opinion" | "why" | "join", string> = {
  past: "Say what happened: «ayer fui…», «el fin de semana pasado vimos…», «el año pasado visité…».",
  future: "Say what's coming: «voy a…», «el año que viene me gustaría…», «cuando termine el insti…».",
  opinion: "Say what you think: «creo que…», «para mí…», «me encanta… / no me gusta nada…».",
  why: "Give a reason every time: «…porque es divertido», «…ya que…».",
  join: "Join your ideas: «y», «pero», «también», «además», «luego».",
};
/** A three-minute drill for the area to fix (Gemini's "next session" idea, in plain words). */
const DRILL: Record<Criterion["id"], string[]> = {
  message: ["Read each task twice, then answer in one full sentence.", "For each answer: who, where, doing what, and one opinion.", "Redo the role-play with a new theme and aim for every task ✓."],
  range: ["Past: «Ayer fui a… y comí…». Now: «Normalmente prefiero… porque…». Next: «El fin de semana que viene voy a…».", "Put one «porque…» in every answer.", "Join two ideas with «y», «pero» or «además»."],
  going: ["Answer for 30 seconds without stopping for more than two.", "Buy thinking time: «A ver…», «Es una buena pregunta…».", "Ask back: «¿Y tú?» or «¿Y usted?»: it keeps the conversation alive."],
  reading: ["Hear the text read, then read it straight after, one sentence at a time.", "Practise the sounds in the list until each feels easy.", "Read it again and watch more words light up."],
  listening: ["Play the recording once just for the gist; then once for numbers, times and «no».", "Do the dictation at 🐢 slower, then at normal speed.", "Check the little marks on every word you write."],
};
const REPAIR = ["¿Puede repetir la pregunta, por favor?", "A ver… es una buena pregunta.", "Pues… no estoy seguro, pero creo que…", "¿Cómo se dice… en español?"];

/** A fixed shuffle so the right answer isn't always first (the same order every time for the same question). */
const order = (n: number, seed: string) => {
  let h = 0;
  for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return Array.from({ length: n }, (_, i) => i).sort((a, b) => ((a * 7 + h) % 11) - ((b * 7 + h) % 11));
};

type Ask = { prompt: string; target: number; check?: (t: string) => boolean; model?: string; showPrompt?: boolean };

/** One spoken answer: the examiner says it, the phone listens (or you type), and the answer comes back. */
type Tick = { full: boolean; why: boolean; spanish: boolean };
const NO_TICK: Tick = { full: false, why: false, spanish: false };

function Answer({ q, onDone, rec, compact = false, n, of, onNext, parentEn, tick, onTick }: { q: Ask; onDone: (text: string) => void; rec: boolean; compact?: boolean; n?: number; of?: number; onNext?: () => void; parentEn?: string; tick?: Tick; onTick?: (t: Tick) => void }) {
  const [state, setState] = useState<"" | "asking" | "listening" | "done">("");
  const [heard, setHeard] = useState("");
  const [typed, setTyped] = useState("");
  const [err, setErr] = useState("");
  const [seen, setSeen] = useState(!!q.showPrompt);
  const [slow, setSlow] = useState(true);
  const [showModel, setShowModel] = useState(false);
  const [secs, setSecs] = useState(0);
  const [typing, setTyping] = useState(!rec);
  const [open, setOpen] = useState(false);
  const ctl = useRef<AbortController | null>(null);
  useEffect(() => () => ctl.current?.abort(), []);
  // How long you've been answering: a gentle pace cue, not a limit.
  useEffect(() => {
    if (state !== "listening") return;
    setSecs(0);
    const iv = setInterval(() => setSecs((x) => x + 1), 1000);
    return () => clearInterval(iv);
  }, [state]);
  const replay = () => {
    if (state === "listening" || state === "asking") return;
    void speak(q.prompt, { lang: "es", voice: "b", flavour: "spain", rate: slow ? 0.85 : 1, signal: new AbortController().signal }).catch(() => {});
  };

  const ask = async () => {
    ctl.current?.abort();
    const ac = new AbortController();
    ctl.current = ac;
    setErr("");
    setHeard("");
    setShowModel(false);
    setState("asking");
    await speak(q.prompt, { lang: "es", voice: "b", flavour: "spain", rate: slow ? 0.85 : 1, signal: ac.signal }).catch(() => {});
    if (ac.signal.aborted) return;
    if (!rec) return setState("");
    setState("listening");
    void primeMic();
    let text = "";
    try {
      const h = await listen({ ms: 6000 + q.target * 900, signal: ac.signal, lang: "es-ES", expect: q.target, onWords: (w) => setHeard(w) });
      if (ac.signal.aborted) return;
      if (h.error && ["not-allowed", "service-not-allowed", "audio-capture", "network"].includes(h.error)) setErr(micReason(h.error, "en"));
      text = (h.text || "").trim();
    } catch {
      if (!ac.signal.aborted) setErr(micReason("not-allowed", "en"));
    } finally {
      releaseMic();
    }
    setHeard(text);
    setState(text ? "done" : "");
    if (text) finish(text);
  };
  const finish = (text: string) => {
    setState("done");
    if (!q.check || q.check(text)) ding();
    onDone(text);
  };
  const ok = heard && q.check ? q.check(heard) : null;

  // An earlier turn, once answered, folds to one line (tap to open it again).
  if (compact && state === "done" && heard && !open) {
    const f = features(heard);
    const p = proof(heard);
    return (
      <button className="gc-answer gc-folded" onClick={() => setOpen(true)}>
        <span>✓ {n ? `Question ${n}${of ? ` of ${of}` : ""}` : "Answered"}</span>
        <span>{f.words} words</span>
        {p.why && <span lang="es">«{p.why}»</span>}
        {(p.past || p.future) && <span lang="es">«{p.past || p.future}»</span>}
        <span className="gc-open">Open ▾</span>
      </button>
    );
  }

  return (
    <div className={`gc-answer ${state}`}>
      {n && of && <span className="gc-turn">Question {n} of {of}</span>}
      {parentEn && (
        <div className="gc-crib">
          <span className="gc-crib-en">
            👪 <b>In English:</b> {parentEn}
          </span>
          <span className="gc-crib-ticks" role="group" aria-label="Ticked by the grown-up helping">
            {(
              [
                ["full", "A full sentence"],
                ["why", "Said «porque»"],
                ["spanish", "Stayed in Spanish"],
              ] as const
            ).map(([k, label]) => {
              const t = tick ?? NO_TICK;
              return (
                <label key={k} className={t[k] ? "on" : ""}>
                  <input type="checkbox" checked={t[k]} onChange={(e) => onTick?.({ ...t, [k]: e.target.checked })} />
                  {label}
                </label>
              );
            })}
          </span>
        </div>
      )}
      <div className="row">
        {state === "done" && onNext ? (
          <>
            <button className="btn gc-go" onClick={onNext}>
              Next question →
            </button>
            <button className="btn ghost" onClick={() => void ask()}>
              🔁 Answer again
            </button>
          </>
        ) : (
          <button className={`btn ${state === "done" ? "ghost" : "gc-go"}`} onClick={() => void ask()} disabled={state === "asking" || state === "listening"}>
            {state === "asking" ? "🔊 Listen…" : state === "listening" ? "🎙️ Your turn…" : state === "done" ? "🔁 Answer again" : rec ? "🎤 Hear the question, then answer" : "▶ Hear the question"}
          </button>
        )}
        <button className="btn ghost" onClick={replay} disabled={state === "asking" || state === "listening"}>
          🔁 Replay the question
        </button>
        <button className="btn ghost" aria-pressed={slow} onClick={() => setSlow((v) => !v)}>
          {slow ? "🐢 Speed 0.85×" : "🗣️ Speed 1.0×"}
        </button>
        {state === "listening" && <span className="gc-timer">⏱️ {secs}s</span>}
        {!seen && state !== "done" && (
          <button className="btn ghost" onClick={() => setSeen(true)}>
            👀 Stuck? Show the question
          </button>
        )}
        {rec && !typing && (
          <button className="btn ghost" onClick={() => setTyping(true)}>
            ⌨️ Type instead
          </button>
        )}
      </div>
      {(seen || state === "done") && (
        <p className="gc-q" lang="es">
          {q.prompt}
        </p>
      )}
      {state === "listening" && <p className="gc-live">🎙️ {heard ? `“${heard}”` : "Listening…"}</p>}
      {state === "done" && heard && (
        <p className={`gc-heard ${ok === false ? "miss" : ok ? "hit" : ""}`} lang="es">
          {ok === false ? "⚠️ " : ok ? "✅ " : ""}
          <small>Heard:</small> “{heard}”
        </p>
      )}
      {state === "done" && heard && (() => {
        const f = features(heard);
        const p = proof(heard);
        return (
          <p className="gc-chips">
            <span className={f.words >= q.target ? "on" : ""}>
              {f.words} words{f.words >= q.target ? " ✓" : ` · aim for ${q.target}+`}
            </span>
            {(f.past || f.future) && <span className="on">🕒 when ✓ <i lang="es">{p.past || p.future}</i></span>}
            {f.why && <span className="on">💬 why ✓ <i lang="es">{p.why}</i></span>}
            {f.opinion && <span className="on">🙋 what you think ✓ <i lang="es">{p.opinion}</i></span>}
            {f.join && <span className="on">🔗 joined up ✓ <i lang="es">{p.join}</i></span>}
            {f.askBack && <span className="on">↩️ asked back ✓ <i lang="es">{p.askBack}</i></span>}
          </p>
        );
      })()}
      {state === "done" && q.model && !showModel && (
        <button className="btn ghost gc-reveal" onClick={() => setShowModel(true)}>
          💡 Check: show one way to do it
        </button>
      )}
      {showModel && q.model && (
        <p className="note">
          One way to do it: <b lang="es">{q.model}</b>{" "}
          <button className="btn ghost gc-hearmodel" onClick={() => void speak(q.model!, { lang: "es", voice: "b", flavour: "spain", rate: slow ? 0.85 : 1, signal: new AbortController().signal }).catch(() => {})}>
            🔊 Hear it
          </button>
        </p>
      )}
      {err && <p className="note">{err}</p>}
      {typing && (
      <form
        className="dg-type"
        onSubmit={(e) => {
          e.preventDefault();
          if (!typed.trim()) return;
          setHeard(typed.trim());
          finish(typed.trim());
          setTyped("");
        }}
      >
        <input value={typed} onChange={(e) => setTyped(e.target.value)} placeholder="Type your answer in Spanish" aria-label="Type your answer" lang="es" autoFocus={rec} />
        <button className="btn ghost" disabled={!typed.trim()}>
          Send
        </button>
      </form>
      )}
    </div>
  );
}

export default function GcsePractice() {
  const [tier, setTier] = useState<Tier>("F");
  const [themeId, setThemeId] = useState(THEMES[0]!.id);
  const [part, setPart] = useState<Part | "report">("role");
  const [res, setRes] = useState<Result>({ tier: "F", theme: THEMES[0]!.id });
  const [k, setK] = useState(0); // step inside a part
  const [answers, setAnswers] = useState<string[]>([]);
  const [readHeard, setReadHeard] = useState("");
  const [reading, setReading] = useState(false);
  const [plays, setPlays] = useState(0);
  const [picks, setPicks] = useState<Record<number, number>>({});
  const [dTyped, setDTyped] = useState("");
  const [dDone, setDDone] = useState<{ right: boolean; typed: string }[]>([]);
  const [rec, setRec] = useState(true);
  // Helping at home (20 Dec): a parent who doesn't speak Spanish sits beside their teenager. Remembered on this phone.
  const [parent, setParent] = useState(false);
  const [guideOpen, setGuideOpen] = useState(true);
  const [ticks, setTicks] = useState<Record<string, Tick>>({});
  const [err, setErr] = useState("");
  const ctl = useRef<AbortController | null>(null);
  const th = themeOf(themeId);
  useEffect(() => {
    setRec(canRecognise());
    try {
      setParent(localStorage.getItem("loopdeck.gcse.parent") === "1");
      setGuideOpen(localStorage.getItem("loopdeck.gcse.guide") !== "closed");
    } catch {
      /* private mode */
    }
  }, []);
  const setMode = (on: boolean) => {
    setParent(on);
    try {
      localStorage.setItem("loopdeck.gcse.parent", on ? "1" : "0");
    } catch {
      /* private mode */
    }
  };
  const foldGuide = (open: boolean) => {
    setGuideOpen(open);
    try {
      localStorage.setItem("loopdeck.gcse.guide", open ? "open" : "closed");
    } catch {
      /* private mode */
    }
  };
  const printGuide = () => {
    document.body.classList.add("gc-print-guide");
    window.print();
    setTimeout(() => document.body.classList.remove("gc-print-guide"), 500);
  };
  /** The crib strip for one question, when someone is helping at home. */
  const crib = (key: string, en: string) => (parent ? { parentEn: en, tick: ticks[key], onTick: (t: Tick) => setTicks((x) => ({ ...x, [key]: t })) } : {});
  useEffect(() => () => ctl.current?.abort(), []);

  const go = (p: Part | "report") => {
    ctl.current?.abort();
    setPart(p);
    setK(0);
    setAnswers([]);
    setReadHeard("");
    setPlays(0);
    setPicks({});
    setDDone([]);
    setDTyped("");
    setErr("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const fresh = () => {
    ctl.current?.abort();
    const ac = new AbortController();
    ctl.current = ac;
    return ac;
  };
  const setLevel = (t: Tier) => {
    setTicks({});
    setTier(t);
    setRes({ tier: t, theme: themeId });
    go("role");
  };
  const setTheme = (id: string) => {
    setTicks({});
    setThemeId(id);
    setRes({ tier, theme: id });
    go("role");
  };
  const keep = (patch: Partial<Result>) => setRes((r) => ({ ...r, ...patch }));
  const record = (i: number, text: string) => setAnswers((a) => Object.assign([...a], { [i]: text }));

  // —— Reading aloud
  const readAloud = async () => {
    const ac = fresh();
    setErr("");
    setReading(true);
    setReadHeard("");
    void primeMic();
    const text = th.read[tier].text;
    try {
      const h = await listen({ ms: 8000 + text.split(/\s+/).length * 650, signal: ac.signal, lang: "es-ES", expect: text.split(/\s+/).length, onWords: (w) => setReadHeard(w) });
      if (ac.signal.aborted) return;
      if (h.error && ["not-allowed", "service-not-allowed", "audio-capture", "network"].includes(h.error)) setErr(micReason(h.error, "en"));
      setReadHeard((h.text || "").trim());
    } catch {
      if (!ac.signal.aborted) setErr(micReason("not-allowed", "en"));
    } finally {
      releaseMic();
      setReading(false);
    }
  };
  const hear = (text: string, rate = 0.85) => void speak(text, { lang: "es", voice: "b", flavour: "spain", rate, signal: fresh().signal }).catch(() => {});

  // —— The report
  const finishReport = (r: Result = res) => {
    markLab("/gcse?c=es");
    try {
      const cs = report(r);
      localStorage.setItem(GCSE_KEY, JSON.stringify({ at: new Date().toISOString(), tier: r.tier, theme: r.theme, scores: Object.fromEntries(cs.map((c) => [c.id, c.score])) }));
    } catch {
      /* private mode */
    }
    go("report");
  };
  const nextPractice = () => {
    const w = weakest(report(res));
    const i = THEMES.findIndex((x) => x.id === themeId);
    const nt = THEMES[(i + 1) % THEMES.length]!.id;
    setThemeId(nt);
    setRes({ tier, theme: nt });
    go(w === "message" ? "role" : w === "reading" ? "read" : w === "listening" ? "listen" : w ? "photo" : "role");
  };

  const role = th.role[tier];
  const roleRes = res.role ?? [];
  const done: Record<Part, boolean> = { role: !!res.role && res.role.length === role.tasks.length, read: !!res.read, photo: !!res.photo, listen: !!res.listen };
  const target = tier === "H" ? 14 : 8;

  return (
    <div className="gc">
      <div className="gc-mode" role="group" aria-label="Who's using it">
        <button className={`btn ghost ${!parent ? "on" : ""}`} aria-pressed={!parent} onClick={() => setMode(false)}>
          🧑‍🎓 Pupil
        </button>
        <button className={`btn ghost ${parent ? "on" : ""}`} aria-pressed={parent} onClick={() => setMode(true)}>
          👪 Helping at home
        </button>
      </div>
      {parent && (
        <details className="gc-guide" open={guideOpen} onToggle={(e) => foldGuide((e.target as HTMLDetailsElement).open)}>
          <summary>👪 Helping with GCSE Spanish, even if you don&apos;t speak it</summary>
          <p>
            <b>Ten minutes, a few times a week.</b> Sit beside them. Each question shows its English meaning so you know what was asked. They answer in Spanish; you listen
            for the <b>shape</b>, not the grammar, and tick what you heard.
          </p>
          <div className="gc-guide-cols">
            <div>
              <p className="gc-guide-h good">● Good signs</p>
              <ul>
                <li>A full sentence, not one word</li>
                <li>A reason: «porque…»</li>
                <li>When: «ayer…» (yesterday), «voy a…» (I&apos;m going to)</li>
                <li>Staying in Spanish when stuck: «¿Puede repetir?», «A ver…»</li>
              </ul>
            </div>
            <div>
              <p className="gc-guide-h amber">● Don&apos;t worry about</p>
              <ul>
                <li>The accent, or rolling the r</li>
                <li>Small slips: praise the try, then try the next one</li>
                <li>Getting it perfect: the phone&apos;s checks are estimates too</li>
              </ul>
            </div>
          </div>
          <p className="note">No account and no names. Loop Deck keeps no recordings of anyone&apos;s voice here, and nothing about your child is sent anywhere.</p>
          <button className="btn ghost" onClick={printGuide}>
            🖨️ Print this guide
          </button>
        </details>
      )}
      <div className="gc-top">
        <div className="gc-tier" role="group" aria-label="Tier">
          {(["F", "H"] as const).map((t) => (
            <button key={t} className={`btn ghost ${tier === t ? "on" : ""}`} aria-pressed={tier === t} onClick={() => setLevel(t)}>
              {t === "F" ? "Foundation" : "Higher"}
            </button>
          ))}
        </div>
        <div className="gc-themes" role="group" aria-label="Theme">
          {THEMES.map((x) => (
            <button key={x.id} className={`dg-chip ${x.id === themeId ? "on" : ""}`} onClick={() => setTheme(x.id)}>
              {x.title}
            </button>
          ))}
        </div>
      </div>
      <nav className="gc-parts" aria-label="Parts">
        {PARTS.map((p) => (
          <button key={p.id} className={`gc-part ${part === p.id ? "now" : ""} ${done[p.id] ? "done" : ""}`} onClick={() => go(p.id)}>
            {done[p.id] ? "✓ " : ""}
            {p.label}
          </button>
        ))}
        <button className={`gc-part ${part === "report" ? "now" : ""}`} onClick={() => finishReport()} disabled={!Object.values(done).some(Boolean)}>
          📋 Report
        </button>
      </nav>
      {!rec && <p className="note">This browser can't hear you, so type your answers in Spanish instead. Everything else works the same.</p>}

      {part === "role" && (
        <section className="gc-card">
          <h2>Role-play</h2>
          <div className="gc-rolecard">
            <p className="gc-setting">{role.setting}</p>
            <p className="gc-who">Your teacher (or the phone) plays {role.other}. ❓ marks the task where you ask the question.</p>
            <ol>
              {role.tasks.map((x, i) => (
                <li key={i} className={`${i === k ? "now" : ""} ${roleRes[i] === true ? "ok" : roleRes[i] === false ? "miss" : ""}`}>
                  {x.ask ? "❓ " : ""}
                  {x.en}
                </li>
              ))}
            </ol>
          </div>
          {k < role.tasks.length ? (
            <>
              <p className="note">
                Task {k + 1} of {role.tasks.length}. The examiner speaks first; then answer in Spanish.
              </p>
              <Answer
                key={`${themeId}-${tier}-role-${k}`}
                rec={rec}
                {...crib(`role-${k}`, role.tasks[k]!.en)}
                q={{ prompt: role.tasks[k]!.say, target: 5, check: (t) => roleOk(role.tasks[k]!, t), model: role.tasks[k]!.model }}
                onDone={(text) => {
                  const ok = roleOk(role.tasks[k]!, text);
                  const next = Object.assign([...roleRes], { [k]: ok });
                  keep({ role: next });
                }}
              />
              <div className="row">
                <button className={`btn ${roleRes[k] === undefined ? "locked" : ""}`} onClick={() => setK(k + 1)} disabled={roleRes[k] === undefined}>
                  {roleRes[k] === undefined ? `🔒 Answer task ${k + 1} to unlock the next` : "Next task →"}
                </button>
              </div>
            </>
          ) : (
            <div className="gc-sum">
              <p>
                <b>
                  {roleRes.filter(Boolean).length} of {role.tasks.length} tasks
                </b>{" "}
                got the right kind of answer (the phone's estimate).
              </p>
              <ul className="gc-models">
                {role.tasks.map((x, i) => (
                  <li key={i}>
                    {roleRes[i] ? "✅" : "⚠️"} {x.en} <b lang="es">{x.model}</b>
                  </li>
                ))}
              </ul>
              <button className="btn" onClick={() => go("read")}>
                Next: reading aloud →
              </button>
            </div>
          )}
        </section>
      )}

      {part === "read" && (
        <section className="gc-card">
          <h2>Reading aloud</h2>
          <p className="note">Read the text aloud in Spanish. Then you'll get questions you haven't seen, about the same topic.</p>
          <p className="gc-text" lang="es">
            {readHeard && !reading
              ? modelHits(th.read[tier].text, readHeard).map((w, i) => (
                  <span key={i} className={w.hit ? "hit" : "miss"}>
                    {w.word}{" "}
                  </span>
                ))
              : th.read[tier].text}
          </p>
          <div className="row">
            {rec && (
              <button className="btn gc-go" onClick={() => void readAloud()} disabled={reading}>
                {reading ? "🎙️ Reading… (tap stop when done)" : readHeard ? "🔁 Read it again" : "🎤 Read it aloud"}
              </button>
            )}
            {reading && (
              <button className="btn ghost" onClick={() => ctl.current?.abort()}>
                ■ Stop
              </button>
            )}
            <button className="btn ghost" onClick={() => hear(th.read[tier].text)}>
              🔊 Hear it read
            </button>
          </div>
          {reading && readHeard && <p className="gc-live">🎙️ “{readHeard}”</p>}
          {readHeard && !reading && (
            <div className="gc-sum">
              <p>
                <b>The phone caught {Math.round(readCaught(th.read[tier].text, readHeard) * 100)}% of the words</b> (lit up). It checks the words, not how they sounded.
              </p>
              <div className="gc-sounds">
                <small>Sounds in this text to practise:</small>
                {soundsIn(th.read[tier].text).map((s) => (
                  <span key={s.label} className="gc-sound" title={s.tip}>
                    <b>{s.label}</b> {s.tip}
                  </span>
                ))}
              </div>
            </div>
          )}
          {err && <p className="note">{err}</p>}
          {(readHeard || !rec) && (
            <>
              <h3>Questions you haven't seen</h3>
              {th.read[tier].qs.map((qq, i) =>
                i <= k ? (
                  <Answer key={`${themeId}-${tier}-rq-${i}`} n={i + 1} of={th.read[tier].qs.length} compact={i < k} onNext={i === k && i < th.read[tier].qs.length - 1 ? () => setK(k + 1) : undefined} {...crib(`read-${i}`, th.read[tier].qsEn[i] ?? "")} rec={rec} q={{ prompt: qq, target }} onDone={(text) => record(i, text)} />
                ) : null,
              )}
              {answers.filter(Boolean).length >= th.read[tier].qs.length && (
                <button
                  className="btn"
                  onClick={() => {
                    keep({ read: { caught: readHeard ? readCaught(th.read[tier].text, readHeard) : 0, answers } });
                    go("photo");
                  }}
                >
                  Next: picture card →
                </button>
              )}
            </>
          )}
        </section>
      )}

      {part === "photo" && (
        <section className="gc-card">
          <h2>Picture card</h2>
          <div className="gc-photo">
            <div className="gc-photo-pin">
              <GcseScene scene={th.scene} label={th.title} />
              {(() => {
                const c = photoChecklist(answers[0] ?? "");
                return (
                  <p className="gc-chips gc-check">
                    <span className={c.who ? "on" : ""}>👥 Who {c.who ? "✓" : ""}</span>
                    <span className={c.where ? "on" : ""}>📍 Where {c.where ? "✓" : ""}</span>
                    <span className={c.doing ? "on" : ""}>🏃 Doing what {c.doing ? "✓" : ""}</span>
                    <span className={c.think ? "on" : ""}>🙋 What you think {c.think ? "✓" : ""}</span>
                  </p>
                );
              })()}
            </div>
            <div className="gc-turns">
              <p className="note">{th.photo.describe} Then two questions you haven&apos;t seen.</p>
              {[`Describe la foto, por favor.`, ...th.photo.qs[tier]].map((qq, i) =>
                i <= k ? (
                  <Answer key={`${themeId}-${tier}-pq-${i}`} n={i + 1} of={th.photo.qs[tier].length + 1} compact={i < k} onNext={i === k && i < th.photo.qs[tier].length ? () => setK(k + 1) : undefined} {...crib(`photo-${i}`, i === 0 ? "Describe the picture, please." : (th.photo.qsEn[tier][i - 1] ?? ""))} rec={rec} q={{ prompt: qq, target, showPrompt: i === 0 }} onDone={(text) => record(i, text)} />
                ) : null,
              )}
          {answers.filter(Boolean).length >= 3 && (
            <>
              <p className="note">
                One way to describe it: <b lang="es">{th.photo.model}</b>
              </p>
              <button
                className="btn"
                onClick={() => {
                  keep({ photo: { answers } });
                  go("listen");
                }}
              >
                Next: listening →
              </button>
            </>
          )}
            </div>
          </div>
        </section>
      )}

      {part === "listen" && (
        <section className="gc-card">
          <h2>Listening</h2>
          <p className="note">Listen (up to twice), then answer in English.</p>
          <div className="row">
            <button
              className="btn gc-go"
              disabled={plays >= 2}
              onClick={() => {
                setPlays((p) => p + 1);
                hear(th.clip[tier].text, 0.92);
              }}
            >
              {plays === 0 ? "▶ Play the recording" : plays === 1 ? "▶ Play it once more" : "Played twice"}
            </button>
          </div>
          {plays > 0 &&
            th.clip[tier].qs.map((q, qi) => (
              <div key={qi} className="gc-mcq">
                <p>
                  {qi + 1}. {q.q}
                </p>
                <div className="row">
                  {order(q.o.length, q.q).map((oi) => (
                    <button
                      key={oi}
                      className={`btn ghost ${picks[qi] === oi ? (oi === q.a ? "right" : "wrong") : ""} ${picks[qi] !== undefined && oi === q.a ? "right" : ""}`}
                      disabled={picks[qi] !== undefined}
                      onClick={() => {
                        setPicks((p) => ({ ...p, [qi]: oi }));
                        if (oi === q.a) ding();
                      }}
                    >
                      {q.o[oi]}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          {Object.keys(picks).length === th.clip[tier].qs.length && (
            <details className="gc-transcript">
              <summary>Show what was said</summary>
              <p lang="es">{th.clip[tier].text}</p>
            </details>
          )}

          <h3>Dictation</h3>
          <p className="note">Listen to each sentence and write it in Spanish. Spelling counts, little marks included.</p>
          {th.dictation[tier].map((line, i) =>
            i <= dDone.length ? (
              <div key={i} className="gc-dict">
                <div className="row">
                  <button className="btn ghost" onClick={() => hear(line, 0.8)}>
                    🔊 Sentence {i + 1}
                  </button>
                  <button className="btn ghost" onClick={() => hear(line, 0.6)}>
                    🐢 Slower
                  </button>
                </div>
                {dDone[i] ? (
                  <p className={`gc-heard ${dDone[i]!.right ? "hit" : "miss"}`} lang="es">
                    {dDone[i]!.right ? "✅ " : "⚠️ "}
                    {dDone[i]!.typed}
                    {!dDone[i]!.right && (
                      <>
                        <br />
                        <small>It was:</small> <b>{line}</b>
                      </>
                    )}
                  </p>
                ) : (
                  <form
                    className="dg-type"
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!dTyped.trim()) return;
                      const right = markDictation(dTyped, line).right;
                      if (right) ding();
                      setDDone((d) => [...d, { right, typed: dTyped.trim() }]);
                      setDTyped("");
                    }}
                  >
                    <input value={dTyped} onChange={(e) => setDTyped(e.target.value)} placeholder="Write what you hear" aria-label={`Sentence ${i + 1}`} lang="es" autoComplete="off" spellCheck={false} />
                    <button className="btn ghost" disabled={!dTyped.trim()}>
                      Check
                    </button>
                  </form>
                )}
              </div>
            ) : null,
          )}
          {dDone.length >= th.dictation[tier].length && Object.keys(picks).length === th.clip[tier].qs.length && (
            <button
              className="btn"
              onClick={() => {
                const qs = th.clip[tier].qs.filter((q, qi) => picks[qi] === q.a).length;
                const lis = { dict: dDone.filter((d) => d.right).length, dictOf: dDone.length, qs, qsOf: th.clip[tier].qs.length };
                const r = { ...res, listen: lis };
                setRes(r);
                finishReport(r);
              }}
            >
              See my practice report →
            </button>
          )}
        </section>
      )}

      {part === "report" && (
        <Report
          ticks={ticks}
          res={res}
          onNext={nextPractice}
          onPart={(p) => {
            go(p);
            // Straight to the role-play task that didn't land, not back to task 1.
            const miss = p === "role" && res.role ? res.role.findIndex((x) => !x) : -1;
            if (miss >= 0) setK(miss);
          }}
        />
      )}

      <p className="note gc-foot">Practice in the shape of the GCSE Spanish speaking and listening tests, written for Loop Deck. It's the phone&apos;s estimate of what it heard: only your teacher or the examiner gives marks. Loop Deck keeps no recordings of your voice.</p>
    </div>
  );
}

/** One line of evidence under each bar, so a teacher can see why. */
function evidence(id: Criterion["id"], r: Result): string {
  const ans = [...(r.read?.answers ?? []), ...(r.photo?.answers ?? [])].filter((a) => a.trim());
  const f = ans.map(features);
  const aim = r.tier === "H" ? 14 : 8;
  const tick = (b: boolean) => (b ? "✓" : "✗");
  switch (id) {
    case "message": {
      const parts: string[] = [];
      if (r.role) parts.push(`role-play ${r.role.filter(Boolean).length}/${r.role.length} tasks`);
      if (ans.length) parts.push(`${ans.filter((a) => a.trim().split(/\s+/).length >= 3).length}/${ans.length} answers of 3+ words`);
      return parts.join(" · ");
    }
    case "range":
      return f.length ? `what happened ${tick(f.some((x) => x.past))} · what's coming ${tick(f.some((x) => x.future))} · what you think ${tick(f.some((x) => x.opinion))} · why ${tick(f.some((x) => x.why))} · joined up ${tick(f.some((x) => x.join))}` : "";
    case "going":
      return f.length ? `${Math.round(f.reduce((n, x) => n + x.words, 0) / f.length)} words per answer on average (aim ${aim}+) · asked back ${tick(f.some((x) => x.askBack))} · thinking-time phrase ${tick(f.some((x) => x.repair))}` : "";
    case "reading":
      return r.read ? `the phone caught ${Math.round(r.read.caught * 100)}% of the words` : "";
    case "listening":
      return r.listen ? `questions ${r.listen.qs}/${r.listen.qsOf} · dictation ${r.listen.dict}/${r.listen.dictOf} sentences exactly right` : "";
  }
}

function Report({ res, onNext, onPart, ticks = {} }: { res: Result; onNext: () => void; onPart: (p: Part) => void; ticks?: Record<string, Tick> }) {
  const tk = Object.values(ticks);
  const cs = report(res);
  const tried = cs.filter((c) => c.score !== null) as { id: Criterion["id"]; score: number }[];
  const best = [...tried].sort((a, b) => b.score - a.score).slice(0, 2).filter((c) => c.score >= 0.4);
  // Only something that isn't already strong is "the thing to fix".
  const weak = weakest(cs);
  const w = weak && band(cs.find((c) => c.id === weak)!.score!) !== "strong" ? weak : null;
  const untried = cs.filter((c) => c.score === null);
  const miss = missing(res);
  const th = themeOf(res.theme);
  const partOf: Record<Criterion["id"], Part> = { message: "role", range: "photo", going: "photo", reading: "read", listening: "listen" };
  return (
    <section className="gc-card gc-report">
      <h2>📋 My practice report</h2>
      <p className="note">
        {res.tier === "F" ? "Foundation" : "Higher"} · {th.title}
      </p>
      <div className="gc-crit">
        {cs.map((c) => (
          <div key={c.id} className={`gc-row ${c.score === null ? "off" : band(c.score)}`}>
            <span>
              {CRIT[c.id]}
              {c.score !== null && <small className="gc-ev">{evidence(c.id, res)}</small>}
            </span>
            {c.score === null ? (
              <button className="btn ghost" onClick={() => onPart(partOf[c.id])}>
                Not tried yet →
              </button>
            ) : (
              <>
                <span className="gc-bar">
                  <span style={{ width: `${Math.max(6, Math.round(c.score * 100))}%` }} />
                </span>
                <b>{BAND[band(c.score)]}</b>
              </>
            )}
          </div>
        ))}
      </div>
      {tk.length > 0 && (
        <p className="gc-home">
          👪 <b>Ticked at home:</b> a full sentence {tk.filter((t) => t.full).length}/{tk.length} · «porque» {tk.filter((t) => t.why).length}/{tk.length} · stayed in Spanish{" "}
          {tk.filter((t) => t.spanish).length}/{tk.length}
        </p>
      )}
      {best.length > 0 && (
        <p>
          <b>Keep doing:</b> {best.map((c) => SHORT[c.id]).join(" and ")}.
        </p>
      )}
      {w && (
        <div className="gc-fix">
          <b>Fix next: {SHORT[w]}.</b>{" "}
          <button className="btn ghost gc-now" onClick={() => onPart(partOf[w])}>
            Practise this now, same theme →
          </button>
          {(w === "range" || w === "going") && miss.length > 0 && (
            <ul>
              {miss.slice(0, 3).map((m) => (
                <li key={m} lang="es">
                  {FIX[m]}
                </li>
              ))}
            </ul>
          )}
          {w === "going" && (
            <p>
              When you're stuck, keep talking with a ready-made line: {REPAIR.map((r) => <b key={r} lang="es">«{r}» </b>)}
            </p>
          )}
          {w === "reading" && (
            <p>
              Practise the tricky sounds: <a href="/karaoke/es_kar_erre">🎤 Erre con ritmo</a> · <a href="/classroom/es_sonidos">🧑‍🏫 the sounds class</a>
            </p>
          )}
          {w === "range" && miss.includes("past") && (
            <p>
              A class that helps: <a href="/classroom/es_fui_iba">🧑‍🏫 Fui or iba?</a>
            </p>
          )}
          {w === "listening" && <p>Listen for numbers, times and «no»: they're where the marks hide.</p>}
          {w === "message" && <p>Answer exactly what each task asks: one clear sentence per task is enough.</p>}
          <p className="gc-drill-h">⏱️ A three-minute drill:</p>
          <ol className="gc-drill" lang="es">
            {DRILL[w].map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ol>
        </div>
      )}
      {!w && (
        <div className="gc-fix gc-allgood">
          <b>{untried.length ? "Everything you've tried is strong." : "Strong across the board."}</b>{" "}
          {untried.length ? (
            <>
              Next, try a part you haven&apos;t done:{" "}
              {untried.map((c) => (
                <button key={c.id} className="btn ghost gc-now" onClick={() => onPart(partOf[c.id])}>
                  {SHORT[c.id]} →
                </button>
              ))}
            </>
          ) : (
            <>Try Higher, or a new theme.</>
          )}
        </div>
      )}
      <div className="row">
        <button className="btn gc-go" onClick={onNext}>
          ▶ Next practice: a new theme, starting with what to fix
        </button>
        <button className="btn ghost" onClick={() => window.print()}>
          🖨️ Print for my teacher
        </button>
      </div>
      <p className="note">Bands are a practice estimate from what the phone heard (Getting going · Solid · Strong). They are not GCSE marks or grades: only your teacher or the examiner gives those.</p>
    </section>
  );
}
