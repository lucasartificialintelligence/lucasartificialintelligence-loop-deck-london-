"use client";
import { recLang } from "@/lib/say-check";
/**
 * The 10-second mic test (19 Dec). As a small card the first time you open the call, the hot seat or the path
 * (`first`), and in full on /sound-check. Say one short line; it shows the words heard live, switches this device to
 * the way of listening that works, and asks about earphones (the biggest fix for the app hearing itself). The phone's
 * own reason, in plain words, when it can't hear you.
 */
import { useEffect, useRef, useState } from "react";
import { chime } from "@/lib/audio";
import { inAppBrowser, micReason } from "@/lib/listen";
import { loadMicTest, needsMicTest, noteEarphones, runMicTest, saveMicTest, TEST_LINE, type MicTest as Result } from "@/lib/mic-test";

const T = {
  en: {
    title: "🎙️ 10-second mic test",
    why: "Once on this device, so it hears you properly from the start.",
    start: "Test my mic",
    later: "Later",
    say: (l: string) => `Say: «${l}»`,
    again: (l: string) => `Once more, please: «${l}»`,
    heard: "Heard:",
    ok: "✓ Your mic works.",
    switched: "We switched this device to the way of listening that heard you.",
    fail: "We couldn't hear any words.",
    inApp: "You've opened Loop Deck inside another app, whose browser can't hear you. Tap ⋯ or the share icon and choose \"Open in Chrome\" or \"Open in Safari\".",
    noRec: "This browser can't recognise speech. Use Chrome or Safari for scoring; you can still practise out loud and mark yourself.",
    retry: "Try again",
    ears: "Are you wearing earphones?",
    yes: "Yes",
    no: "No",
    earsTip: "Without earphones the speaker can reach the mic. It still works (the app ignores its own voice), but earphones work best.",
    done: "Done",
    redo: "Test again",
  },
  es: {
    title: "🎙️ Prueba del micro en 10 segundos",
    why: "Una vez en este dispositivo, para que te oiga bien desde el principio.",
    start: "Probar mi micro",
    later: "Luego",
    say: (l: string) => `Di: «${l}»`,
    again: (l: string) => `Otra vez, por favor: «${l}»`,
    heard: "Oigo:",
    ok: "✓ Tu micro funciona.",
    switched: "Hemos cambiado este dispositivo a la forma de escuchar que te oyó.",
    fail: "No hemos oído ninguna palabra.",
    inApp: "Has abierto Loop Deck dentro de otra app y su navegador no puede oírte. Toca ⋯ o el icono de compartir y elige «Abrir en Chrome» o «Abrir en Safari».",
    noRec: "Este navegador no reconoce la voz. Usa Chrome o Safari para la nota; puedes practicar en voz alta igual y puntuarte tú.",
    retry: "Probar otra vez",
    ears: "¿Llevas auriculares?",
    yes: "Sí",
    no: "No",
    earsTip: "Sin auriculares el altavoz puede llegar al micro. Funciona igual (la app ignora su propia voz), pero con auriculares va mejor.",
    done: "Listo",
    redo: "Probar otra vez",
  },
};

const SKIP = "loopdeck.mictestLater";

/** ui: the language of the screens; learn: the language you're learning (what you'll say). */
export default function MicTest({ ui, learn, first = false }: { ui: "en" | "es"; learn: "en" | "es"; first?: boolean }) {
  const t = T[ui];
  const line = TEST_LINE[learn];
  const [show, setShow] = useState(!first);
  const [stage, setStage] = useState<"idle" | "first" | "retry" | "done">("idle");
  const [words, setWords] = useState("");
  const [res, setRes] = useState<(Result & { heard?: string }) | null>(null);
  const [ears, setEars] = useState<boolean | null>(null);
  const [retried, setRetried] = useState(false);
  const ctl = useRef<AbortController | null>(null);

  useEffect(() => {
    if (first) {
      // The first-visit card: only on a device that hasn't passed, and not again this session after "Later".
      let later = false;
      try {
        later = sessionStorage.getItem(SKIP) === "1";
      } catch {
        /* private mode */
      }
      setShow(needsMicTest() && !later);
    } else setRes(loadMicTest());
    return () => ctl.current?.abort();
  }, [first]);

  if (!show) return null;
  if (inAppBrowser()) return <div className={`mictest ${first ? "first" : ""}`}><p className="flag">{t.inApp}</p></div>;

  const run = async () => {
    ctl.current?.abort();
    const c = new AbortController();
    ctl.current = c;
    setWords("");
    setRes(null);
    setRetried(false);
    chime();
    const r = await runMicTest(recLang(learn), c.signal, setWords, (st) => (setStage(st), st === "retry" && (setRetried(true), chime())));
    setStage("done");
    setRes(r);
    saveMicTest({ at: r.at, ok: r.ok, path: r.path, reason: r.reason });
  };
  const answerEars = (v: boolean) => {
    setEars(v);
    noteEarphones(v);
  };
  const later = () => {
    try {
      sessionStorage.setItem(SKIP, "1");
    } catch {
      /* private mode */
    }
    setShow(false);
  };

  return (
    <div className={`mictest ${first ? "first" : ""}`} lang={ui}>
      <h3>{t.title}</h3>
      {stage === "idle" && !res && (
        <>
          <p className="note">{t.why}</p>
          <div className="row">
            <button className="btn" onClick={() => void run()}>
              {t.start}
            </button>
            {first && (
              <button className="btn ghost" onClick={later}>
                {t.later}
              </button>
            )}
          </div>
        </>
      )}
      {(stage === "first" || stage === "retry") && (
        <>
          <p className="mictest-say" lang={learn}>
            {stage === "first" ? t.say(line) : t.again(line)}
          </p>
          <p className={`mictest-heard ${words ? "has" : ""}`} lang={learn} aria-live="polite">
            {words ? (
              <>
                <small>{t.heard}</small> {words}
              </>
            ) : (
              "…"
            )}
          </p>
        </>
      )}
      {res && (
        <>
          {res.ok ? (
            <p className="mictest-ok">
              {t.ok} {res.heard && <i lang={learn}>«{res.heard}»</i>}
              {res.path === "words" && retried && <small> {t.switched}</small>}
            </p>
          ) : (
            <p className="flag">
              {res.reason === "no-recognition" ? t.noRec : `${t.fail} ${res.reason && res.reason !== "no-recognition" ? micReason(res.reason, ui) : ""}`}
            </p>
          )}
          {res.ok && ears === null && (
            <div className="mictest-ears">
              <span>{t.ears}</span>
              <button className="btn small" onClick={() => answerEars(true)}>
                {t.yes}
              </button>
              <button className="btn ghost small" onClick={() => answerEars(false)}>
                {t.no}
              </button>
            </div>
          )}
          {ears === false && <p className="note">{t.earsTip}</p>}
          <div className="row">
            {!res.ok && (
              <button className="btn" onClick={() => void run()}>
                {t.retry}
              </button>
            )}
            {res.ok && !first && (
              <button className="btn ghost small" onClick={() => void run()}>
                {t.redo}
              </button>
            )}
            {first && (res.ok ? ears !== null : true) && (
              <button className="btn ghost small" onClick={() => setShow(false)}>
                {t.done}
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
}
