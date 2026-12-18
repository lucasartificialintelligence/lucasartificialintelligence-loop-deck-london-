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

const T = {
  en: {
    how: "How it works",
    steps: [
      "You hear a sentence in English. Say it out loud in Spanish when you hear the chime.",
      "Then you hear the right answer, and your phone shows how close you were.",
      "Earphones and a quiet spot help the phone hear you. Loop Deck keeps no recordings of your voice.",
    ],
    sounds: [
      "You hear a Spanish word, slowly. Say it back out loud when you hear the chime.",
      "Your phone shows how close you were, with a tip on where your mouth and tongue go.",
      "Earphones and a quiet spot help the phone hear you. Loop Deck keeps no recordings of your voice.",
    ],
    letters: [
      "You hear a letter's name the Spanish way. Say it back out loud when you hear the chime.",
      "Your phone shows how close you were. Then you spell a few real words, letter by letter.",
      "Earphones and a quiet spot help the phone hear you. Loop Deck keeps no recordings of your voice.",
    ],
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
    steps: [
      "Oyes una frase en español. Cuando suene el pitido, dila en inglés en voz alta.",
      "Luego oyes la respuesta buena y el móvil te dice cómo te salió.",
      "Con cascos y en un sitio tranquilo, el móvil te oye mejor. Loop Deck no guarda grabaciones de tu voz.",
    ],
    sounds: [
      "Oyes una palabra en inglés, despacio. Cuando suene el pitido, repítela en voz alta.",
      "El móvil te dice cómo te salió, con un consejo sobre dónde van la boca y la lengua.",
      "Con cascos y en un sitio tranquilo, el móvil te oye mejor. Loop Deck no guarda grabaciones de tu voz.",
    ],
    letters: [
      "Oyes el nombre de una letra a la inglesa. Cuando suene el pitido, repítelo en voz alta.",
      "El móvil te dice cómo te salió. Luego deletreas unas palabras reales, letra a letra.",
      "Con cascos y en un sitio tranquilo, el móvil te oye mejor. Loop Deck no guarda grabaciones de tu voz.",
    ],
    test: "🎙️ Probar el micrófono",
    say: "Di «hello, good morning» ahora…",
    ok: "✓ Funciona. Oímos:",
    none: "No hemos oído ninguna palabra.",
    tips: "Mira que el navegador tenga permiso para el micrófono (el 🔒 o ⓘ junto a la dirección), cierra otras apps que lo usen y prueba otra vez.",
    noRec: "Este navegador no puede comprobar palabras. Usa Chrome o Safari para la nota; puedes practicar igual y puntuarte tú.",
    inApp: "Has abierto Loop Deck dentro de otra app y su navegador no puede oírte. Toca ⋯ (o el icono de compartir) y elige «Abrir en Chrome» o «Abrir en Safari».",
  },
};

export default function MicCheck({ ui, lang, kind = "lesson" }: { ui: "en" | "es"; lang: string; /** What the lesson asks you to do (18 Dec): the sounds and the alphabet are repeat-after-me, not translation. */ kind?: "lesson" | "sounds" | "letters" }) {
  const t = T[ui];
  const steps = kind === "sounds" ? t.sounds : kind === "letters" ? t.letters : t.steps;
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
