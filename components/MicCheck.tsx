"use client";
/**
 * Before a lesson starts: what's about to happen, in three lines, and a one-tap microphone test (the owner, 17 Dec:
 * "they need a bit more explanation before you start… the microphone is not picking up the sound of customers").
 * The test listens for a few seconds in the lesson's language and shows the words it heard, or the phone's own reason
 * in plain words, with the fix. Nothing from the test is saved.
 */
import { useState } from "react";
import { chime } from "@/lib/audio";
import { canRecognise, inAppBrowser, listen, micReason } from "@/lib/listen";
import { useEffect } from "react";
import { HOW } from "@/lib/howto";

const T = {
  en: {
    how: "How it works",
    chip: "🎙️ Mic: check",
    chipOk: "🎙️ Mic: ready",
    chipBad: "🎙️ Mic: check it",
    test: "🎙️ Test my microphone",
    say: "Say “hola, buenos días” now…",
    ok: "✓ Working. We heard:",
    none: "We didn't hear any words.",
    tips: "Check the browser allowed the microphone (the 🔒 or ⓘ next to the address), close other apps using it, and try again.",
    noRec: "This browser can't check words. Use Chrome or Safari for scoring; you can still practise and mark yourself.",
    inApp: "You've opened Loop Deck inside another app, and its browser can't hear you. Tap ⋯ (or the share icon) and choose “Open in Chrome” or “Open in Safari”.",
  },
  es: {
    how: "Cómo funciona",
    chip: "🎙️ Micro: probar",
    chipOk: "🎙️ Micro: listo",
    chipBad: "🎙️ Micro: revisar",
    test: "🎙️ Probar el micrófono",
    say: "Di «hello, good morning» ahora…",
    ok: "✓ Funciona. Oímos:",
    none: "No hemos oído ninguna palabra.",
    tips: "Mira que el navegador tenga permiso para el micrófono (el 🔒 o ⓘ junto a la dirección), cierra otras apps que lo usen y prueba otra vez.",
    noRec: "Este navegador no puede comprobar palabras. Usa Chrome o Safari para la nota; puedes practicar igual y puntuarte tú.",
    inApp: "Has abierto Loop Deck dentro de otra app y su navegador no puede oírte. Toca ⋯ (o el icono de compartir) y elige «Abrir en Chrome» o «Abrir en Safari».",
  },
};

export default function MicCheck({ ui, lang, kind = "lesson", compact }: { ui: "en" | "es"; lang: string; /** What the lesson asks you to do (18 Dec): the sounds and the alphabet are repeat-after-me, not translation. */ kind?: "lesson" | "sounds" | "letters"; /** A small status chip beside Start (18 Dec, Gemini: "only expand the troubleshooter if it fails"). */ compact?: boolean }) {
  const t = T[ui];
  const steps = HOW[ui][kind];
  const [state, setState] = useState<"idle" | "listening" | { heard: string; reason: string | null }>("idle");
  // Read after load, so the server's page and the phone's agree.
  const [env, setEnv] = useState<{ rec: boolean; inApp: boolean }>({ rec: true, inApp: false });
  useEffect(() => setEnv({ rec: canRecognise(), inApp: inAppBrowser() }), []);
  const test = async () => {
    setState("listening");
    chime();
    try {
      const h = await listen({ ms: 5000, signal: new AbortController().signal, lang });
      setState({ heard: h.text.trim(), reason: h.error });
    } catch (e) {
      setState({ heard: "", reason: (e as Error).name === "NotAllowedError" ? "not-allowed" : "audio-capture" });
    }
  };
  if (compact) {
    if (env.inApp || !env.rec) return <span className="micchip bad" role="status" title={env.inApp ? t.inApp : t.noRec}>{t.chipBad}</span>;
    const ok = typeof state === "object" && !!state.heard;
    const bad = typeof state === "object" && !state.heard;
    return (
      <span className="micwrap">
        <button className={`micchip${ok ? " ok" : bad ? " bad" : ""}`} onClick={() => void test()} disabled={state === "listening"}>
          {state === "listening" ? t.say : ok ? t.chipOk : bad ? t.chipBad : t.chip}
        </button>
        {ok && <span className="micchip-heard">«{(state as { heard: string }).heard}»</span>}
        {bad && (
          <p className="miccheck-bad micchip-help" role="status">
            {t.none} {(state as { reason: string | null }).reason ? micReason((state as { reason: string }).reason, ui) : ""} {t.tips}
          </p>
        )}
      </span>
    );
  }
  return (
    <section className="miccheck card">
      <strong className="miccheck-title">{t.how}</strong>
      <ol>
        {steps.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ol>
      {env.inApp && <p className="flag">{t.inApp}</p>}
      {!env.rec ? (
        <p className="note">{t.noRec}</p>
      ) : (
        <div className="miccheck-test">
          <button className="btn ghost" onClick={() => void test()} disabled={state === "listening"}>
            {state === "listening" ? t.say : t.test}
          </button>
          {typeof state === "object" &&
            (state.heard ? (
              <p className="miccheck-ok" role="status">
                {t.ok} «{state.heard}»
              </p>
            ) : (
              <p className="miccheck-bad" role="status">
                {t.none} {state.reason ? micReason(state.reason, ui) : ""} {t.tips}
              </p>
            ))}
        </div>
      )}
    </section>
  );
}
