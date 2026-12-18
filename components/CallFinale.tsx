"use client";
/**
 * The 1-minute call (18 Dec): three lines from a hack's scene, as a call with a drawn character. The character's
 * face fills the frame; your corner card shows a starter pill and a level meter while you speak. A clean answer gets
 * a chime, a ✓ and the next line; a miss gets the answer said slowly and one more go. No camera, nothing recorded.
 */
import { useEffect, useRef, useState } from "react";
import type { RolePlay } from "@/content/roleplays-types";
import CoachFace from "./CoachFace";
import { chime, ding, speak, wait } from "@/lib/audio";
import { audioSession, canRecognise, listen, releaseMic } from "@/lib/listen";
import { OK, asksAgain, judge } from "@/lib/roleplay";
import { callSummary, callTurns, starter } from "@/lib/call";

type Res = "memory" | "helped" | "missed";

const T = {
  en: { title: "📞 On a call", honest: "A practice call with a drawn character. No camera, and nothing is recorded.", start: "📞 Start the call", end: "End call", you: "You", finish: "Finish it out loud:", listening: "Listening…", yourTurn: "Your turn", ok: "✓ Nice", help: "Here's one way. Your go again:", noRec: "This browser can't hear you. Say it out loud, then tap.", said: "I said it", notYet: "Not yet", show: "Show me", scene: "🎬 Play the full scene", back: "Back to the hack", again: "↺ Call again", answer: "Answer" },
  es: { title: "📞 En llamada", honest: "Una llamada de práctica con un personaje dibujado. Sin cámara, y no se graba nada.", start: "📞 Empezar la llamada", end: "Colgar", you: "Tú", finish: "Termínala en voz alta:", listening: "Te escucho…", yourTurn: "Te toca", ok: "✓ ¡Bien!", help: "Una forma de decirlo. Otra vez tú:", noRec: "Este navegador no puede oírte. Dilo en voz alta y toca.", said: "Lo he dicho", notYet: "Todavía no", show: "Enséñamela", scene: "🎬 Hacer la escena entera", back: "Volver al truco", again: "↺ Llamar otra vez", answer: "Respuesta" },
};

export default function CallFinale({ play, backHref }: { play: RolePlay; backHref: string }) {
  const ui = play.ui;
  const t = T[ui];
  const lang = play.lang === "en" ? "en-GB" : "es-ES";
  const turns = callTurns(play);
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
  useEffect(() => setRec(canRecognise()), []);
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
    return h ? [h.text, ...(h.alts ?? [])].filter(Boolean) : [];
  };

  const run = async () => {
    ctl.current?.abort();
    const c = new AbortController();
    ctl.current = c;
    const s = c.signal;
    setPhase("on");
    setResults([]);
    const out: Res[] = [];
    try {
      for (let i = 0; i < turns.length; i++) {
        const tu = turns[i]!;
        setK(i);
        setFull("");
        setPill(starter(tu.answers[0]!));
        setLine(tu.say);
        setState("speaking");
        await say(tu.say, s);
        let res: Res = "missed";
        if (!rec) {
          setState("");
          const ok = await new Promise<boolean>((r) => setSelf(() => (v: boolean) => (setSelf(null), r(v))));
          res = ok ? "memory" : "helped";
          if (!ok) (setFull(tu.answers[0]!), setState("help"), await say(tu.answers[0]!, s, 0.75));
        } else {
          for (let go = 0, asks = 0; go < 2; go++) {
            const heard = await hear(s);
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
      }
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
      </div>

      {phase === "on" && (
        <div className="call-you">
          <small>{t.you}</small>
          <span className="call-hint">{t.finish}</span>
          <span className="call-pill" lang={play.lang}>
            {pill}
          </span>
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
              <li key={tu.say}>
                {results[i] === "memory" ? "✅" : results[i] === "helped" ? "🟡" : "⭕"} <span lang={play.lang}>{tu.answers[0]}</span>
              </li>
            ))}
          </ul>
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
