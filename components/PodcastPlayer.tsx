"use client";
import { recLang } from "@/lib/say-check";
/**
 * The episode player (19 Dec). Four key phrases first (tap to see and hear), then the episode: play/pause, back and
 * forward 15 s, learner or natural speed, the transcript following along (tap a line to jump there), translations on
 * a tap. Then three quick questions and the 60-second hot seat with the episode's own prompts (the existing hot seat,
 * not a second timer). A recorded file (audio_url) plays when there is one; until then the device's voices read it.
 *
 * Being in it (20 Dec): take a side before you listen (it's your topic at the end); "Join in" has the hosts pause twice
 * and ask you, with the mic's wave line, then react and carry on; "Be Dani" (or any host) leaves that host's lines to
 * you, showing the words you were heard saying; the four phrases become a catcher while it plays. Device voices only
 * (a recorded file plays straight through). Nothing is scored, kept or sent.
 */
import ShadowToggle, { useShadow } from "./ShadowToggle";
import { shadowGap } from "@/lib/shadow";
import { sexOf } from "@/lib/cast";
import { useEffect, useRef, useState } from "react";
import HotSeat from "./HotSeat";
import MicWave from "./MicWave";
import VoiceTip from "./VoiceTip";
import { JOIN, REACT, catchable, heardNow, type Ask } from "@/content/podcast-join";
import { canRecognise, listen } from "@/lib/listen";
import { modelHits } from "@/lib/talk";
import PodcastStudio from "./PodcastStudio";
import { speak, ding, chime, wait } from "@/lib/audio";
import { lineAt, markDone, mmss, skipTo, loadProgress, type Episode, type Progress } from "@/lib/podcasts";

const T = {
  en: { before: "Before you listen: four phrases to listen out for", tap: "Tap to see and hear", play: "▶ Play", pause: "⏸ Pause", back: "−15 s", fwd: "+15 s", learner: "🐢 0.85×", natural: "🗣️ 1.0×", learnerL: "Learner speed", naturalL: "Natural speed", trans: "📜 Text", trs: "🌐 English", device: "🔊 Device voices", studio: "🎙️ Studio audio", deviceWhy: "Read by your device's own voices until the episode is recorded.", checks: "Did you catch it?", right: "✓ Right.", wrong: "✗ Not quite.", proof: "You hear it here:", hearIt: (s: string) => `▶ Play from ${s}`, score: (r: number, n: number) => `${r} of ${n} right.`, hot: "🔥 60-second hot seat", ready: "Ready for 60 seconds?", hotWhy: "Now talk about it yourself: a topic from the episode, ten seconds to think, a minute to talk.", listened: "✓ Listened", hotDone: "🔥 Hot seat done", summary: "What it's about", modes: "How do you want to listen?", just: "🎧 Just listen", join: "🙋 Join in", be: (s: string) => `🎭 Be ${s}`, joinWhy: "The hosts stop twice and ask you.", beWhy: (s: string) => `${s}'s lines are yours: read them aloud when it's your turn.`, noMic: "This browser can't listen, so it's listen-only here. Chrome, or Safari on a Mac or iPhone, can.", yourTurn: "Your turn", yourLine: "Your line: say it", sample: "For example:", listening: "Listening…", heardYou: "We heard:", saidFor: "We'll say it for you this time.", side: "Take a side first", sideWhy: "You'll argue it in the hot seat at the end.", picked: (x: string) => `You picked «${x}». You'll argue it at the end.`, change: "Change", lead: (x: string) => `You picked «${x}». Argue your side.`, catchOn: "Tap a phrase the moment you hear it.", caught: (n: number, of: number) => `👂 Caught ${n} of ${of}`, notYet: "Not yet: keep listening", gotIt: "✓ Caught it", getReady: "Get ready: you're on next…", checksOpen: (n: number) => `${n} questions: test your memory` },
  es: { before: "Antes de escuchar: cuatro frases en las que fijarte", tap: "Toca para verla y oírla", play: "▶ Escuchar", pause: "⏸ Pausa", back: "−15 s", fwd: "+15 s", learner: "🐢 0,85×", natural: "🗣️ 1,0×", learnerL: "Velocidad de aprendiz", naturalL: "Velocidad natural", trans: "📜 Texto", trs: "🌐 Español", device: "🔊 Voces del dispositivo", studio: "🎙️ Audio de estudio", deviceWhy: "Lo leen las voces de tu dispositivo hasta que se grabe el episodio.", checks: "¿Lo has pillado?", right: "✓ Correcto.", wrong: "✗ No exactamente.", proof: "Se oye aquí:", hearIt: (s: string) => `▶ Escuchar desde ${s}`, score: (r: number, n: number) => `${r} de ${n} bien.`, hot: "🔥 Reto de 60 segundos", ready: "¿Listo para 60 segundos?", hotWhy: "Ahora habla tú: un tema del episodio, diez segundos para pensar y un minuto hablando.", listened: "✓ Escuchado", hotDone: "🔥 Reto hecho", summary: "De qué va", modes: "¿Cómo quieres escucharlo?", just: "🎧 Solo escuchar", join: "🙋 Participar", be: (s: string) => `🎭 Ser ${s}`, joinWhy: "Los presentadores paran dos veces y te preguntan.", beWhy: (s: string) => `Las frases de ${s} son tuyas: léelas en voz alta cuando te toque.`, noMic: "Este navegador no puede escuchar, así que aquí solo se escucha. Chrome, o Safari en Mac o iPhone, sí pueden.", yourTurn: "Te toca", yourLine: "Tu frase: dila", sample: "Por ejemplo:", listening: "Escuchando…", heardYou: "Hemos oído:", saidFor: "Esta vez la decimos nosotros.", side: "Primero, elige un lado", sideWhy: "Lo defenderás en el reto del final.", picked: (x: string) => `Has elegido «${x}». Lo defenderás al final.`, change: "Cambiar", lead: (x: string) => `Has elegido «${x}». Defiende tu postura.`, catchOn: "Toca una frase en cuanto la oigas.", caught: (n: number, of: number) => `👂 Pillaste ${n} de ${of}`, notYet: "Todavía no: sigue escuchando", gotIt: "✓ ¡Pillada!", getReady: "Prepárate: te toca…", checksOpen: (n: number) => `${n} preguntas: pon a prueba tu memoria` },
};

const SIDE_KEY = "loopdeck.pod.side";
type Turn = { kind: "ask"; ask: Ask; words: string; heard?: string } | { kind: "role"; text: string; words: string; heard?: string; done?: boolean; ready?: boolean } | null;

export default function PodcastPlayer({ e }: { e: Episode }) {
  const ui = e.lang === "es" ? "en" : "es";
  const [, shadowRef] = useShadow();
  const t = T[ui];
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [rate, setRate] = useState(0.85);
  const [showT, setShowT] = useState(true);
  const [showTr, setShowTr] = useState(false);
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const [ans, setAns] = useState<Record<number, number>>({});
  const [hot, setHot] = useState(false);
  const [prog, setProg] = useState<Progress>({});
  const join = JOIN[e.episode_id];
  const [mode, setMode] = useState<string>("join");
  const modeRef = useRef("join");
  modeRef.current = mode;
  const [turn, setTurn] = useState<Turn>(null);
  const [side, setSide] = useState<number | null>(null);
  const [caught, setCaught] = useState<Record<string, boolean>>({});
  const [miss, setMiss] = useState<string | null>(null);
  const [mic, setMic] = useState(true);
  const ctl = useRef<AbortController | null>(null);
  const audio = useRef<HTMLAudioElement | null>(null);
  const list = useRef<HTMLOListElement | null>(null);
  const run = useRef(0);
  const iRef = useRef(0);
  iRef.current = i;
  const file = e.audio_url;
  const flavour = e.lang === "es" ? "spain" : "neutral";
  // The speed in a ref, so a run that is already reading uses the speed chosen (no effect re-triggering it).
  const rateRef = useRef(0.85);

  useEffect(() => setProg(loadProgress()), []);
  useEffect(() => {
    // No recogniser (some browsers): listen-only, and the participation modes are switched off.
    if (!canRecognise()) (setMic(false), setMode("listen"));
    try {
      const v = (JSON.parse(localStorage.getItem(SIDE_KEY) || "{}") as Record<string, number>)[e.episode_id];
      if (typeof v === "number") setSide(v);
    } catch {
      /* nothing kept */
    }
  }, [e.episode_id]);
  const pickSide = (k: number | null) => {
    setSide(k);
    try {
      const all = JSON.parse(localStorage.getItem(SIDE_KEY) || "{}") as Record<string, number>;
      if (k === null) delete all[e.episode_id];
      else all[e.episode_id] = k;
      localStorage.setItem(SIDE_KEY, JSON.stringify(all));
    } catch {
      /* private mode */
    }
  };
  /** The phrase catcher: right if the phrase is in the line playing now or the one just before. */
  const catchIt = (phrase: string) => {
    if (heardNow(e.transcript, iRef.current, phrase)) (setCaught((c) => ({ ...c, [phrase]: true })), ding());
    else (setMiss(phrase), setTimeout(() => setMiss((m) => (m === phrase ? null : m)), 1500));
  };
  const voiceOf = (who: string) => e.speakers[who] ?? "a";
  const recL = recLang(e.lang);
  /** Open the mic for one turn, after the app has stopped talking (Safari cuts listening off otherwise). */
  const hearMe = async (ms: number, expect: number, signal: AbortSignal, onWords: (w: string) => void) => {
    try {
      window.speechSynthesis?.cancel();
    } catch {
      /* no speech engine */
    }
    chime();
    await new Promise((r) => setTimeout(r, 350));
    if (signal.aborted) return "";
    const h = await listen({ ms, signal, lang: recL, expect, onWords }).catch(() => null);
    return h?.text.trim() || "";
  };
  /** A host pauses and asks you; whatever you say, they react and the episode carries on. */
  const askMe = async (a0: Ask, signal: AbortSignal) => {
    // The question at the heart of the debate brings back the side you took (20 Dec): «Tú elegiste "a medias". …»
    const pick = a0.withSide && join && side !== null ? join.side.options[side]!.say : null;
    const a = pick ? { ...a0, q: `${e.lang === "es" ? `Tú elegiste «${pick.toLowerCase()}».` : `You went for "${pick.toLowerCase()}".`} ${a0.q}` } : a0;
    setTurn({ kind: "ask", ask: a, words: "" });
    await speak(a.q, { lang: e.lang, voice: voiceOf(a.by), sex: sexOf(a.by), flavour, rate: rateRef.current, signal }).catch(() => {});
    if (signal.aborted) return;
    const heard = await hearMe(9000, a.model.split(/\s+/).length, signal, (w) => setTurn((x) => (x?.kind === "ask" ? { ...x, words: w } : x)));
    if (signal.aborted) return;
    setTurn((x) => (x?.kind === "ask" ? { ...x, heard } : x));
    const r = REACT[e.lang === "es" ? "es" : "en"];
    await speak(heard ? r.heard[Math.floor(Math.random() * r.heard.length)]! : r.quiet, { lang: e.lang, voice: voiceOf(a.by), sex: sexOf(a.by), flavour, rate: rateRef.current, signal }).catch(() => {});
    await new Promise((res) => setTimeout(res, 500));
    if (!signal.aborted) setTurn(null);
  };
  /** Your host's line: you say it; the words heard are shown, and if nothing was heard the line is read for you. */
  const myLine = async (text: string, who: string, signal: AbortSignal) => {
    // A breath before your line (20 Dec): the card comes up first, then the chime and the mic.
    setTurn({ kind: "role", text, words: "", ready: true });
    await new Promise((r) => setTimeout(r, 1200));
    if (signal.aborted) return;
    setTurn({ kind: "role", text, words: "" });
    const n = text.split(/\s+/).length;
    const heard = await hearMe(Math.max(4500, n * 650 + 2500), n, signal, (w) => setTurn((x) => (x?.kind === "role" ? { ...x, words: w } : x)));
    if (signal.aborted) return;
    setTurn((x) => (x?.kind === "role" ? { ...x, heard, done: true } : x));
    if (!heard) await speak(text, { lang: e.lang, voice: voiceOf(who), sex: sexOf(who), flavour, rate: rateRef.current, signal }).catch(() => {});
    await new Promise((res) => setTimeout(res, heard ? 1400 : 400));
    if (!signal.aborted) setTurn(null);
  };
  useEffect(() => () => ctl.current?.abort(), []);
  // Keep the playing line in view inside the transcript box (the page itself doesn't jump).
  useEffect(() => {
    const box = list.current;
    const li = box?.children[i] as HTMLElement | undefined;
    if (box && li && playing) box.scrollTo({ top: li.offsetTop - box.offsetTop - box.clientHeight / 3, behavior: "smooth" });
  }, [i, playing]);

  const finished = () => {
    setPlaying(false);
    setProg(markDone(e.episode_id, "listened"));
    chime();
  };

  /** Device voices: read from line k to the end; a new play, jump or pause cancels the old run. */
  const readFrom = async (k: number) => {
    ctl.current?.abort();
    const ac = new AbortController();
    ctl.current = ac;
    const me = ++run.current;
    setPlaying(true);
    for (let n = k; n < e.transcript.length; n++) {
      if (ac.signal.aborted || me !== run.current) return;
      setI(n);
      const l = e.transcript[n]!;
      if (modeRef.current === l.speaker) await myLine(l.text, l.speaker, ac.signal);
      else {
        await speak(l.text, { lang: e.lang, voice: e.speakers[l.speaker] ?? "a", sex: sexOf(l.speaker), flavour, rate: rateRef.current, signal: ac.signal }).catch(() => {});
        // 26 Dec (#17): Shadow mode, a pause to say the line back.
        if (shadowRef.current && !ac.signal.aborted) await wait(shadowGap(l.text, rateRef.current), ac.signal).catch(() => {});
      }
      if (ac.signal.aborted) return;
      const ask = modeRef.current === "join" ? join?.asks.find((a) => a.after === n) : undefined;
      if (ask) await askMe(ask, ac.signal);
      if (ac.signal.aborted) return;
      await new Promise((r) => setTimeout(r, 350));
    }
    if (me === run.current) finished();
  };

  const jump = (k: number) => {
    const n = Math.max(0, Math.min(e.transcript.length - 1, k));
    setI(n);
    if (file && audio.current) {
      audio.current.currentTime = e.transcript[n]!.start;
      return;
    }
    if (playing) void readFrom(n);
  };
  /** Play from a line: the evidence buttons under the questions bring you back to the player. */
  const playFrom = (n: number) => {
    setI(n);
    document.querySelector(".pod-player")?.scrollIntoView({ behavior: "smooth", block: "start" });
    if (file && audio.current) {
      audio.current.currentTime = e.transcript[n]!.start;
      void audio.current.play();
    } else void readFrom(n);
  };
  // Answers kept in a ref too, so quick taps on several questions all count (19 Dec: fast taps lost earlier answers).
  const ansRef = useRef<Record<number, number>>({});
  const answer = (n: number, j: number) => {
    if (ansRef.current[n] !== undefined) return;
    const next = { ...ansRef.current, [n]: j };
    ansRef.current = next;
    setAns(next);
    if (j === e.checks[n]!.a) ding();
    // All answered: the score is kept on this device (the list card shows it).
    if (e.checks.length > 0 && Object.keys(next).length === e.checks.length) {
      const right = e.checks.filter((c, k) => next[k] === c.a).length;
      setProg(markDone(e.episode_id, "quiz", `${right}/${e.checks.length}`));
    }
  };
  const toggle = () => {
    if (file && audio.current) {
      if (audio.current.paused) void audio.current.play();
      else audio.current.pause();
      return;
    }
    if (playing) {
      run.current++;
      ctl.current?.abort();
      setPlaying(false);
      setTurn(null);
    } else void readFrom(i >= e.transcript.length - 1 ? 0 : i);
  };
  const setSpeed = (r: number) => {
    if (r === rateRef.current) return;
    rateRef.current = r;
    setRate(r);
    if (audio.current) audio.current.playbackRate = r;
    // With the device voices, the line being read starts again at the new speed.
    else if (playing) void readFrom(iRef.current);
  };

  const done = prog[e.episode_id];
  const l = e.transcript[i]!;

  return (
    <div className="pod" lang={ui}>
      <p className="pod-badges">
        <span className="pod-badge">{e.level}</span> <span className="pod-badge">⏱ {mmss(e.duration_seconds)}</span>{" "}
        {done?.listened && <span className="pod-badge ok">{t.listened}</span>} {done?.hotSeat && <span className="pod-badge ok">{t.hotDone}</span>}
      </p>
      <p>
        <b>{t.summary}:</b> {e.summary}
      </p>

      <section className="pod-strip">
        <h2>{t.before}</h2>
        <div className="pod-phrases">
          {e.key_phrases.slice(0, 4).map((k, n) => (
            <button
              key={k.phrase}
              className={`pod-phrase ${open[k.phrase] ? "open" : ""} ${caught[k.phrase] ? "caught" : ""} ${miss === k.phrase ? "miss" : ""}`}
              title={t.tap}
              onClick={() => {
                if (playing && !turn && catchable(e.transcript, k.phrase)) return catchIt(k.phrase);
                setOpen((o) => ({ ...o, [k.phrase]: true }));
                const ac = new AbortController();
                void speak(k.phrase, { lang: e.lang, voice: Object.values(e.speakers)[0] ?? "a", sex: sexOf(Object.keys(e.speakers)[0]), flavour, rate: 0.85, signal: ac.signal }).catch(() => {});
              }}
            >
              <b lang={e.lang}>{k.phrase}</b>
              <small>{caught[k.phrase] ? t.gotIt : miss === k.phrase ? t.notYet : open[k.phrase] ? k.meaning : t.tap}</small>
            </button>
          ))}
        </div>
        <p className="note">
          {t.catchOn} {Object.keys(caught).length > 0 && <b>{t.caught(Object.keys(caught).length, e.key_phrases.slice(0, 4).filter((k) => catchable(e.transcript, k.phrase)).length)}</b>}
        </p>
      </section>

      {join && (
        <section className="pod-side card">
          <h2>{t.side}</h2>
          <p lang={e.lang}>
            <b>{join.side.q}</b> <small lang={ui}>{join.side.tr}</small>
          </p>
          {side === null ? (
            <div className="pod-side-opts">
              {join.side.options.map((o, k) => (
                <button key={o.say} className="btn ghost" onClick={() => pickSide(k)}>
                  <b lang={e.lang}>{o.say}</b> <small>{o.tr}</small>
                </button>
              ))}
            </div>
          ) : (
            <p className="note">
              {t.picked(join.side.options[side]!.say)}{" "}
              <button className="btn ghost small" onClick={() => pickSide(null)}>
                {t.change}
              </button>
            </p>
          )}
          <p className="note">{t.sideWhy}</p>
        </section>
      )}

      <section className="pod-player card">
        {file && (
          <audio
            ref={audio}
            src={file}
            preload="metadata"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onEnded={finished}
            onTimeUpdate={(ev) => setI(lineAt(e, (ev.target as HTMLAudioElement).currentTime))}
          />
        )}
        <PodcastStudio speakers={Object.keys(e.speakers)} active={l.speaker} playing={playing} />
        {!file && <VoiceTip lang={e.lang} ui={ui} />}
        <p className="pod-mode-row">
          <span className={`pod-mode ${file ? "studio" : ""}`} title={file ? undefined : t.deviceWhy}>
            {file ? t.studio : t.device}
          </span>
        </p>
        {!file && join && (
          <div className="pod-modes" role="radiogroup" aria-label={t.modes}>
            <span>{t.modes}</span>
            {[["listen", t.just], ["join", t.join], ...Object.keys(e.speakers).map((s) => [s, t.be(s)])].map(([k, label]) => (
              <button key={k} role="radio" aria-checked={mode === k} disabled={!mic && k !== "listen"} className={`rp-chip small ${mode === k ? "on" : ""}`} onClick={() => setMode(k!)}>
                {label}
              </button>
            ))}
            <small className="note">{!mic ? t.noMic : mode === "join" ? t.joinWhy : mode !== "listen" ? t.beWhy(mode) : ""}</small>
          </div>
        )}
        {turn && (
          <div className={`pod-turn ${turn.kind}`} role="status">
            <b>🎙️ {turn.kind === "ask" ? `${t.yourTurn}: ${turn.ask.by}` : t.yourLine}</b>
            {turn.kind === "ask" ? (
              <>
                <p lang={e.lang} className="pod-turn-q">
                  {turn.ask.q} <small lang={ui}>{turn.ask.tr}</small>
                </p>
                <p className="note">
                  {t.sample} <i lang={e.lang}>{turn.ask.model}</i>
                </p>
              </>
            ) : (
              <p lang={e.lang} className="pod-turn-q">
                {turn.done && turn.heard ? modelHits(turn.text, turn.heard).map((w, k) => <span key={k} className={w.hit ? "hit" : "miss"}>{w.word} </span>) : turn.text}
              </p>
            )}
            {turn.kind === "role" && turn.ready ? <p className="note">{t.getReady}</p> : turn.heard === undefined ? <MicWave label={t.listening} words={turn.words} /> : turn.heard ? <p className="note">{t.heardYou} «{turn.heard}»</p> : turn.kind === "role" ? <p className="note">{t.saidFor}</p> : null}
          </div>
        )}
        {playing && !turn && (
          <div className="pod-catch" aria-label={t.catchOn}>
            <small>👂</small>
            {e.key_phrases.slice(0, 4).filter((k) => catchable(e.transcript, k.phrase)).map((k) => (
              <button key={k.phrase} lang={e.lang} className={`rp-chip small ${caught[k.phrase] ? "on" : ""} ${miss === k.phrase ? "miss" : ""}`} onClick={() => catchIt(k.phrase)}>
                {caught[k.phrase] ? "✓ " : ""}
                {k.phrase}
              </button>
            ))}
          </div>
        )}
        <p className="pod-now" lang={e.lang}>
          <small>{l.speaker}</small> {l.text}
        </p>
        <div className="pod-bar" aria-hidden="true">
          <span style={{ width: `${Math.round((l.start / e.duration_seconds) * 100)}%` }} />
        </div>
        <p className="pod-time">
          {mmss(l.start)} / {mmss(e.duration_seconds)}
        </p>
        <div className="pod-ctl pod-transport">
          <button className="btn ghost" onClick={() => jump(skipTo(e, i, -15))} aria-label={t.back}>
            ⏪ {t.back}
          </button>
          <button className="btn pod-play" onClick={toggle}>
            {playing ? t.pause : t.play}
          </button>
          <button className="btn ghost" onClick={() => jump(skipTo(e, i, 15))} aria-label={t.fwd}>
            {t.fwd} ⏩
          </button>
        </div>
        <div className="pod-toggles">
          <button className={`rp-chip small ${rate === 0.85 ? "on" : ""}`} aria-pressed={rate === 0.85} aria-label={t.learnerL} title={t.learnerL} onClick={() => setSpeed(0.85)}>
            {t.learner}
          </button>
          <button className={`rp-chip small ${rate === 1 ? "on" : ""}`} aria-pressed={rate === 1} aria-label={t.naturalL} title={t.naturalL} onClick={() => setSpeed(1)}>
            {t.natural}
          </button>
          <ShadowToggle ui={ui} />
          <button className={`rp-chip small ${showT ? "on" : ""}`} aria-pressed={showT} title={ui === "en" ? "Transcript" : "Transcripción"} onClick={() => setShowT((v) => !v)}>
            {t.trans}
          </button>
          <button className={`rp-chip small ${showTr ? "on" : ""}`} aria-pressed={showTr} title={ui === "en" ? "Translation" : "Traducción"} disabled={!showT} onClick={() => setShowTr((v) => !v)}>
            {t.trs}
          </button>
        </div>
        {showT && (
          <ol className="pod-lines" ref={list}>
            {e.transcript.map((x, n) => (
              <li key={n} className={n === i ? "on" : ""} onClick={() => jump(n)} aria-current={n === i ? "true" : undefined}>
                <small>
                  {mmss(x.start)} · {x.speaker}
                </small>
                <span lang={e.lang}>{x.text}</span>
                {showTr && x.tr && <em>{x.tr}</em>}
              </li>
            ))}
          </ol>
        )}
        <div className={`pod-hot ${done?.listened && !hot ? "ready" : ""}`}>
          <p className="note">{done?.listened && !hot ? <b>{t.ready}</b> : null} {t.hotWhy}</p>
          {!hot ? (
            <button className="btn wide" onClick={() => (ctl.current?.abort(), run.current++, setPlaying(false), setTurn(null), audio.current?.pause(), setHot(true))}>
              {t.hot}
            </button>
          ) : (
            <HotSeat course={e.lang} prompts={e.hot_seat_prompts} keyPrefix={`pod:${e.episode_id}`} startAt={join && side !== null ? join.side.prompt : undefined} lead={join && side !== null ? t.lead(join.side.options[side]!.say) : undefined} phrases={e.key_phrases.slice(0, 4).map((k) => k.phrase)} onDone={() => setProg(markDone(e.episode_id, "hotSeat"))} />
          )}
        </div>
      </section>

      {/* The quiz in a drawer (20 Dec): the payoff is the speaking; the memory check is there when you want it. */}
      <details className="pod-checks card" open={Object.keys(ans).length > 0}>
        <summary>
          <h2>{t.checks}</h2> <small>{t.checksOpen(e.checks.length)}</small>
        </summary>
        {e.checks.map((c, n) => (
          <div key={n} className="pod-check">
            <p>
              <b>{c.q}</b>
            </p>
            <div className="civ-opts">
              {c.o.map((o, j) => (
                <button
                  key={j}
                  className={`civ-opt ${ans[n] !== undefined && j === c.a ? "good" : ""} ${ans[n] === j && j !== c.a ? "bad" : ""}`}
                  disabled={ans[n] !== undefined}
                  onClick={() => answer(n, j)}
                >
                  {o}
                </button>
              ))}
            </div>
            {ans[n] !== undefined && (
              <div className="pod-proof">
                <b>{ans[n] === c.a ? t.right : t.wrong}</b> {t.proof} <q lang={e.lang}>{c.evidence_quote}</q>{" "}
                <button className="btn ghost small" onClick={() => playFrom(lineAt(e, c.evidence_seconds))}>
                  {t.hearIt(mmss(c.evidence_seconds))}
                </button>
              </div>
            )}
          </div>
        ))}
        {e.checks.length > 0 && Object.keys(ans).length === e.checks.length && (
          <p className="pod-score" role="status">
            {t.score(e.checks.filter((c, k) => ans[k] === c.a).length, e.checks.length)}
          </p>
        )}
      </details>
    </div>
  );
}
