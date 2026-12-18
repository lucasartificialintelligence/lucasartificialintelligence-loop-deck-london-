"use client";
/**
 * The 1-minute call (18 Dec): three lines from a hack's scene, as a call with a drawn character. The character's
 * face fills the frame; your corner card shows a starter pill and a level meter while you speak. A clean answer gets
 * a chime, a ✓ and the next line; a miss gets the answer said slowly and one more go. No camera, nothing recorded.
 */
import { useEffect, useRef, useState } from "react";
import type { RolePlay, RoleTurn } from "@/content/roleplays-types";
import CoachFace from "./CoachFace";
import { chime, ding, hangUpClick, ring, speak, wait } from "@/lib/audio";
import { audioSession, canRecognise, listen, releaseMic } from "@/lib/listen";
import { OK, asksAgain, judge } from "@/lib/roleplay";
import { CALL_LENS, FATAL_MIC, callSummary, loadCall, saveCall, starter, type CallLen } from "@/lib/call";
import { noteTrouble } from "@/lib/trouble";

type Res = "memory" | "helped" | "missed";

const T = {
  en: { title: "📞 On a call", honest: "A practice call with a drawn character. No camera, and nothing is recorded.", start: "📞 Start the call", end: "End call", you: "You", finish: "Finish it out loud:", listening: "Listening…", yourTurn: "Your turn", ok: "✓ Nice", help: "Here's one way. Your go again:", noRec: "This browser can't hear you. Say it out loud, then tap.", said: "I said it", notYet: "Not yet", show: "Show me", scene: "🎬 Play the full scene", back: "Back to the hack", again: "↺ Call again", answer: "Answer", hint: "💡 Hint", len: "How long", lines: "lines", lens: { 1: "📞 1 min", 3: "💬 Keep talking · 3 min", 5: "🚇 Commute call · 5 min" } as Record<CallLen, string>, cold: "From memory this time: no starter. Tap Hint if you need it.", still: "Still there? Tap to hear it again", switched: "The mic stopped working, so: say it out loud, then tap.", last: (m: number, n: number) => `Your best call: ${m} of ${n} from memory.` },
  es: { title: "📞 En llamada", honest: "Una llamada de práctica con un personaje dibujado. Sin cámara, y no se graba nada.", start: "📞 Empezar la llamada", end: "Colgar", you: "Tú", finish: "Termínala en voz alta:", listening: "Te escucho…", yourTurn: "Te toca", ok: "✓ ¡Bien!", help: "Una forma de decirlo. Otra vez tú:", noRec: "Este navegador no puede oírte. Dilo en voz alta y toca.", said: "Lo he dicho", notYet: "Todavía no", show: "Enséñamela", scene: "🎬 Hacer la escena entera", back: "Volver al truco", again: "↺ Llamar otra vez", answer: "Respuesta", hint: "💡 Pista", len: "Duración", lines: "frases", lens: { 1: "📞 1 min", 3: "💬 Sigue hablando · 3 min", 5: "🚇 Llamada de trayecto · 5 min" } as Record<CallLen, string>, cold: "Esta vez de memoria: sin principio. Toca Pista si la necesitas.", still: "¿Sigues ahí? Toca para oírla otra vez", switched: "El micrófono ha dejado de funcionar: dilo en voz alta y toca.", last: (m: number, n: number) => `Tu mejor llamada: ${m} de ${n} de memoria.` },
};

export default function CallFinale({ play, backHref, plans }: { play: RolePlay; backHref: string; plans: Record<CallLen, RoleTurn[]> }) {
  const hackId = play.hack ?? play.id;
  const ui = play.ui;
  const t = T[ui];
  const lang = play.lang === "en" ? "en-GB" : "es-ES";
  // How long a call (18 Dec): ?len=3 or ?len=5 for the longer ones; the 1-minute call is the default.
  const [len, setLen] = useState<CallLen>(1);
  useEffect(() => {
    const n = Number(new URLSearchParams(location.search).get("len"));
    if (n === 3 || n === 5) setLen(n);
  }, []);
  const turns = plans[len];
  const [phase, setPhase] = useState<"ready" | "on" | "done">("ready");
  const [k, setK] = useState(0);
  const [line, setLine] = useState("");
  const [pill, setPill] = useState("");
  const [full, setFull] = useState("");
  const [state, setState] = useState<"" | "speaking" | "listening" | "ok" | "help">("");
  const [level, setLevel] = useState(0);
  const [results, setResults] = useState<Res[]>([]);
  const [rec, setRec] = useState(true);
  const [self, setSelf] = useState<((ok: boolean) => void) | null>(null);
  const ctl = useRef<AbortController | null>(null);
  // A return visit (18 Dec): the starter pill stays hidden until you ask for a hint.
  const [best, setBest] = useState<ReturnType<typeof loadCall>>(null);
  const [showPill, setShowPill] = useState(true);
  const [still, setStill] = useState<(() => void) | null>(null);
  const [note, setNote] = useState("");
  const recRef = useRef(true);
  useEffect(() => {
    const r = canRecognise();
    setRec(r);
    recRef.current = r;
    const b = loadCall(hackId);
    setBest(b);
    setShowPill(!b);
  }, [hackId]);
  useEffect(() => () => ctl.current?.abort(), []);
  // A simple meter while the mic is open: it pulses, it doesn't measure (nothing is kept).
  useEffect(() => {
    if (state !== "listening") return setLevel(0);
    const id = setInterval(() => setLevel(0.25 + Math.random() * 0.75), 140);
    return () => clearInterval(id);
  }, [state]);

  const say = (text: string, signal: AbortSignal, rate = 0.9) => speak(text, { lang: play.lang, voice: "b", flavour: "spain", rate, signal }).catch(() => {});

  const hear = async (signal: AbortSignal) => {
    setState("listening");
    audioSession("play-and-record");
    chime();
    const h = await listen({ ms: 9000, signal, lang }).catch(() => null);
    audioSession("playback");
    return { texts: h ? [h.text, ...(h.alts ?? [])].filter(Boolean) : [], error: h?.error ?? null };
  };

  const run = async () => {
    ctl.current?.abort();
    const c = new AbortController();
    ctl.current = c;
    const s = c.signal;
    setPhase("on");
    setResults([]);
    setNote("");
    const out: Res[] = [];
    const cold = len === 1 && !!loadCall(hackId);
    try {
      ring();
      await wait(1300, s);
      for (let i = 0; i < turns.length; i++) {
        const tu = turns[i]!;
        setK(i);
        setFull("");
        // The starter fades: every line on a first 1-minute call; on longer calls only the first; none on a return visit.
        setShowPill(!cold && (len === 1 || i === 0));
        setPill(starter(tu.answers[0]!));
        setLine(tu.say);
        setState("speaking");
        await say(tu.say, s);
        let res: Res = "missed";
        if (!recRef.current) {
          setState("");
          const ok = await new Promise<boolean>((r) => setSelf(() => (v: boolean) => (setSelf(null), r(v))));
          res = ok ? "memory" : "helped";
          if (!ok) (setFull(tu.answers[0]!), setState("help"), await say(tu.answers[0]!, s, 0.75));
        } else {
          for (let go = 0, asks = 0, quiet = 0; go < 2; go++) {
            // Echo guard: a beat after the voice ends, so the speaker's tail isn't taken as your answer.
            await wait(300, s);
            const { texts: heard, error } = await hear(s);
            // The mic died (blocked, no network…): the rest of the call is "say it, then tap".
            if (error && FATAL_MIC.includes(error)) {
              recRef.current = false;
              setRec(false);
              setNote(t.switched);
              setState("");
              const ok = await new Promise<boolean>((r) => setSelf(() => (v: boolean) => (setSelf(null), r(v))));
              res = ok ? (go === 0 ? "memory" : "helped") : "missed";
              if (!ok) (setFull(tu.answers[0]!), setState("help"), await say(tu.answers[0]!, s, 0.75));
              break;
            }
            // Silence (interrupted on the bus?): no penalty. The starter pulses; one tap hears it again.
            if (!heard.length) {
              if (quiet++ < 2) {
                go--;
                setState("");
                setShowPill(true);
                await new Promise<void>((r) => setStill(() => () => (setStill(null), r())));
                setState("speaking");
                await say(tu.say, s, 0.85);
                continue;
              }
            }
            const best = Math.max(0, ...heard.map((h) => judge(tu, h).score));
            if (best >= OK) {
              res = go === 0 ? "memory" : "helped";
              setState("ok");
              ding();
              await wait(900, s);
              break;
            }
            // "Sorry?" / "más despacio": the line again, slower, and it doesn't use up your go.
            if (heard[0] && asksAgain(heard[0]) && asks < 2) {
              asks++;
              go--;
              setState("speaking");
              await say(tu.say, s, 0.7);
              continue;
            }
            if (go === 0) {
              setFull(tu.answers[0]!);
              setState("help");
              await say(tu.answers[0]!, s, 0.75);
            }
          }
        }
        out.push(res);
        setResults([...out]);
        // A line you needed help with joins your trouble spots; a clean one clears it.
        noteTrouble({ key: `call:${hackId}:${i}`, kind: "phrase", lang: play.lang === "en" ? "en" : "es", label: tu.answers[0]!, href: `/llamada/${hackId}` }, res === "memory" ? 100 : res === "helped" ? 40 : 0);
      }
      hangUpClick();
      const rec0 = { memory: out.filter((r) => r === "memory").length, of: out.length, at: new Date().toISOString() };
      if (len === 1) saveCall(hackId, rec0);
      setBest(loadCall(hackId));
      setPhase("done");
    } catch {
      /* hung up */
    } finally {
      releaseMic();
      setState("");
    }
  };
  const hangUp = () => {
    ctl.current?.abort();
    setStill(null);
    setSelf(null);
    hangUpClick();
    if (typeof speechSynthesis !== "undefined") speechSynthesis.cancel();
    setPhase(results.length ? "done" : "ready");
  };

  return (
    <section className="call" translate="no" lang={ui}>
      <div className="call-stage">
        <span className="call-top">
          <b>{t.title}</b>
          {phase === "on" && <i className="call-live">● {k + 1}/{turns.length}</i>}
        </span>
        <div className={`call-face ${state === "ok" ? "is-ok" : ""}`}>
          <CoachFace listening={state === "listening"} shape={null} mood={state === "ok" ? "happy" : "neutral"} size={210} />
          {state === "ok" && <span className="call-badge" aria-label={t.ok}>✓</span>}
        </div>
        {phase === "on" && line && (
          <p className="call-line" lang={play.lang}>
            {line}
          </p>
        )}
        {phase === "ready" && <p className="call-honest">{t.honest}</p>}
        {phase !== "on" && best && <p className="call-honest">📞 {t.last(best.memory, best.of)}</p>}
      </div>

      {phase === "on" && (
        <div className="call-you">
          <small>{t.you}</small>
          <span className="call-hint">{showPill ? t.finish : t.cold}</span>
          {showPill ? (
            <span className={`call-pill ${still ? "pulse" : ""}`} lang={play.lang}>
              {pill}
            </span>
          ) : (
            <button className="btn ghost small" onClick={() => setShowPill(true)}>
              {t.hint}
            </button>
          )}
          {still && (
            <button className="btn" onClick={still}>
              {t.still}
            </button>
          )}
          {note && <span className="call-full">{note}</span>}
          {full && (
            <span className="call-full" lang={play.lang}>
              {t.help} <b>{full}</b>
            </span>
          )}
          <span className={`call-meter ${state === "listening" ? "on" : ""}`} aria-hidden="true">
            {[0.6, 1, 0.8, 1, 0.6].map((f, i) => (
              <i key={i} style={{ height: `${Math.round(6 + 22 * level * f)}px` }} />
            ))}
          </span>
          <span className="call-state">{state === "listening" ? t.listening : state === "ok" ? t.ok : ""}</span>
          {!rec && self && (
            <span className="row">
              <button className="btn" onClick={() => self(true)}>
                {t.said}
              </button>
              <button className="btn ghost" onClick={() => self(false)}>
                {t.notYet}
              </button>
            </span>
          )}
        </div>
      )}

      {phase === "done" && (
        <div className="call-done">
          <strong>{callSummary(results, ui)}</strong>
          <ul>
            {turns.map((tu, i) => (
              <li key={i}>
                {results[i] === "memory" ? "✅" : results[i] === "helped" ? "🟡" : "⭕"} <span lang={play.lang}>{tu.answers[0]}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {phase !== "on" && (
        <div className="row call-lens" role="radiogroup" aria-label={t.len}>
          {CALL_LENS.map((n) => (
            <button key={n} role="radio" aria-checked={len === n} className={`rp-chip small ${len === n ? "on" : ""}`} onClick={() => (setLen(n), setPhase("ready"), setResults([]))}>
              {t.lens[n]} · {plans[n].length} {t.lines}
            </button>
          ))}
        </div>
      )}
      <div className="row call-actions">
        {phase === "on" ? (
          <button className="btn danger" onClick={hangUp}>
            {t.end}
          </button>
        ) : (
          <button className="btn big" onClick={() => void run()}>
            {phase === "done" ? t.again : t.start}
          </button>
        )}
        {phase === "done" && (
          <>
            <a className="btn ghost" href={`/roleplay/${play.id}`}>
              {t.scene}
            </a>
            <a className="btn ghost" href={backHref}>
              {t.back}
            </a>
          </>
        )}
      </div>
      {!rec && phase === "ready" && <p className="note">{t.noRec}</p>}
    </section>
  );
}
