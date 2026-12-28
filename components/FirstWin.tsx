"use client";
/**
 * Your first win (28 Dec, Gemini's sprint pick #2: "if a learner doesn't hear themselves nail a real phrase within five
 * minutes, nothing else matters"). One real phrase: hear it, say it, ding. Up to three tries, slower after a miss, and a
 * say-it-then-tap way when the phone can't listen. Nothing is recorded or saved except that the win happened.
 */
import { useRef, useState } from "react";
import { chime, ding, speak } from "@/lib/audio";
import { canRecognise, listen } from "@/lib/listen";
import { normEs } from "@/lib/spanish";
import "@/styles/feat-goal.css";

const PHRASE = {
  es: { say: "Hola, ¿qué tal?", means: "Hi, how are you?", lang: "es" as const, rec: "es-ES" },
  en: { say: "Hi, how are you?", means: "Hola, ¿qué tal?", lang: "en" as const, rec: "en-GB" },
};
export const FIRST_WIN_KEY = "loopdeck.firstwin";

const normEn = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z' ]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
/** Most of the phrase's words heard, in any of the phone's readings. */
export function firstWinHit(course: "en" | "es", readings: string[]): boolean {
  const norm = course === "es" ? normEs : normEn;
  const want = norm(PHRASE[course].say).split(" ");
  return readings.some((r) => {
    const got = new Set(norm(r).split(" "));
    return want.filter((w) => got.has(w)).length / want.length >= 0.75;
  });
}

export default function FirstWin({ course }: { course: "en" | "es" }) {
  const p = PHRASE[course];
  const en = course === "es"; // the Spanish course reads English
  const [state, setState] = useState<"idle" | "hear" | "you" | "win" | "again" | "self">("idle");
  const [heard, setHeard] = useState("");
  const [secs, setSecs] = useState(0);
  const t0 = useRef(0);
  const ctl = useRef<AbortController | null>(null);

  const say = (rate: number, signal: AbortSignal) => speak(p.say, { lang: p.lang, voice: "a", sex: "f", flavour: course === "es" ? "spain" : "neutral", rate, signal });
  const win = () => {
    ding();
    setSecs(Math.max(1, Math.round((Date.now() - t0.current) / 1000)));
    setState("win");
    try {
      localStorage.setItem(FIRST_WIN_KEY, new Date().toISOString());
    } catch {
      /* private mode */
    }
  };
  const go = async () => {
    ctl.current?.abort();
    const c = new AbortController();
    ctl.current = c;
    t0.current = Date.now();
    try {
      for (let tries = 0; tries < 3; tries++) {
        setState("hear");
        await say(tries ? 0.75 : 0.9, c.signal);
        if (!canRecognise()) return setState("self");
        setState("you");
        chime();
        const h = await listen({ ms: 6000, signal: c.signal, lang: p.rec, expect: 4 });
        if (h.error === "not-allowed" || h.error === "audio-capture" || h.error === "service-not-allowed") return setState("self");
        setHeard(h.text);
        if (firstWinHit(course, [h.text, ...h.alts])) return win();
        setState("again");
        await new Promise((r) => setTimeout(r, 1200));
      }
      setState("self");
    } catch {
      setState("idle");
    }
  };

  const T = en
    ? { h: "Your first win: one real phrase, right now", lead: "Hear it, say it out loud, hear the ding. About a minute.", btn: "▶ Say my first phrase", hear: "Listen…", you: "🎙️ Your turn: say it out loud", again: "Nearly. Once more, a little slower:", self: "Say it out loud after the voice, then tap:", said: "✓ I said it", win: (n: number) => `Ding! That's your first Spanish sentence, in ${n} seconds.`, next: "Next: your first conversation →", heardL: "The phone heard" }
    : { h: "Tu primera victoria: una frase de verdad, ahora mismo", lead: "Escúchala, dila en voz alta y oye el ding. Un minuto, más o menos.", btn: "▶ Decir mi primera frase", hear: "Escucha…", you: "🎙️ Tu turno: dila en voz alta", again: "Casi. Otra vez, un poco más despacio:", self: "Dila en voz alta después de la voz y pulsa:", said: "✓ La he dicho", win: (n: number) => `¡Ding! Tu primera frase en inglés, en ${n} segundos.`, next: "Lo siguiente: tu primera conversación →", heardL: "El móvil oyó" };
  const next = course === "es" ? "/spanish/es01" : "/lesson/l01";

  return (
    <section className={`card first-win${state === "win" ? " won" : ""}`} lang={en ? "en" : "es"}>
      <h2>⭐ {T.h}</h2>
      <p className="first-phrase">
        <b lang={p.lang}>{p.say}</b> <span className="muted">= {p.means}</span>
      </p>
      {state === "idle" && (
        <>
          <p className="note">{T.lead}</p>
          <button className="btn first-go" onClick={() => void go()}>
            {T.btn}
          </button>
        </>
      )}
      {state === "hear" && <p aria-live="polite">🔊 {T.hear}</p>}
      {state === "you" && (
        <p className="es-pill es-pill-speak" aria-live="polite">
          {T.you}
        </p>
      )}
      {state === "again" && (
        <p aria-live="polite">
          {T.again}
          {heard && (
            <small className="muted">
              {" "}
              ({T.heardL}: «{heard}»)
            </small>
          )}
        </p>
      )}
      {state === "self" && (
        <>
          <p>{T.self}</p>
          <button className="btn" onClick={win}>
            {T.said}
          </button>
        </>
      )}
      {state === "win" && (
        <>
          <p className="first-won" aria-live="polite">
            🎉 {T.win(secs)}
          </p>
          <a className="btn" href={next}>
            {T.next}
          </a>
        </>
      )}
    </section>
  );
}
