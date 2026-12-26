"use client";
import { recLang } from "@/lib/say-check";
import "@/styles/feat-wbuild.css";
/**
 * From memory, in three steps (the owner, 17 Dec: fade-out speaking). Each sentence three times: with the answer on
 * show, with only its first word, then cold, from the cue alone. Say it right (most of its words) and it moves to the
 * next step; miss and you stay, hear it, and try again. Nothing moves on by itself. Used in every hack box and in the
 * daily warm-up of your traps (`onCold` marks one as fixed).
 */
import { useEffect, useMemo, useRef, useState } from "react";
import { chime, ding, speak } from "@/lib/audio";
import { canRecognise, listen, micReason } from "@/lib/listen";
import { spokenMatch, tileWords } from "@/lib/wordbank";

export type FadeItem = { key: string; cue: string; answer: string; answers?: string[] };

const T = {
  es: { title: "De memoria, en 3 pasos", brief: "Cada frase tres veces: viéndola, con solo la primera palabra, y de memoria.", steps: ["Viéndola", "Primera palabra", "De memoria"], say: "Di en inglés:", speak: "🎙️ Hablar", listening: "Te escucho…", hear: "🔊 Escúchala", heard: "Oí:", ok: "✓ ¡Eso es!", miss: "Casi. Escúchala y otra vez.", none: "No te he oído.", next: "Siguiente paso →", nextItem: "Siguiente frase →", skip: "Saltar esta frase", done: "¡Hecho!", doneHint: (a: number, b: number) => `${a} de ${b} frases dichas de memoria.`, again: "↺ Otra vez", noRec: "Este navegador no puede oírte: ábrelo en Chrome o Safari." },
  en: { title: "From memory, in 3 steps", brief: "Each sentence three times: seeing it, with just the first word, then from memory.", steps: ["See it", "First word", "From memory"], say: "Say in Spanish:", speak: "🎙️ Speak", listening: "Listening…", hear: "🔊 Hear it", heard: "Heard:", ok: "✓ That's it!", miss: "Nearly. Hear it and try again.", none: "I didn't hear you.", next: "Next step →", nextItem: "Next sentence →", skip: "Skip this sentence", done: "Done!", doneHint: (a: number, b: number) => `${a} of ${b} sentences said from memory.`, again: "↺ Again", noRec: "This browser can't hear you: open it in Chrome or Safari." },
};

export default function FadeOut({ items, lang, ui, title, brief, onCold, max = 6 }: { items: FadeItem[]; lang: "en" | "es"; ui: "en" | "es"; title?: string; brief?: string; onCold?: (key: string) => void; max?: number }) {
  const t = T[ui];
  // Whole sentences only (a hack opens with single words), and the last ones: by then the sentence is built up.
  const list = useMemo(() => items.filter((x) => tileWords(x.answer).length >= 3 && tileWords(x.answer).length <= 12).slice(-max), [items, max]);
  const [i, setI] = useState(0);
  const [step, setStep] = useState(0);
  const [state, setState] = useState<"wait" | "listening" | "ok" | "miss">("wait");
  const [heard, setHeard] = useState<{ text: string; reason: string | null } | null>(null);
  const [cold, setCold] = useState(0);
  const [rec, setRec] = useState(true);
  const ctl = useRef<AbortController | null>(null);
  useEffect(() => setRec(canRecognise()), []);
  if (!list.length) return null;
  const done = i >= list.length;
  const it = list[Math.min(i, list.length - 1)]!;

  const say = (text: string) => {
    ctl.current?.abort();
    const c = new AbortController();
    ctl.current = c;
    void speak(text, { lang, voice: "a", flavour: "spain", rate: 0.9, signal: c.signal }).catch(() => {});
  };
  const shown = step === 0 ? it.answer : step === 1 ? `${tileWords(it.answer)[0]} …` : "";
  const hear = async () => {
    setState("listening");
    chime();
    const h = await listen({ ms: 8000, signal: new AbortController().signal, lang: recLang(lang) }).catch(() => null);
    const text = h?.text.trim() ?? "";
    setHeard({ text, reason: h?.error ?? null });
    const score = text ? Math.max(...(it.answers?.length ? it.answers : [it.answer]).map((a) => spokenMatch(text, a))) : 0;
    if (score >= 0.8) {
      ding();
      setState("ok");
    } else {
      setState("miss");
      say(it.answer);
    }
  };
  const advance = () => {
    setHeard(null);
    setState("wait");
    if (step < 2) return setStep(step + 1);
    setCold((n) => n + 1);
    onCold?.(it.key);
    setStep(0);
    setI(i + 1);
  };
  const skip = () => {
    setHeard(null);
    setState("wait");
    setStep(0);
    setI(i + 1);
  };

  return (
    <section className="fade card" aria-label={title ?? t.title}>
      <header className="fade-head">
        <span className="fade-badge" aria-hidden="true">
          🎯
        </span>
        <strong>{title ?? t.title}</strong>
        <span className="fade-count">
          {Math.min(i + 1, list.length)}/{list.length}
        </span>
      </header>
      <p className="fade-brief">{brief ?? t.brief}</p>
      {done ? (
        <div className="fade-done">
          <strong>🎉 {t.done}</strong>
          <p>{t.doneHint(cold, list.length)}</p>
          <button className="btn ghost" onClick={() => (setI(0), setStep(0), setCold(0))}>
            {t.again}
          </button>
        </div>
      ) : (
        <>
          <ol className="fade-steps" aria-label={t.steps.join(", ")}>
            {t.steps.map((s, k) => (
              <li key={s} className={k < step ? "done" : k === step ? "now" : ""}>
                {s}
              </li>
            ))}
          </ol>
          <p className="wbuild-cue" lang={ui}>
            <span>{t.say}</span> {it.cue}
          </p>
          <div className={`fade-answer step${step}`} lang={lang} aria-live="polite">
            {step < 2 ? shown : "· · ·"}
          </div>
          {!rec && <p className="flag">{t.noRec}</p>}
          {heard && (
            <p className={state === "ok" ? "earcheck-ok" : "earcheck-bad"} role="status">
              {heard.text ? `${t.heard} «${heard.text}» · ${state === "ok" ? t.ok : t.miss}` : `${t.none} ${heard.reason ? micReason(heard.reason, ui) : ""}`}
            </p>
          )}
          <div className="fade-actions">
            {state !== "ok" ? (
              <button className="btn big-step" onClick={() => void hear()} disabled={state === "listening" || !rec}>
                {state === "listening" ? t.listening : t.speak}
              </button>
            ) : (
              <button className="btn big-step" onClick={advance}>
                {step < 2 ? t.next : t.nextItem}
              </button>
            )}
            <button className="btn ghost" onClick={() => say(it.answer)}>
              {t.hear}
            </button>
            <button className="btn ghost" onClick={skip}>
              {t.skip}
            </button>
          </div>
        </>
      )}
    </section>
  );
}
