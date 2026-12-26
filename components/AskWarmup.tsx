"use client";
import { recLang } from "@/lib/say-check";
/**
 * Warm-up before a call (19 Dec): ask one question out loud. Folded away until opened; nothing is recorded or kept.
 */
import { useRef, useState } from "react";
import { ding } from "@/lib/audio";
import { canRecognise, listen, releaseMic } from "@/lib/listen";
import { ASK, isQuestion } from "@/lib/ask";

const T = {
  en: { open: "❓ Warm-up: ask one question (30 seconds)", why: "In a real conversation you ask as well as answer. Say this as a question:", ask: "🎙️ Ask it", listening: "Listening…", heard: "Heard:", ok: "✓ That's a question. Ready for the call.", notYet: "That sounded like an answer, not a question. Try starting with:", nothing: "It heard nothing. Tap and ask again.", show: "Show me one way", another: "↻ Another", said: "I asked it", noRec: "This browser can't hear you: ask it out loud, then tap." },
  es: { open: "❓ Calentamiento: haz una pregunta (30 segundos)", why: "En una conversación de verdad también preguntas, no solo contestas. Dilo como pregunta:", ask: "🎙️ Preguntar", listening: "Te escucho…", heard: "Oyó:", ok: "✓ Eso es una pregunta. Listo para la llamada.", notYet: "Eso sonó a respuesta, no a pregunta. Prueba a empezar con:", nothing: "No oyó nada. Toca y pregunta otra vez.", show: "Enséñame una forma", another: "↻ Otra", said: "Ya lo he preguntado", noRec: "Este navegador no puede oírte: pregúntalo en voz alta y toca." },
};

export default function AskWarmup({ ui, learn }: { ui: "en" | "es"; learn: "en" | "es" }) {
  const t = T[ui];
  const set = ASK[learn];
  const [n, setN] = useState(() => Math.floor(Math.random() * set.prompts.length));
  const [state, setState] = useState<"" | "listening" | "ok" | "no" | "none">("");
  const [heard, setHeard] = useState("");
  const [show, setShow] = useState(false);
  const ctl = useRef<AbortController | null>(null);
  const p = set.prompts[n % set.prompts.length]!;

  const ask = async () => {
    ctl.current?.abort();
    const c = new AbortController();
    ctl.current = c;
    setHeard("");
    setState("listening");
    try {
      const h = await listen({ ms: 6000, signal: c.signal, lang: recLang(learn), onWords: setHeard });
      const all = [h.text, ...(h.alts ?? [])].filter(Boolean);
      setHeard(all[0] ?? "");
      if (!all.length) return setState("none");
      if (all.some((x) => isQuestion(x, learn))) {
        ding();
        setState("ok");
      } else setState("no");
    } catch {
      setState("");
    } finally {
      releaseMic();
    }
  };
  const next = () => {
    setN((x) => x + 1);
    setState("");
    setHeard("");
    setShow(false);
  };

  return (
    <details className="ask-warm card">
      <summary>{t.open}</summary>
      <p>{t.why}</p>
      <p className="ask-task">
        <b>{p.task}</b>
      </p>
      <p className="note" lang={learn}>
        {set.starters}
      </p>
      {canRecognise() ? (
        <button className="btn" onClick={() => void ask()} disabled={state === "listening"}>
          {state === "listening" ? t.listening : t.ask}
        </button>
      ) : (
        <>
          <p className="note">{t.noRec}</p>
          <button className="btn" onClick={() => setState("ok")}>
            {t.said}
          </button>
        </>
      )}{" "}
      <button className="btn ghost small" onClick={next}>
        {t.another}
      </button>
      {heard && (
        <p lang={learn}>
          <small>{t.heard}</small> «{heard}»
        </p>
      )}
      {state === "ok" && <p className="ask-ok">{t.ok}</p>}
      {state === "none" && <p className="note">{t.nothing}</p>}
      {state === "no" && (
        <p className="note">
          {t.notYet} <span lang={learn}>{set.starters}</span>
        </p>
      )}
      {show ? (
        <p lang={learn}>
          <b>{p.one}</b>
        </p>
      ) : (
        <button className="btn ghost small" onClick={() => setShow(true)}>
          {t.show}
        </button>
      )}
    </details>
  );
}
