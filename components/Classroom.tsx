"use client";
/**
 * Classroom (19 Dec): a drawn teacher talks through one lesson beat by beat, with a small board whose rows light up as
 * she mentions them. Put your hand up at any point: the lesson pauses, you ask out loud or type, and she answers from
 * her prepared answers (matched on your words, no AI, nothing sent), lighting up the row she's talking about. Then two
 * quick checks. The device's voices only; nothing recorded or stored but "done" on this device.
 */
import { useEffect, useRef, useState } from "react";
import ClassScene, { TEACHERS } from "./ClassScene";
import type { Pose } from "@/content/films";
import { speak, ding, chime } from "@/lib/audio";
import { canRecognise, listen, micReason, primeMic, releaseMic } from "@/lib/listen";
import { matchFaq, parts, type Faq, type Lesson } from "@/content/classroom";
import { modelHits } from "@/lib/talk";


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
    orTap: "Or tap a question:",
    sayIt: (x: string) => `🎤 Try it aloud: ${x}`,
    sayNow: "Your turn: say it now…",
    sayHeard: "The phone heard:",
    sayGood: "Lovely! Every word came through.",
    saySome: "Nearly: the lit words came through. Tap the line on the board to hear it again.",
    sayNone: "Nothing came through that time. Try once more, a little closer to the phone.",
    sayNote: "The phone's estimate, not a mark. Nothing is recorded.",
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
    orTap: "O toca una pregunta:",
    sayIt: (x: string) => `🎤 Dilo en voz alta: ${x}`,
    sayNow: "Te toca: dilo ahora…",
    sayHeard: "El móvil oyó:",
    sayGood: "¡Muy bien! Se oyeron todas las palabras.",
    saySome: "Casi: las palabras iluminadas se oyeron. Toca la frase en la pizarra para oírla otra vez.",
    sayNone: "Esta vez no se oyó nada. Prueba otra vez, un poco más cerca del móvil.",
    sayNote: "Es la estimación del móvil, no una nota. No se graba nada.",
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
  const ctl = useRef<AbortController | null>(null);

  useEffect(() => {
    setRec(canRecognise());
    try {
      setDoneAt((JSON.parse(localStorage.getItem(KEY) ?? "{}") as Record<string, string>)[l.id] ?? null);
    } catch {
      /* private mode */
    }
    return () => ctl.current?.abort();
  }, [l.id]);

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
    setTryingIt(true);
    setState("listening");
    void primeMic();
    try {
      const h = await listen({ ms: 6000, signal: ac.signal, lang: l.lang === "es" ? "es-ES" : "en-GB", expect: text.split(/\s+/).length, onWords: (w) => setMine({ t: text, heard: w }) });
      if (ac.signal.aborted) return;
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
  const target = hl.length ? rowText(hl[hl.length - 1]!) : undefined;
  const stepName = (k: number) => {
    const bt = l.beats[k]!;
    const id = bt.hl?.[0] ?? bt.show[bt.show.length - 1];
    return (id && rowText(id)) || `${k + 1}`;
  };
  const myHits = mine?.heard ? modelHits(mine.t, mine.heard) : null;
  const progress = phase === "checks" ? l.beats.length : phase === "ready" ? 0 : b + (state === "speaking" ? 0.5 : 1);

  return (
    <div className="cls">
      <ClassScene
        lang={l.lang}
        pose={pose}
        talking={state === "speaking"}
        label={`${teacher.name}, ${ui === "en" ? "your teacher" : "tu profe"}`}
        board={
          <div className={`cls-board ${hideTr ? "no-tr" : ""}`} aria-label="Board">
            {l.board.map((col) => (
              <div key={col.label} className="cls-col">
                <h3>{col.label}</h3>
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
      {/* where we are in the lesson: tap a step to go there */}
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
      {line && (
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

      {mine && (
        <div className="cls-try" role="status">
          <b lang={l.lang}>
            {myHits
              ? myHits.map((w, k) => (
                  <span key={k} className={w.hit ? "hit" : ""}>
                    {w.word}{" "}
                  </span>
                ))
              : mine.t}
          </b>
          <small>{tryingIt ? (mine.heard ? `${t.sayHeard} «${mine.heard}»` : t.sayNow) : !myHits ? t.sayNone : myHits.every((w) => w.hit) ? t.sayGood : myHits.some((w) => w.hit) ? t.saySome : t.sayNone}</small>
          {!tryingIt && <small className="note">{t.sayNote}</small>}
        </div>
      )}

      <div className="cls-controls">
        {phase === "ready" && (
          <button className="btn" onClick={() => void teach(0)}>
            {t.start}
          </button>
        )}
        {phase === "teaching" && (
          <button className="btn" onClick={pause}>
            {t.pause}
          </button>
        )}
        {(phase === "paused" || phase === "answered") && (
          <button className="btn" onClick={() => void teach(b)}>
            {phase === "answered" ? t.back : t.resume}
          </button>
        )}
        {(phase === "teaching" || phase === "paused") && (
          <>
            <button className="btn ghost" onClick={() => void teach(b)}>
              {t.again}
            </button>
            {b < l.beats.length - 1 ? (
              <button className="btn ghost" onClick={() => void teach(b + 1)}>
                {t.next}
              </button>
            ) : (
              <button className="btn ghost" onClick={() => toChecks()}>
                {t.check}
              </button>
            )}
          </>
        )}
        {phase === "answered" && (
          <button className="btn ghost" onClick={() => void teach(b)}>
            {t.again}
          </button>
        )}
        {rec && target && phase !== "ready" && state !== "speaking" && !tryingIt && (
          <button className="btn ghost cls-tryit" lang={l.lang} onClick={() => void tryIt(target)}>
            {t.sayIt(target)}
          </button>
        )}
        {phase !== "ready" && phase !== "asking" && (
          <button className="btn cls-hand" onClick={raise}>
            {t.hand}
          </button>
        )}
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
              <small>{t.heard}</small> «{heard}»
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
                {t.check}
              </button>
            </div>
          )}
          <div className="dg-chiprow dg-help">
            <small>{t.orTap}</small>
            {l.faqs
              .filter((f) => (miss ? true : f.id !== faq?.id))
              .map((f) => (
                <button key={f.id} className="dg-chip" onClick={() => (setHeard(f.ask), void answer(f))}>
                  {f.ask}
                </button>
              ))}
          </div>
        </section>
      )}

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
