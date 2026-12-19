"use client";
/**
 * Classroom (19 Dec): a drawn teacher talks through one lesson beat by beat, with a small board whose rows light up as
 * she mentions them. Put your hand up at any point: the lesson pauses, you ask out loud or type, and she answers from
 * her prepared answers (matched on your words, no AI, nothing sent), lighting up the row she's talking about. Then two
 * quick checks. The device's voices only; nothing recorded or stored but "done" on this device.
 */
import { useEffect, useRef, useState } from "react";

/** The mic, live: bars that move with how loud the phone hears you (the level only; nothing kept). */
function MicBars({ label }: { label: string }) {
  const box = useRef<HTMLSpanElement | null>(null);
  useEffect(
    () =>
      onMic((lv) => {
        const bars = box.current?.children;
        if (!bars) return;
        for (let k = 0; k < bars.length; k++) (bars[k] as HTMLElement).style.transform = `scaleY(${Math.min(1, 0.12 + lv * 10 * (0.55 + 0.45 * Math.abs(Math.sin(k * 1.3 + performance.now() / 120))))})`;
      }),
    [],
  );
  return (
    <span className="cls-mic" role="status">
      <span className="cls-mic-dot" aria-hidden>🎙️</span>
      <span className="cls-mic-bars" ref={box} aria-hidden>
        {Array.from({ length: 14 }, (_, k) => (
          <i key={k} />
        ))}
      </span>
      <b>{label}</b>
    </span>
  );
}
import ClassScene, { TEACHERS } from "./ClassScene";
import type { Pose } from "@/content/films";
import { speak, ding, chime } from "@/lib/audio";
import { canRecognise, listen, micReason, primeMic, releaseMic } from "@/lib/listen";
import { matchFaq, parts, type Faq, type Lesson } from "@/content/classroom";
import { modelHits } from "@/lib/talk";
import { beatsOf } from "@/lib/syllables";
import { loadSettings } from "@/lib/store";
import { onMic } from "@/lib/audio";


const T = {
  en: {
    start: "▶ Start the lesson",
    pause: "⏸ Pause",
    resume: "▶ Carry on",
    again: "🔁 This bit again",
    next: "Next ⏭",
    slow: "🐢 0.85×",
    normal: "🗣️ 1.0×",
    hand: "✋ Raise your hand",
    askTitle: "Ask the teacher",
    askTip: "Ask out loud or type it, in English or Spanish.",
    talk: "🎙️ Ask out loud",
    listening: "Listening…",
    type: "…or type your question",
    send: "Ask",
    heard: "Heard:",
    sayAgainBtn: "🎤 Try again",
    slowly: "🐢 Slowly",
    moreQ: (n: number) => `More questions (${n})`,
    takeCheck: "✅ Take the quick check →",
    pinTalk: "talking",
    pinListen: "listening to you",
    pinThink: "thinking",
    orTap: "Or tap a question:",
    sayIt: (x: string) => `🎤 Try it aloud: ${x}`,
    sayNow: "Your turn: say it now…",
    sayHeard: "The phone heard:",
    sayGood: "Lovely! Every word came through.",
    saySome: "Nearly: the lit words came through. Tap the line on the board to hear it again.",
    sayNone: "Nothing came through that time. Try once more, a little closer to the phone.",
    sayNote: "The phone's estimate, not a mark.",
    sayKept: "Your take stays in this page's memory only: it's gone when you try again or leave.",
    sayNotKept: "Nothing is recorded.",
    beatTitle: "Where the strong beat goes",
    beatTip: (w: string) => `Lean on the big part: ${w}.`,
    beatMark: "The little mark over the letter shows you where.",
    beatHonest: "The phone checks the words, not where your strong beat fell: listen to both and compare.",
    hearT: (n: string) => `🔊 Hear ${n}`,
    hearMe: "🔊 Hear me",
    noTr: "🙈 Hide the English",
    showTr: "👀 Show the English",
    noMatch: "Good question! I don't have a ready answer for that one yet. Try one of these, or ask it another way.",
    more: "➕ Another example",
    back: "↩ Back to the lesson",
    check: "✅ Quick check",
    checks: "Quick check",
    right: "✓ Yes!",
    wrong: "✗ Not this time.",
    done: "✓ Lesson done",
    restart: "▶ Start again",
    hear: "Tap a line to hear it.",
    honest: "Her answers are prepared ones, matched to your words: no AI, nothing sent or recorded.",
    noMic: "This browser can't hear you here: type your question instead.",
  },
  es: {
    start: "▶ Empezar la clase",
    pause: "⏸ Pausa",
    resume: "▶ Seguir",
    again: "🔁 Esto otra vez",
    next: "Siguiente ⏭",
    slow: "🐢 0,85×",
    normal: "🗣️ 1,0×",
    hand: "✋ Levantar la mano",
    askTitle: "Pregunta a la profe",
    askTip: "Pregunta en voz alta o escríbelo, en español o en inglés.",
    talk: "🎙️ Preguntar en voz alta",
    listening: "Te escucho…",
    type: "…o escribe tu pregunta",
    send: "Preguntar",
    heard: "Oyó:",
    sayAgainBtn: "🎤 Otra vez",
    slowly: "🐢 Despacio",
    moreQ: (n: number) => `Más preguntas (${n})`,
    takeCheck: "✅ Hacer la comprobación →",
    pinTalk: "hablando",
    pinListen: "te escucha",
    pinThink: "pensando",
    orTap: "O toca una pregunta:",
    sayIt: (x: string) => `🎤 Dilo en voz alta: ${x}`,
    sayNow: "Te toca: dilo ahora…",
    sayHeard: "El móvil oyó:",
    sayGood: "¡Muy bien! Se oyeron todas las palabras.",
    saySome: "Casi: las palabras iluminadas se oyeron. Toca la frase en la pizarra para oírla otra vez.",
    sayNone: "Esta vez no se oyó nada. Prueba otra vez, un poco más cerca del móvil.",
    sayNote: "Es la estimación del móvil, no una nota.",
    sayKept: "Tu toma solo se queda en la memoria de esta página: desaparece al repetir o al salir.",
    sayNotKept: "No se graba nada.",
    beatTitle: "Dónde va la fuerza",
    beatTip: (w: string) => `Apóyate en la parte grande: ${w}.`,
    beatMark: "",
    beatHonest: "El móvil comprueba las palabras, no dónde pusiste la fuerza: escucha las dos y compara.",
    hearT: (n: string) => `🔊 Escuchar a ${n}`,
    hearMe: "🔊 Escucharme",
    noTr: "🙈 Ocultar el español",
    showTr: "👀 Mostrar el español",
    noMatch: "¡Buena pregunta! Para esa todavía no tengo respuesta preparada. Prueba una de estas, o pregúntalo de otra forma.",
    more: "➕ Otro ejemplo",
    back: "↩ Volver a la clase",
    check: "✅ Comprobación rápida",
    checks: "Comprobación rápida",
    right: "✓ ¡Sí!",
    wrong: "✗ Esta vez no.",
    done: "✓ Clase hecha",
    restart: "▶ Empezar otra vez",
    hear: "Toca una frase para oírla.",
    honest: "Sus respuestas están preparadas y se eligen según tus palabras: sin IA, no se envía ni se graba nada.",
    noMic: "Aquí el navegador no te oye: escribe la pregunta.",
  },
};

const KEY = "loopdeck.classroom";
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export default function Classroom({ l }: { l: Lesson }) {
  const ui = l.lang === "es" ? "en" : "es";
  const t = T[ui];
  const teacher = TEACHERS[l.lang];
  const [phase, setPhase] = useState<"ready" | "teaching" | "paused" | "asking" | "answered" | "checks">("ready");
  const [b, setB] = useState(0);
  const [show, setShow] = useState<string[]>([]);
  const [hl, setHl] = useState<string[]>([]);
  const [state, setState] = useState<"" | "speaking" | "listening">("");
  const [line, setLine] = useState("");
  const [rate, setRate] = useState(0.9);
  const rateRef = useRef(0.9);
  const [heard, setHeard] = useState("");
  const [typed, setTyped] = useState("");
  const [faq, setFaq] = useState<Faq | null>(null);
  const [miss, setMiss] = useState(false);
  const [moreSaid, setMoreSaid] = useState(false);
  const [err, setErr] = useState("");
  const [ans, setAns] = useState<Record<number, number>>({});
  const [doneAt, setDoneAt] = useState<string | null>(null);
  const [rec, setRec] = useState(true);
  const [hearing, setHearing] = useState(false);
  const [mine, setMine] = useState<{ t: string; heard: string } | null>(null);
  const [tryingIt, setTryingIt] = useState(false);
  const [hideTr, setHideTr] = useState(false);
  const [allQs, setAllQs] = useState(false);
  const [offStage, setOffStage] = useState(false);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [myTake, setMyTake] = useState<string | null>(null);
  const takeUrl = useRef<string | null>(null);
  const [mayKeep, setMayKeep] = useState(false);
  const ctl = useRef<AbortController | null>(null);

  useEffect(() => {
    setRec(canRecognise());
    // Your own take, to compare with the teacher: only if "keep my last answer" is on, never in school mode.
    if (/[?&]check=1\b/.test(location.search)) setTimeout(() => toChecks(), 0);
    setMayKeep(loadSettings().keepTake && typeof MediaRecorder !== "undefined" && !/[?&]school=1\b/.test(location.search));
    try {
      setDoneAt((JSON.parse(localStorage.getItem(KEY) ?? "{}") as Record<string, string>)[l.id] ?? null);
    } catch {
      /* private mode */
    }
    return () => {
      ctl.current?.abort();
      if (takeUrl.current) URL.revokeObjectURL(takeUrl.current);
    };
  }, [l.id]);

  // When Marta and the board scroll out of view, a slim bar keeps them in sight: her state and the line that's lit.
  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setOffStage(!e!.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const fresh = () => {
    ctl.current?.abort();
    const ac = new AbortController();
    ctl.current = ac;
    return ac;
  };

  /** The teacher says a line: her own language for the explaining, the language being learned for «…». */
  const say = async (text: string, signal: AbortSignal) => {
    setLine(text);
    setState("speaking");
    for (const p of parts(text, l.lang)) {
      if (signal.aborted) break;
      await speak(p.t, { lang: p.lang, voice: "a", flavour: p.lang === "es" ? "spain" : "neutral", rate: rateRef.current, signal }).catch(() => {});
    }
    if (!signal.aborted) setState("");
  };

  const teach = async (from: number) => {
    const ac = fresh();
    setMine(null);
    setPhase("teaching");
    setFaq(null);
    setMiss(false);
    for (let k = from; k < l.beats.length; k++) {
      const beat = l.beats[k]!;
      setB(k);
      setShow(beat.show);
      setHl(beat.hl ?? []);
      await say(beat.say, ac.signal);
      if (ac.signal.aborted) return;
      await sleep(600);
      if (ac.signal.aborted) return;
    }
    toChecks(ac);
  };

  const toChecks = (ac?: AbortController) => {
    const a = ac ?? fresh();
    setPhase("checks");
    setShow(l.board.flatMap((c) => c.rows.map((r) => r.id)));
    setHl([]);
    void say(ui === "en" ? "Quick check!" : "¡Comprobación rápida!", a.signal);
  };

  const pause = () => {
    ctl.current?.abort();
    setState("");
    setPhase("paused");
  };

  const raise = () => {
    ctl.current?.abort();
    setState("listening");
    setPhase("asking");
    setHeard("");
    setFaq(null);
    setMiss(false);
    setErr("");
    setAllQs(false);
    if (rec) setTimeout(() => void askOutLoud(), 0);
  };

  const answer = async (f: Faq | null, ac = fresh()) => {
    setPhase("answered");
    setFaq(f);
    setMoreSaid(false);
    setMiss(!f);
    if (!f) {
      await say(t.noMatch, ac.signal);
      return;
    }
    setShow((s) => [...new Set([...s, ...f.hl])]);
    setHl(f.hl);
    await say(f.say, ac.signal);
  };

  const ask = (text: string) => {
    const q = text.trim();
    if (!q) return;
    setHeard(q);
    void answer(matchFaq(l, q));
  };

  const askOutLoud = async () => {
    const ac = fresh();
    setErr("");
    setState("listening");
    setHearing(true);
    void primeMic();
    let text = "";
    try {
      const h = await listen({ ms: 12000, signal: ac.signal, lang: ui === "en" ? "en-GB" : "es-ES", expect: 6, onWords: (w) => setHeard(w) });
      if (ac.signal.aborted) return;
      if (h.error && ["not-allowed", "service-not-allowed", "audio-capture", "network"].includes(h.error)) setErr(micReason(h.error, ui));
      text = (h.text || "").trim();
    } catch {
      if (!ac.signal.aborted) setErr(micReason("not-allowed", ui));
    } finally {
      releaseMic();
      setHearing(false);
    }
    setState("");
    if (text) {
      setHeard(text);
      await answer(matchFaq(l, text), ac);
    }
  };

  /** "Try it aloud": the line lit on the board, said by you; the phone shows which words came through. */
  const tryIt = async (text: string) => {
    const ac = fresh();
    if (phase === "teaching") setPhase("paused");
    setErr("");
    setMine({ t: text, heard: "" });
    if (takeUrl.current) URL.revokeObjectURL(takeUrl.current);
    takeUrl.current = null;
    setMyTake(null);
    setTryingIt(true);
    setState("listening");
    void primeMic();
    try {
      const h = await listen({ ms: 6000, signal: ac.signal, keepAudio: mayKeep, lang: l.lang === "es" ? "es-ES" : "en-GB", expect: text.split(/\s+/).length, onWords: (w) => setMine({ t: text, heard: w }) });
      if (ac.signal.aborted) return;
      if (h.blob && mayKeep) {
        takeUrl.current = URL.createObjectURL(h.blob);
        setMyTake(takeUrl.current);
      }
      if (h.error && ["not-allowed", "service-not-allowed", "audio-capture", "network"].includes(h.error)) setErr(micReason(h.error, ui));
      setMine({ t: text, heard: (h.text || "").trim() });
    } catch {
      if (!ac.signal.aborted) setErr(micReason("not-allowed", ui));
    } finally {
      releaseMic();
      setTryingIt(false);
      setState("");
    }
  };

  const sayMore = () => {
    if (!faq?.more) return;
    setMoreSaid(true);
    void say(faq.more, fresh().signal);
  };

  const hearRow = (text: string) => void speak(text, { lang: l.lang, voice: "a", flavour: l.lang === "es" ? "spain" : "neutral", rate: rateRef.current, signal: fresh().signal }).catch(() => {});

  const pick = (n: number, j: number) => {
    const next = { ...ans, [n]: j };
    setAns(next);
    const c = l.checks[n]!;
    setHl(c.hl);
    if (j === c.a) ding();
    void say(c.why, fresh().signal);
    if (Object.keys(next).length === l.checks.length) {
      const at = new Date().toISOString();
      setDoneAt(at);
      chime();
      try {
        const all = JSON.parse(localStorage.getItem(KEY) ?? "{}") as Record<string, string>;
        all[l.id] = at;
        localStorage.setItem(KEY, JSON.stringify(all));
      } catch {
        /* private mode */
      }
    }
  };

  const restart = () => {
    setAns({});
    setB(0);
    void teach(0);
  };

  // She points at the board while a line is lit up, thinks while you ask, waves before the lesson starts.
  const pose: Pose = phase === "ready" ? "wave" : phase === "asking" || state === "listening" ? "think" : state === "speaking" && hl.length ? "point-right" : phase === "answered" ? "nod" : "idle";
  const rowText = (id: string) => l.board.flatMap((c) => c.rows).find((r) => r.id === id)?.t;
  const target = hl.length ? rowText(hl[0]!) : undefined;
  const stepName = (k: number) => {
    const bt = l.beats[k]!;
    const id = bt.hl?.[0] ?? bt.show[bt.show.length - 1];
    return (id && rowText(id)) || `${k + 1}`;
  };
  const myHits = mine?.heard ? modelHits(mine.t, mine.heard) : null;
  const progress = phase === "checks" ? l.beats.length : phase === "ready" ? 0 : b + (state === "speaking" ? 0.5 : 1);

  return (
    <div className="cls">
      <div ref={stageRef}>
      <ClassScene
        lang={l.lang}
        pose={pose}
        talking={state === "speaking"}
        label={`${teacher.name}, ${ui === "en" ? "your teacher" : "tu profe"}`}
        board={
          <div className={`cls-board ${hideTr ? "no-tr" : ""}`} aria-label="Board">
            {l.board.map((col) => (
              <div key={col.label} className="cls-col">
                {(() => {
                  // "tú: friends, family…" → a heading pill, with who it's for on its own line
                  const [head, ...rest] = col.label.split(":");
                  return (
                    <>
                      <h3>{rest.length ? head!.trim().toUpperCase() : col.label}</h3>
                      {rest.length > 0 && <p className="cls-col-who">{rest.join(":").trim()}</p>}
                    </>
                  );
                })()}
                {col.rows
                  .filter((r) => show.includes(r.id))
                  .map((r) => (
                    <button key={r.id} className={`cls-row ${hl.includes(r.id) ? "hl" : ""}`} onClick={() => hearRow(r.t)} lang={l.lang}>
                      <b>{r.t}</b>
                      <small lang={ui}>{r.tr}</small>
                    </button>
                  ))}
              </div>
            ))}
            {phase === "ready" && <p className="cls-hint">{t.hear}</p>}
          </div>
        }
      />
      </div>
      {/* where we are in the lesson: tap a step to go there */}
      {offStage && phase !== "ready" && (
        <div className="cls-pin" aria-hidden>
          <span className="cls-pin-face" style={{ background: teacher.jacket }}>
            {teacher.name[0]}
          </span>
          <span className="cls-pin-who">
            <b>{teacher.name}</b>
            <small>{state === "speaking" ? t.pinTalk : state === "listening" || hearing ? t.pinListen : phase === "asking" ? t.pinThink : ""}</small>
          </span>
          <span className="cls-pin-rows" lang={l.lang}>
            {hl.slice(0, 2).map((id) => {
              const col = l.board.find((c) => c.rows.some((r) => r.id === id));
              const r = col?.rows.find((x) => x.id === id);
              return r ? (
                <span key={id} className="cls-pin-row">
                  <i>{col!.label.split(":")[0]!.trim().toUpperCase()}</i> {r.t}
                </span>
              ) : null;
            })}
          </span>
        </div>
      )}
      <div className="cls-progress" aria-label={`${Math.min(b + 1, l.beats.length)}/${l.beats.length}`}>
        <span className="cls-who">
          <b>{teacher.name}</b> · {ui === "en" ? "your teacher" : "tu profe"}
        </span>
        <span className="cls-steps">
          {l.beats.map((_, k) => (
            <button key={k} className={`cls-step ${k < progress - 0.5 ? "done" : ""} ${k === b && phase !== "ready" && phase !== "checks" ? "now" : ""}`} onClick={() => void teach(k)} title={stepName(k)} aria-label={`${k + 1}: ${stepName(k)}`}>
              <span lang={l.lang}>{stepName(k)}</span>
            </button>
          ))}
          <button className={`cls-step check ${phase === "checks" ? "now" : ""}`} onClick={() => toChecks()} aria-label={t.check} title={t.check}>
            <span>✅</span>
          </button>
        </span>
      </div>

      {/* what she's saying, below the picture */}
      {hearing && (
        <p className="cls-line listening">
          <MicBars label={heard ? `${t.listening} «${heard}»` : t.listening} />
        </p>
      )}
      {line && !hearing && (
        <p className="cls-line" aria-live="polite">
          {line.split(/(«[^»]+»)/).map((p, k) =>
            p.startsWith("«") ? (
              <span key={k} lang={l.lang} className="tl">
                {p.slice(1, -1)}
              </span>
            ) : (
              <span key={k}>{p}</span>
            ),
          )}
        </p>
      )}

      {(phase === "asking" || phase === "answered") && (
        <section className="cls-ask card">
          <h3>✋ {t.askTitle}</h3>
          <p className="note">{t.askTip}</p>
          <div className="row">
            {rec ? (
              <button className="btn dg-voice-first" onClick={() => void askOutLoud()} disabled={hearing}>
                {hearing ? t.listening : t.talk}
              </button>
            ) : (
              <p className="note">{t.noMic}</p>
            )}
          </div>
          {err && <p className="note">{err}</p>}
          <form
            className="dg-type"
            onSubmit={(e) => {
              e.preventDefault();
              ask(typed);
              setTyped("");
            }}
          >
            <input value={typed} onChange={(e) => setTyped(e.target.value)} placeholder={t.type} aria-label={t.type} />
            <button className="btn ghost" disabled={!typed.trim()}>
              {t.send}
            </button>
          </form>
          {heard && (
            <p className="note">
              <small>{t.heard}</small> “{heard}”
            </p>
          )}
          {phase === "answered" && faq && (
            <div className="row">
              {faq.more && !moreSaid && (
                <button className="btn ghost" onClick={sayMore}>
                  {t.more}
                </button>
              )}
              <button className="btn ghost" onClick={() => toChecks()}>
                {t.takeCheck}
              </button>
            </div>
          )}
          <div className="dg-chiprow dg-help">
            <small>{t.orTap}</small>
            {(() => {
              const qs = l.faqs.filter((f) => (miss ? true : f.id !== faq?.id));
              const shown = allQs ? qs : qs.slice(0, 4);
              return (
                <>
                  {shown.map((f) => (
                    <button key={f.id} className="dg-chip" onClick={() => (setHeard(f.ask), void answer(f))}>
                      {f.ask}
                    </button>
                  ))}
                  {qs.length > shown.length && (
                    <button className="dg-chip ghost" onClick={() => setAllQs(true)}>
                      {t.moreQ(qs.length - shown.length)}
                    </button>
                  )}
                </>
              );
            })()}
          </div>
        </section>
      )}

      {mine && (
        <div className="cls-try" role="status">
          {tryingIt && <MicBars label={mine.heard ? `${t.sayHeard} «${mine.heard}»` : t.sayNow} />}
          <b lang={l.lang} className="cls-try-line">
            {myHits
              ? myHits.map((w, k) => (
                  <span key={k} className={w.hit ? "hit" : ""}>
                    {w.word}{" "}
                  </span>
                ))
              : mine.t}
          </b>
          {!tryingIt && (
            <>
              <small>{!myHits ? t.sayNone : myHits.every((w) => w.hit) ? t.sayGood : myHits.some((w) => w.hit) ? t.saySome : t.sayNone}</small>
              {l.lang === "es" && (() => {
                const words = beatsOf(mine.t).filter((w) => w.parts.length > 1);
                if (!words.length) return null;
                const show = (w: (typeof words)[number]) => w.parts.map((x, k) => (k === w.strong ? x.toUpperCase() : x)).join("·");
                return (
                  <div className="cls-beats">
                    <small className="cls-beats-h">{t.beatTitle}</small>
                    <div className="cls-beats-row" lang="es">
                      {words.map((w) => (
                        <span key={w.word} className="cls-beat-word">
                          {w.parts.map((x, k) => (
                            <i key={k} className={k === w.strong ? "strong" : ""}>
                              {k === w.strong ? x.toUpperCase() : x}
                            </i>
                          ))}
                        </span>
                      ))}
                    </div>
                    <small>
                      {t.beatTip(show(words[0]!))} {words.some((w) => w.marked) ? t.beatMark : ""}
                    </small>
                  </div>
                );
              })()}
              <div className="row cls-compare">
                <button className="btn ghost" onClick={() => hearRow(mine.t)} lang={l.lang}>
                  {t.hearT(teacher.name)}
                </button>
                <button className="btn ghost" onClick={() => void speak(mine.t, { lang: l.lang, voice: "a", flavour: l.lang === "es" ? "spain" : "neutral", rate: 0.7, signal: fresh().signal }).catch(() => {})} lang={l.lang}>
                  {t.slowly}
                </button>
                {myTake && (
                  <button className="btn ghost" onClick={() => void new Audio(myTake).play().catch(() => {})}>
                    {t.hearMe}
                  </button>
                )}
              </div>
              <small className="note">
                {l.lang === "es" ? `${t.beatHonest} ` : ""}
                {t.sayNote} {myTake ? t.sayKept : t.sayNotKept}
              </small>
            </>
          )}
        </div>
      )}

      <div className="cls-controls primary">
        {phase === "ready" && (
          <button className="btn" onClick={() => void teach(0)}>
            {t.start}
          </button>
        )}
        {rec && target && phase !== "ready" && state !== "speaking" && !tryingIt && (
          <button className="btn cls-tryit" lang={l.lang} onClick={() => void tryIt(target)}>
            {mine?.t === target ? t.sayAgainBtn : t.sayIt(target)}
          </button>
        )}
        {phase !== "ready" && phase !== "asking" && phase !== "answered" && (
          <button className="btn cls-hand" onClick={raise}>
            {t.hand}
          </button>
        )}
      </div>
      <div className="cls-controls secondary">
        {phase === "teaching" && (
          <button className="btn ghost" onClick={pause}>
            {t.pause}
          </button>
        )}
        {(phase === "paused" || phase === "answered") && (
          <button className="btn ghost" onClick={() => void teach(b)}>
            {phase === "answered" ? t.back : t.resume}
          </button>
        )}
        {(phase === "teaching" || phase === "paused" || phase === "answered") && (
          <button className="btn ghost" onClick={() => void teach(b)}>
            {t.again}
          </button>
        )}
        {(phase === "teaching" || phase === "paused") &&
          (b < l.beats.length - 1 ? (
            <button className="btn ghost" onClick={() => void teach(b + 1)}>
              {t.next}
            </button>
          ) : (
            <button className="btn ghost" onClick={() => toChecks()}>
              {t.check}
            </button>
          ))}
        <button
          className="btn ghost"
          aria-pressed={rate < 1}
          onClick={() => {
            const r = rate < 1 ? 1 : 0.9;
            setRate(r);
            rateRef.current = r;
          }}
        >
          {rate < 1 ? t.slow : t.normal}
        </button>
        <button className="btn ghost" aria-pressed={hideTr} onClick={() => setHideTr((v) => !v)}>
          {hideTr ? t.showTr : t.noTr}
        </button>
      </div>

      {phase === "checks" && (
        <section className="cls-checks card">
          <h3>✅ {t.checks}</h3>
          {l.checks.map((c, n) => (
            <div key={n} className="pod-check">
              <p lang={l.lang}>
                <b>{c.q.replace(/[«»]/g, "")}</b>
              </p>
              <div className="civ-opts">
                {c.o.map((o, j) => (
                  <button key={j} lang={l.lang} className={`civ-opt ${ans[n] !== undefined && j === c.a ? "good" : ""} ${ans[n] === j && j !== c.a ? "bad" : ""}`} disabled={ans[n] !== undefined} onClick={() => pick(n, j)}>
                    {o}
                  </button>
                ))}
              </div>
              {ans[n] !== undefined && (
                <p className="pod-proof">
                  <b>{ans[n] === c.a ? t.right : t.wrong}</b> {c.why.replace(/[«»]/g, "")}
                </p>
              )}
            </div>
          ))}
          {Object.keys(ans).length === l.checks.length && (
            <div className="row">
              <span className="dg-chip">{t.done}</span>
              <button className="btn ghost" onClick={restart}>
                {t.restart}
              </button>
            </div>
          )}
        </section>
      )}
      {doneAt && phase === "ready" && <p className="pod-badges"><span className="dg-chip">{t.done}</span></p>}
      <p className="note">{t.honest}</p>
    </div>
  );
}
