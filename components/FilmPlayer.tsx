"use client";
/**
 * Cine player (19 Dec, the owner: "watching animated films… is this a possibility?"). The film plays line by line:
 * the speaker turns to talk and gestures, the phone's voice says the line, and the subtitle shows it below the picture
 * (never over it), with the translation a tap away. Before some lines the film stops: "What will they say next?" Then
 * three quick questions (each can replay the line that answers it) and the 60-second hot seat, as with the podcasts.
 * Nothing is recorded or sent; progress stays on this device.
 */
import ShadowToggle, { useShadow } from "./ShadowToggle";
import { shadowGap } from "@/lib/shadow";
import { here, readPlace, savePlace } from "@/lib/resume";
import { addCards } from "@/lib/review";
import { whyNot } from "@/lib/why-not";
import { useEffect, useRef, useState } from "react";
import FilmStage, { STAGING, type Actor } from "./FilmStage";
import HotSeat from "./HotSeat";
import VoiceTip from "./VoiceTip";
import { speak, chime, ding, wait } from "@/lib/audio";
import { loadFilms, markFilm, type Film, type FilmProgress } from "@/content/films";

const T = {
  en: {
    before: "Before you watch: four phrases to listen out for",
    play: "▶ Watch",
    again: "▶ Watch again",
    pause: "⏸ Pause",
    resume: "▶ Carry on",
    line: "🔁 This line again",
    slow: "🐢 0.85×",
    normal: "🗣️ 1.0×",
    trOn: "🌐 English",
    script: "📜 The whole script",
    guessQ: "⏸ What will they say next?",
    guessRight: "✓ Yes, that's it.",
    guessWrong: "✗ Not this time. Listen:",
    checks: "Did you catch it?",
    right: "✓ Right.",
    wrong: "✗ Not quite.",
    watchAt: "▶ Watch that bit again",
    score: (r: number, n: number) => `${r} of ${n} right.`,
    hot: "🔥 60-second hot seat",
    hotWhy: "Now you talk: a topic from the film, ten seconds to think, a minute to talk.",
    voices: "Voices: your device's own. Loop Deck keeps no recordings of your voice.",
    watched: "✓ Watched",
    hotDone: "🔥 Hot seat done",
  },
  es: {
    before: "Antes de verla: cuatro frases en las que fijarte",
    play: "▶ Ver",
    again: "▶ Ver otra vez",
    pause: "⏸ Pausa",
    resume: "▶ Seguir",
    line: "🔁 Esta frase otra vez",
    slow: "🐢 0,85×",
    normal: "🗣️ 1,0×",
    trOn: "🌐 Español",
    script: "📜 Todo el guion",
    guessQ: "⏸ ¿Qué va a decir ahora?",
    guessRight: "✓ Sí, eso es.",
    guessWrong: "✗ Esta vez no. Escucha:",
    checks: "¿Lo has pillado?",
    right: "✓ Correcto.",
    wrong: "✗ No exactamente.",
    watchAt: "▶ Ver ese trozo otra vez",
    score: (r: number, n: number) => `${r} de ${n} bien.`,
    hot: "🔥 Reto de 60 segundos",
    hotWhy: "Ahora hablas tú: un tema de la película, diez segundos para pensar y un minuto hablando.",
    voices: "Voces: las de tu dispositivo. Loop Deck no guarda grabaciones de tu voz.",
    watched: "✓ Vista",
    hotDone: "🔥 Reto hecho",
  },
};

/** 20 Dec: where everyone starts depends on the place: in some the visitor walks in from the right. */
const startOf = (f: Film) => {
  const st = STAGING[f.set];
  const dir: 1 | -1 = st.local > st.to ? 1 : -1; // the visitor faces the local
  return {
    st,
    dir,
    visitor: { x: st.from, facing: dir, pose: "idle", talking: false, walking: false } as Actor,
    local: { x: st.local, facing: (dir === 1 ? -1 : 1) as 1 | -1, pose: "idle", talking: false, walking: false } as Actor,
  };
};
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export default function FilmPlayer({ f }: { f: Film }) {
  const ui = f.lang === "es" ? "en" : "es";
  const [, shadowRef] = useShadow();
  // 26 Dec (#32): pick up where you stopped.
  const [resumeAt, setResumeAt] = useState<number | null>(null);
  useEffect(() => setResumeAt(readPlace(here())?.at ?? null), []);
  const t = T[ui];
  const flavour = f.lang === "es" ? "spain" : "neutral";
  const S = startOf(f);
  const START_VISITOR = S.visitor;
  const START_LOCAL = S.local;
  const offStage = (x: number) => x < 0 || x > 800;
  const [flash, setFlash] = useState(false);
  const [visitor, setVisitor] = useState<Actor>(START_VISITOR);
  const [local, setLocal] = useState<Actor>(START_LOCAL);
  const [speaker, setSpeaker] = useState<"local" | "visitor" | null>(null);
  const [i, setI] = useState(-1);
  const [phase, setPhase] = useState<"ready" | "intro" | "playing" | "paused" | "guess" | "done">("ready");
  const [showTr, setShowTr] = useState(false);
  const [rate, setRate] = useState(0.85);
  const rateRef = useRef(0.85);
  const [guessed, setGuessed] = useState<Record<number, number>>({});
  const guessedRef = useRef<Record<number, number>>({});
  const [ans, setAns] = useState<Record<number, number>>({});
  const [hot, setHot] = useState(false);
  const [prog, setProg] = useState<FilmProgress>({});
  const [scriptOpen, setScriptOpen] = useState(false);
  const ctl = useRef<AbortController | null>(null);

  useEffect(() => setProg(loadFilms()), []);
  useEffect(() => () => ctl.current?.abort(), []);

  const still = () => {
    setSpeaker(null);
    setLocal((a) => ({ ...a, talking: false }));
    setVisitor((a) => ({ ...a, talking: false }));
  };
  const stop = () => {
    ctl.current?.abort();
    still();
  };

  /** One line: the speaker turns to talk and gestures; the listener settles. */
  const sayBeat = async (n: number, signal: AbortSignal) => {
    const b = f.beats[n]!;
    setI(n);
    setSpeaker(b.who);
    const me = b.who === "local" ? setLocal : setVisitor;
    const other = b.who === "local" ? setVisitor : setLocal;
    other((a) => ({ ...a, pose: "idle", talking: false }));
    me((a) => ({ ...a, pose: b.pose ?? "idle", talking: true }));
    if (b.fx === "flash") setTimeout(() => !signal.aborted && (setFlash(true), setTimeout(() => setFlash(false), 450)), 1400);
    await speak(b.text, { lang: f.lang, voice: f.cast[b.who].voice, sex: f.cast[b.who].sex, flavour, rate: rateRef.current, signal }).catch(() => {});
    me((a) => ({ ...a, talking: false }));
    // 26 Dec (#17): Shadow mode, a pause to say the line back.
    if (shadowRef.current && !signal.aborted) await wait(shadowGap(b.text, rateRef.current), signal).catch(() => {});
  };

  const ending = async (signal: AbortSignal) => {
    still();
    setLocal((a) => ({ ...a, pose: "wave" }));
    setVisitor((a) => ({ ...a, facing: (S.dir === 1 ? -1 : 1) as 1 | -1, pose: "idle" }));
    await sleep(350);
    if (signal.aborted) return;
    setVisitor((a) => ({ ...a, x: S.st.from < 0 ? -130 : 930, walking: true, walkMs: 2600 }));
    await sleep(2700);
    if (signal.aborted) return;
    setVisitor((a) => ({ ...a, walking: false }));
    setLocal((a) => ({ ...a, pose: "idle" }));
    setPhase("done");
    setProg(markFilm(f.id, "watched"));
    // 26 Dec (#5): the four phrases to listen out for go to the review queue.
    addCards(f.phrases.map((p) => ({ course: f.lang, prompt: p.meaning, model: p.phrase, from: f.title, href: `/cine/${f.id}${f.lang === "es" ? "?c=es" : ""}`, src: "film" as const })));
    chime();
  };

  /** Play from line k to the end, stopping at any "what comes next?" not yet answered. */
  const playFrom = async (k: number, o: { noGuess?: boolean } = {}) => {
    ctl.current?.abort();
    const ac = new AbortController();
    ctl.current = ac;
    setPhase("playing");
    // Back on stage if they'd walked off.
    setVisitor((a) => (offStage(a.x) ? { ...START_VISITOR, x: S.st.to } : { ...a, facing: S.dir, walking: false }));
    for (let n = k; n < f.beats.length; n++) {
      if (ac.signal.aborted) return;
      if (!o.noGuess && f.beats[n]!.guess && guessedRef.current[n] === undefined) {
        still();
        setI(n);
        setPhase("guess");
        return;
      }
      await sayBeat(n, ac.signal);
      if (ac.signal.aborted) return;
      savePlace(here(), n + 1, f.title);
      await sleep(320);
    }
    savePlace(here(), 0, f.title, true);
    await ending(ac.signal);
  };

  const start = async () => {
    stop();
    setGuessed({});
    guessedRef.current = {};
    setI(-1);
    setLocal(START_LOCAL);
    setVisitor(START_VISITOR);
    setPhase("intro");
    const ac = new AbortController();
    ctl.current = ac;
    await sleep(60);
    setVisitor((a) => ({ ...a, x: S.st.to, walking: true, walkMs: 2200 }));
    await sleep(2300);
    if (ac.signal.aborted) return;
    setVisitor((a) => ({ ...a, walking: false }));
    void playFrom(0);
  };

  const pause = () => {
    stop();
    setPhase("paused");
  };

  const lineAgain = async () => {
    if (i < 0) return;
    stop();
    const ac = new AbortController();
    ctl.current = ac;
    const wasGuess = phase === "guess";
    await sayBeat(i, ac.signal);
    still();
    if (!wasGuess) setPhase("paused");
  };

  const guess = (n: number, j: number) => {
    const next = { ...guessedRef.current, [n]: j };
    guessedRef.current = next;
    setGuessed(next);
    if (j === f.beats[n]!.guess!.a) ding();
  };

  const answer = (n: number, j: number) => {
    const next = { ...ans, [n]: j };
    setAns(next);
    if (j === f.checks[n]!.a) ding();
  };

  const b = i >= 0 ? f.beats[i] : null;
  const g = phase === "guess" && b?.guess ? b.guess : null;
  const done = prog[f.id];
  const watchedNow = phase === "done" || !!done?.watched;

  return (
    <div className="film">
      <p className="note">{f.summary}</p>
      <VoiceTip lang={f.lang} ui={ui} />
      <section className="film-phrases card">
        <h2>{t.before}</h2>
        <div className="film-chips">
          {f.phrases.map((p) => (
            <button
              key={p.phrase}
              className="dg-chip"
              lang={f.lang}
              onClick={() => {
                const ac = new AbortController();
                void speak(p.phrase, { lang: f.lang, voice: "a", sex: "f", flavour, rate: rateRef.current, signal: ac.signal }).catch(() => {});
              }}
            >
              🔊 {p.phrase} <small>{p.meaning}</small>
            </button>
          ))}
        </div>
      </section>

      <div className="film-screen">
        <FilmStage flash={flash} film={f} local={local} visitor={visitor} speaker={speaker} />
      </div>

      <div className="film-controls">
        {phase === "playing" || phase === "intro" ? (
          <button className="btn" onClick={pause}>
            {t.pause}
          </button>
        ) : phase === "paused" ? (
          <button className="btn" onClick={() => void playFrom(Math.max(0, i + 1))}>
            {t.resume}
          </button>
        ) : phase !== "guess" ? (
          <button className="btn" onClick={() => void start()}>
            {phase === "done" ? t.again : t.play}
          </button>
        ) : null}
        {phase === "ready" && resumeAt !== null && resumeAt > 0 && resumeAt < f.beats.length ? (
          <button className="btn ghost" onClick={() => void playFrom(resumeAt, { noGuess: true })}>
            ↪ {ui === "en" ? `Carry on from line ${resumeAt + 1}` : `Seguir desde la frase ${resumeAt + 1}`}
          </button>
        ) : null}
        <button className="btn ghost" onClick={() => void lineAgain()} disabled={i < 0 || phase === "playing" || phase === "intro"}>
          {t.line}
        </button>
        <button
          className="btn ghost"
          aria-pressed={rate === 0.85}
          onClick={() => {
            const r = rate === 0.85 ? 1 : 0.85;
            setRate(r);
            rateRef.current = r;
          }}
        >
          {rate === 0.85 ? t.slow : t.normal}
        </button>
        <ShadowToggle ui={ui} />
        <button className={`btn ghost ${showTr ? "on" : ""}`} aria-pressed={showTr} onClick={() => setShowTr((v) => !v)}>
          {t.trOn}
        </button>
      </div>

      {/* subtitles, below the picture */}
      <div className="film-sub" aria-live="polite">
        {g ? (
          <div className="film-guess">
            <p>
              <b>{t.guessQ}</b>
            </p>
            <div className="civ-opts">
              {g.o.map((o, j) => (
                <button key={j} lang={f.lang} className={`civ-opt ${guessed[i] !== undefined && j === g.a ? "good" : ""} ${guessed[i] === j && j !== g.a ? "bad" : ""}`} disabled={guessed[i] !== undefined} onClick={() => guess(i, j)}>
                  {o}
                </button>
              ))}
            </div>
            {guessed[i] !== undefined && (
              <p>
                <b>{guessed[i] === g.a ? t.guessRight : t.guessWrong}</b>{" "}
                <button className="btn" onClick={() => void playFrom(i)}>
                  {t.resume}
                </button>
              </p>
            )}
          </div>
        ) : b ? (
          <>
            <p className="film-line" lang={f.lang}>
              <span className="film-who">{f.cast[b.who].name}:</span> {b.text}
            </p>
            {showTr && <p className="film-tr">{b.tr}</p>}
          </>
        ) : (
          <p className="note">{t.voices}</p>
        )}
      </div>

      <details className="film-script" open={scriptOpen} onToggle={(e) => setScriptOpen((e.target as HTMLDetailsElement).open)}>
        <summary>{t.script}</summary>
        <ol>
          {f.beats.map((x, n) => (
            <li key={n} className={n === i ? "now" : ""}>
              <button className="film-scriptline" onClick={() => void playFrom(n, { noGuess: true })} lang={f.lang}>
                <b>{f.cast[x.who].name}:</b> {x.text}
              </button>
              {showTr && <small>{x.tr}</small>}
            </li>
          ))}
        </ol>
      </details>

      <p className="pod-badges">
        {watchedNow && <span className="dg-chip">{t.watched}</span>} {done?.hot && <span className="dg-chip">{t.hotDone}</span>}
      </p>

      {watchedNow && (
        <section className="pod-checks card">
          <h2>{t.checks}</h2>
          {f.checks.map((c, n) => (
            <div key={n} className="pod-check">
              <p lang={f.lang}>
                <b>{c.q}</b>
              </p>
              <div className="civ-opts">
                {c.o.map((o, j) => (
                  <button key={j} lang={f.lang} className={`civ-opt ${ans[n] !== undefined && j === c.a ? "good" : ""} ${ans[n] === j && j !== c.a ? "bad" : ""}`} disabled={ans[n] !== undefined} onClick={() => answer(n, j)}>
                    {o}
                  </button>
                ))}
              </div>
              {ans[n] !== undefined && (
                <div className="pod-proof">
                  <b>{ans[n] === c.a ? t.right : t.wrong}</b> {ans[n] !== c.a && <span>{whyNot(c.o[ans[n]!]!, f.lang === "es" ? "en" : "es")} </span>}<q lang={f.lang}>{f.beats[c.at]!.text}</q> <span className="muted">({f.beats[c.at]!.tr})</span>{" "}
                  <button className="btn ghost small" onClick={() => void playFrom(c.at, { noGuess: true })}>
                    {t.watchAt}
                  </button>
                </div>
              )}
            </div>
          ))}
          {Object.keys(ans).length === f.checks.length && (
            <p className="pod-score" role="status">
              {t.score(f.checks.filter((c, k) => ans[k] === c.a).length, f.checks.length)}
            </p>
          )}
        </section>
      )}

      {watchedNow && (
        <section className="pod-hot ready card">
          <p className="note">{t.hotWhy}</p>
          {!hot ? (
            <button className="btn wide" onClick={() => (stop(), setHot(true))}>
              {t.hot}
            </button>
          ) : (
            <HotSeat course={f.lang} prompts={f.hot} keyPrefix={`film:${f.id}`} onDone={() => setProg(markFilm(f.id, "hot"))} />
          )}
        </section>
      )}
    </div>
  );
}
