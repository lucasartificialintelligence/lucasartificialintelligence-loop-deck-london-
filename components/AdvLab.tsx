"use client";
import { recLang } from "@/lib/say-check";

import PathNext from "./PathNext";
import { useEffect, useRef, useState } from "react";
import { BANNED, BRIEFINGS, CONCEDE, PIVOTS, TURN, checkBriefing, checkPivot, type Course } from "@/lib/advlab";
import { liveListen, type Live, type LiveState } from "@/lib/live-listen";
import { chime, ding, speak } from "@/lib/audio";

const T = {
  en: {
    of: (a: number, b: number) => `${a} of ${b}`,
    next: "Next →",
    again: "↻ Try this one again",
    done: "✓ Done",
    hear: "🔊 Hear it",
    heard: "What the phone heard",
    model: "One way to say it",
    noMic: "This browser can't listen. Say it out loud anyway, then compare with the model. For checking, use Chrome, or Safari on a Mac or iPhone.",
    denied: "The microphone is blocked: allow it (the 🔒 or ⓘ by the address) and try again.",
    live: "LIVE · MIC ON",
    hearing: "🎙️ Hearing you",
    timerOnly: "Timer only",
    nothing: "We didn't catch anything: check the microphone and try again.",
    note: "Loop Deck keeps no recordings of your voice. The words heard are the phone's estimate.",
    // Pass it on
    to: "Pass it on to",
    tone: "Tone",
    once: "You'll hear it once, at natural speed. No transcript until the end.",
    play: "▶ Play the voice note",
    playing: "Playing…",
    replay: "Hear it once more",
    listens: (n: number) => (n === 1 ? "heard once" : `heard ${n} times`),
    relay: "🎤 Pass it on",
    got: (a: number, b: number) => `${a} of ${b} key points came across`,
    original: "The original voice note",
    // 20 Dec (Gemini's review): what the clock is for, the steps, a note pad, a slower listen.
    clockIdle: "to pass it on",
    clockTalk: "left",
    steps: ["Hear it", "Pass it on", "Check"],
    notes: "Jot it down (optional)",
    notesHelp: "Just a word or a date, as you would on paper. Not kept.",
    slower: "🐢 Slower, for practice",
    slowerNote: "At natural speed is the real test: try that next time.",
    notesFor: "Voice notes",
    // Concede and turn
    says: "says",
    yourSide: "Your side",
    rule: "Grant their best point first, then turn to yours.",
    grant: "Grant",
    turnW: "Turn",
    notAllowed: "Not allowed",
    answer: "🎤 Answer",
    gloss: "What it means",
    conceded: "Granted their point",
    turned: "Turned to yours",
    orderOk: "In the right order",
    orderNo: "Grant first, then turn",
    bannedUsed: "Leaned on",
    clean: "No banned words",
    missing: "missing",
  },
  es: {
    of: (a: number, b: number) => `${a} de ${b}`,
    next: "Siguiente →",
    again: "↻ Repetir este",
    done: "✓ Ya está",
    hear: "🔊 Escúchalo",
    heard: "Lo que ha oído el móvil",
    model: "Una forma de decirlo",
    noMic: "Este navegador no puede escuchar. Dilo en voz alta igualmente y compáralo con el modelo. Para la corrección, usa Chrome, o Safari en Mac o iPhone.",
    denied: "El micrófono está bloqueado: permítelo (el 🔒 o ⓘ junto a la dirección) y vuelve a probar.",
    live: "EN DIRECTO · MICRO ON",
    hearing: "🎙️ Te oigo",
    timerOnly: "Solo cronómetro",
    nothing: "No hemos oído nada: revisa el micrófono y vuelve a probar.",
    note: "Loop Deck no guarda grabaciones de tu voz. Las palabras oídas son una estimación del móvil.",
    to: "Cuéntaselo a",
    tone: "Tono",
    once: "Lo oyes una vez, a velocidad normal. El texto, solo al final.",
    play: "▶ Escuchar el audio",
    playing: "Escuchando…",
    replay: "Oírlo otra vez",
    listens: (n: number) => (n === 1 ? "oído una vez" : `oído ${n} veces`),
    relay: "🎤 Cuéntaselo",
    got: (a: number, b: number) => `Transmitiste ${a} de ${b} puntos clave`,
    original: "El audio original",
    clockIdle: "para contarlo",
    clockTalk: "quedan",
    steps: ["Escúchalo", "Cuéntaselo", "Comprueba"],
    notes: "Apunta algo (opcional)",
    notesHelp: "Una palabra o una fecha, como harías en un papel. No se guarda.",
    slower: "🐢 Más despacio, para practicar",
    slowerNote: "A velocidad normal es la prueba de verdad: inténtalo así la próxima vez.",
    notesFor: "Audios",
    says: "dice",
    yourSide: "Tu postura",
    rule: "Dale la razón en lo mejor de su argumento y luego gira hacia el tuyo.",
    grant: "Conceder",
    turnW: "Girar",
    notAllowed: "Prohibido",
    answer: "🎤 Responder",
    gloss: "Qué significa",
    conceded: "Le diste la razón",
    turned: "Giraste hacia tu postura",
    orderOk: "En el orden correcto",
    orderNo: "Primero concede, luego gira",
    bannedUsed: "Usaste",
    clean: "Ninguna palabra prohibida",
    missing: "falta",
  },
};

type Phase = "ready" | "playing" | "set" | "talk" | "done";

/** Pass it on (mediation) and Concede and turn (two-beat pushback), 18 Dec. */
export default function AdvLab({ kind, course }: { kind: "briefing" | "pivot"; course: Course }) {
  const learn = course === "es" ? "es" : "en";
  const t = T[course === "es" ? "en" : "es"];
  const items = kind === "briefing" ? BRIEFINGS[course] : PIVOTS[course];
  const [i, setI] = useState(0);
  const [phase, setPhase] = useState<Phase>("ready");
  const [listens, setListens] = useState(0);
  const [left, setLeft] = useState(0);
  const [text, setText] = useState("");
  const [mic, setMic] = useState<LiveState>("off");
  const [gloss, setGloss] = useState(false);
  const [noMic, setNoMic] = useState(false);
  const [jot, setJot] = useState("");
  const [slow, setSlow] = useState(false);
  const live = useRef<Live | null>(null);
  const tick = useRef<ReturnType<typeof setInterval> | null>(null);
  const voice = useRef<AbortController | null>(null);

  const b = kind === "briefing" ? BRIEFINGS[course][i]! : null;
  const p = kind === "pivot" ? PIVOTS[course][i]! : null;
  const seconds = b ? b.seconds : 25;

  const stopAll = () => {
    if (tick.current) clearInterval(tick.current);
    live.current?.cancel();
    live.current = null;
    voice.current?.abort();
  };
  useEffect(() => stopAll, []);

  const say = async (s: string, rate = 1) => {
    voice.current?.abort();
    const c = new AbortController();
    voice.current = c;
    try {
      await speak(s, { lang: learn, voice: "a", flavour: "spain", rate, signal: c.signal });
    } catch {
      /* stopped */
    }
  };

  const play = async (slower = false) => {
    setPhase("playing");
    setListens((n) => n + 1);
    if (slower) setSlow(true);
    await say(b ? b.note : p!.says, b ? (slower ? 0.85 : 1.05) : 1);
    setPhase("set");
  };

  const talk = () => {
    setText("");
    setNoMic(false);
    chime();
    setPhase("talk");
    setLeft(seconds);
    const l = liveListen({ lang: recLang(learn), onText: setText, onState: setMic });
    live.current = l;
    if (!l.usable) setNoMic(true);
    const began = performance.now();
    tick.current = setInterval(() => {
      const s = Math.max(0, seconds - Math.floor((performance.now() - began) / 1000));
      setLeft(s);
      if (s <= 0) void finish();
    }, 250);
  };

  const finish = async () => {
    if (tick.current) clearInterval(tick.current);
    tick.current = null;
    const l = live.current;
    live.current = null;
    const said = l ? await l.finish() : text;
    setText(said);
    setPhase("done");
    if (b && said && checkBriefing(b, said).every((x) => x.ok)) ding();
    if (p && said) {
      const r = checkPivot(course, said);
      if (r.order && !r.banned.length) ding();
    }
  };

  const go = (k: number) => {
    stopAll();
    setI(k);
    setPhase("ready");
    setListens(0);
    setText("");
    setGloss(false);
    setNoMic(false);
    setJot("");
    setSlow(false);
  };

  const ring = phase === "talk" ? left / seconds : 1;
  const br = b && phase === "done" && text ? checkBriefing(b, text) : null;
  const pr = p && phase === "done" && text ? checkPivot(course, text) : null;

  return (
    <div className="advlab">
      <ol className="advlab-pick" aria-label={t.notesFor}>
        {items.map((x, k) => (
          <li key={x.id}>
            <button className={k === i ? "on" : ""} onClick={() => go(k)} title={"title" in x ? x.title : undefined}>
              {k + 1}
            </button>
          </li>
        ))}
      </ol>

      {b && (
        <ol className="hs-phases" aria-label="Steps">
          {t.steps.map((x, k) => {
            const step = phase === "done" ? 2 : phase === "talk" ? 1 : 0;
            return (
              <li key={x} className={k === step ? "on" : k < step ? "past" : ""}>
                {x}
              </li>
            );
          })}
        </ol>
      )}
      {/* The ring rests in the calm colour and only turns red while you're speaking (20 Dec). */}
      <section className={`hs-stage advlab-stage ${phase === "talk" ? "talk" : phase === "done" ? "done" : "ready"}`}>
        <div className="hs-clock" aria-live="polite">
          <svg viewBox="0 0 120 120" aria-hidden="true">
            <circle cx="60" cy="60" r="52" className="hs-track" />
            <circle cx="60" cy="60" r="52" className="hs-ring" style={{ strokeDashoffset: `${(1 - ring) * 327}` }} />
          </svg>
          <b>{phase === "talk" ? left : seconds}</b>
          <small>{b ? `s ${phase === "talk" ? t.clockTalk : t.clockIdle}` : "s"}</small>
        </div>
        <div className="hs-topic">
          <span className="hs-tag">{t.of(i + 1, items.length)}</span>

          {b && (
            <>
              <h2>{b.title}</h2>
              <p className="advlab-who">
                <b>{t.to}:</b> {b.listener}
              </p>
              <p className="advlab-who">
                <b>{t.tone}:</b> {b.tone}
              </p>
              {phase === "ready" && <p className="hs-help">{t.once}</p>}
            </>
          )}

          {p && (
            <>
              <h2>
                {p.who} {t.says}…
              </h2>
              {phase !== "ready" && phase !== "playing" && (
                <blockquote className="advlab-quote" lang={learn}>
                  «{p.says}»
                </blockquote>
              )}
              {phase !== "ready" && phase !== "playing" && (
                <button className="advlab-gloss" onClick={() => setGloss((g) => !g)}>
                  {gloss ? p.gloss : `${t.gloss} ›`}
                </button>
              )}
              <p className="advlab-who">
                <b>{t.yourSide}:</b> {p.thesis}
              </p>
              <div className="advlab-rules">
                <p>{t.rule}</p>
                <p lang={learn}>
                  <b>{t.grant}:</b> {CONCEDE[course].slice(0, 4).join(" · ")}
                </p>
                <p lang={learn}>
                  <b>{t.turnW}:</b> {TURN[course].slice(0, 4).join(" · ")}
                </p>
                <p lang={learn}>
                  <b>{t.notAllowed}:</b> <s>{BANNED[course].join(", ")}</s>
                </p>
              </div>
            </>
          )}

          {/* A 3-frame storyboard while the note plays (18 Dec): the situation building, frame by frame. */}
          {phase === "playing" && b && (
            <ol className="advlab-story" aria-hidden="true">
              {b.frames.map(([ic, cap], k) => (
                <li key={k} style={{ animationDelay: `${k * 1.6}s` }}>
                  <span>{ic}</span>
                  <small>{cap}</small>
                </li>
              ))}
            </ol>
          )}
          {phase === "playing" && (
            <p className="advlab-playing">
              <span className="hs-vu on" aria-hidden="true">
                <i />
                <i />
                <i />
                <i />
                <i />
              </span>{" "}
              {t.playing}
            </p>
          )}

          {phase === "talk" && (
            <>
              <div className="hs-livebar">
                <span className={`hs-mic ${mic}`}>{mic === "hearing" ? t.hearing : mic === "on" ? t.live : t.timerOnly}</span>
                <span className={`hs-vu ${mic === "hearing" ? "on" : ""}`} aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                </span>
              </div>
              {text && (
                <p className="hs-live" lang={learn}>
                  …{text.split(/\s+/).slice(-15).join(" ")}
                </p>
              )}
            </>
          )}
          {b && phase !== "ready" && (
            <label className="advlab-jot">
              <span>{t.notes}</span>
              <input value={jot} onChange={(e) => setJot(e.target.value)} maxLength={80} autoComplete="off" spellCheck={false} lang={learn} />
              <small>{t.notesHelp}</small>
            </label>
          )}
          {mic === "denied" && <p className="hs-note">{t.denied}</p>}
          {noMic && <p className="hs-note">{t.noMic}</p>}

          <div className="hs-actions">
            {phase === "ready" && (
              <button className="btn" onClick={() => void play()}>
                {b ? t.play : t.hear}
              </button>
            )}
            {phase === "set" && (
              <>
                <button className="btn" onClick={talk}>
                  {b ? t.relay : t.answer}
                </button>
                {b && (
                  <button className="btn ghost" onClick={() => void play()}>
                    {t.replay}
                  </button>
                )}
                {b && !slow && (
                  <button className="btn ghost" onClick={() => void play(true)}>
                    {t.slower}
                  </button>
                )}
                {p && (
                  <button className="btn ghost" onClick={() => void say(p.says)}>
                    {t.hear}
                  </button>
                )}
              </>
            )}
            {phase === "talk" && (
              <button className="btn" onClick={() => void finish()}>
                {t.done}
              </button>
            )}
            {phase === "done" && (
              <>
                <button className="btn ghost" onClick={() => go(i)}>
                  {t.again}
                </button>
                <button className="btn" onClick={() => go((i + 1) % items.length)}>
                  {t.next}
                </button>
              </>
            )}
          </div>
        </div>
      </section>

      {phase === "done" && (
        <section className="hs-report">
          {!text && !noMic && <p className="hs-take low">{t.nothing}</p>}

          {br && (
            <>
              <p className={`hs-take ${br.every((x) => x.ok) ? "strong" : ""}`}>
                {t.got(br.filter((x) => x.ok).length, br.length)} · {t.listens(listens)}
              </p>
              {slow && <p className="hs-small">{t.slowerNote}</p>}
              <ul className="advlab-checks">
                {br.map((x) => (
                  <li key={x.label} className={x.ok ? "ok" : "no"}>
                    {x.ok ? "✓" : "○"} {x.label}
                  </li>
                ))}
              </ul>
            </>
          )}

          {pr && (
            <ul className="advlab-checks">
              <li className={pr.concede ? "ok" : "no"}>
                {pr.concede ? "✓" : "○"} {t.conceded}
                {pr.concede ? <span lang={learn}> «{pr.concede}»</span> : ` (${t.missing})`}
              </li>
              <li className={pr.turn ? "ok" : "no"}>
                {pr.turn ? "✓" : "○"} {t.turned}
                {pr.turn ? <span lang={learn}> «{pr.turn}»</span> : ` (${t.missing})`}
              </li>
              {pr.concede && pr.turn && <li className={pr.order ? "ok" : "no"}>{pr.order ? `✓ ${t.orderOk}` : `○ ${t.orderNo}`}</li>}
              <li className={pr.banned.length ? "no" : "ok"}>
                {pr.banned.length ? (
                  <>
                    ✗ {t.bannedUsed} <span lang={learn}>«{pr.banned.join("», «")}»</span>
                  </>
                ) : (
                  `✓ ${t.clean}`
                )}
              </li>
            </ul>
          )}

          {text && (
            <details className="hs-heardline">
              <summary>
                <b>{t.heard}:</b> <span lang={learn}>«{text.split(/\s+/).slice(0, 30).join(" ")}{text.split(/\s+/).length > 30 ? "…" : ""}»</span>
              </summary>
              {text.split(/\s+/).length > 30 && <p lang={learn}>«{text}»</p>}
            </details>
          )}

          <div className="hs-model">
            <h3>{t.model}</h3>
            <p lang={learn}>{b ? b.model : p!.model}</p>
            <button className="btn ghost" onClick={() => void say(b ? b.model : p!.model)}>
              {t.hear}
            </button>
            {b && (
              <details>
                <summary>{t.original}</summary>
                <p lang={learn}>{b.note}</p>
                <button className="btn ghost" onClick={() => void say(b.note)}>
                  {t.hear}
                </button>
              </details>
            )}
          </div>
        </section>
      )}
      {phase === "done" && <PathNext course={course} />}
      <p className="hs-small">{t.note}</p>
    </div>
  );
}
