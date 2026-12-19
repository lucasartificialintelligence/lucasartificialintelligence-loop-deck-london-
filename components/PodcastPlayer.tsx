"use client";
/**
 * The episode player (19 Dec). Four key phrases first (tap to see and hear), then the episode: play/pause, back and
 * forward 15 s, learner or natural speed, the transcript following along (tap a line to jump there), translations on
 * a tap. Then three quick questions and the 60-second hot seat with the episode's own prompts (the existing hot seat,
 * not a second timer). A recorded file (audio_url) plays when there is one; until then the device's voices read it.
 */
import { useEffect, useRef, useState } from "react";
import HotSeat from "./HotSeat";
import PodcastStudio from "./PodcastStudio";
import { speak, ding, chime } from "@/lib/audio";
import { lineAt, markDone, mmss, skipTo, loadProgress, type Episode, type Progress } from "@/lib/podcasts";

const T = {
  en: { before: "Before you listen: four phrases to listen out for", tap: "Tap to see and hear", play: "▶ Play", pause: "⏸ Pause", back: "−15 s", fwd: "+15 s", learner: "🐢 0.85×", natural: "🗣️ 1.0×", learnerL: "Learner speed", naturalL: "Natural speed", trans: "📜 Text", trs: "🌐 English", device: "🔊 Device voices", studio: "🎙️ Studio audio", deviceWhy: "Read by your device's own voices until the episode is recorded.", checks: "Did you catch it?", right: "✓ Right.", wrong: "✗ Not quite.", proof: "You hear it here:", hearIt: (s: string) => `▶ Play from ${s}`, score: (r: number, n: number) => `${r} of ${n} right.`, hot: "🔥 60-second hot seat", ready: "Ready for 60 seconds?", hotWhy: "Now talk about it yourself: a topic from the episode, ten seconds to think, a minute to talk.", listened: "✓ Listened", hotDone: "🔥 Hot seat done", summary: "What it's about" },
  es: { before: "Antes de escuchar: cuatro frases en las que fijarte", tap: "Toca para verla y oírla", play: "▶ Escuchar", pause: "⏸ Pausa", back: "−15 s", fwd: "+15 s", learner: "🐢 0,85×", natural: "🗣️ 1,0×", learnerL: "Velocidad de aprendiz", naturalL: "Velocidad natural", trans: "📜 Texto", trs: "🌐 Español", device: "🔊 Voces del dispositivo", studio: "🎙️ Audio de estudio", deviceWhy: "Lo leen las voces de tu dispositivo hasta que se grabe el episodio.", checks: "¿Lo has pillado?", right: "✓ Correcto.", wrong: "✗ No exactamente.", proof: "Se oye aquí:", hearIt: (s: string) => `▶ Escuchar desde ${s}`, score: (r: number, n: number) => `${r} de ${n} bien.`, hot: "🔥 Reto de 60 segundos", ready: "¿Listo para 60 segundos?", hotWhy: "Ahora habla tú: un tema del episodio, diez segundos para pensar y un minuto hablando.", listened: "✓ Escuchado", hotDone: "🔥 Reto hecho", summary: "De qué va" },
};

export default function PodcastPlayer({ e }: { e: Episode }) {
  const ui = e.lang === "es" ? "en" : "es";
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
      await speak(l.text, { lang: e.lang, voice: e.speakers[l.speaker] ?? "a", flavour, rate: rateRef.current, signal: ac.signal }).catch(() => {});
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
              className={`pod-phrase ${open[k.phrase] ? "open" : ""}`}
              title={t.tap}
              onClick={() => {
                setOpen((o) => ({ ...o, [k.phrase]: true }));
                const ac = new AbortController();
                void speak(k.phrase, { lang: e.lang, voice: Object.values(e.speakers)[0] ?? "a", flavour, rate: 0.85, signal: ac.signal }).catch(() => {});
              }}
            >
              <b lang={e.lang}>{k.phrase}</b>
              <small>{open[k.phrase] ? k.meaning : t.tap}</small>
            </button>
          ))}
        </div>
      </section>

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
        <p className="pod-mode-row">
          <span className={`pod-mode ${file ? "studio" : ""}`} title={file ? undefined : t.deviceWhy}>
            {file ? t.studio : t.device}
          </span>
        </p>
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
            <button className="btn wide" onClick={() => (ctl.current?.abort(), run.current++, setPlaying(false), audio.current?.pause(), setHot(true))}>
              {t.hot}
            </button>
          ) : (
            <HotSeat course={e.lang} prompts={e.hot_seat_prompts} keyPrefix={`pod:${e.episode_id}`} onDone={() => setProg(markDone(e.episode_id, "hotSeat"))} />
          )}
        </div>
      </section>

      <section className="pod-checks card">
        <h2>{t.checks}</h2>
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
      </section>
    </div>
  );
}
