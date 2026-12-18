"use client";
/**
 * Read along (18 Dec): a short story, line by line, the language you're learning on top and yours underneath. Three
 * passes: guess the key words, read along (each word lights up as the voice says it, when the device's voice reports
 * its words; otherwise the whole line lights up), then from memory (your language hidden until you check). Tap any
 * line to hear it. Prints as a handout, with your language or with blank lines to fill in.
 */
import { useEffect, useRef, useState } from "react";
import StoryScene from "./StoryScene";
import { speak } from "@/lib/audio";
import { LEVEL_NAME, tokens, wordAtChar, type Reading } from "@/content/readings";

const T = {
  en: { steps: ["1 · Guess the words", "2 · Read along", "3 · From memory"], guess: "Guess what these mean, then tap to check.", play: "▶ Read it to me", stop: "■ Stop", show: "Show English", hide: "Hide English", tapLine: "Tap any line to hear it.", memory: "Say what each line means, out loud. Then tap to check.", check: "Check", print: "🖨️ Print a handout", blanks: "Blank lines instead of English", speed: "Speed", back: "← All stories", next: "Next step →", done: "Story done. Read it again tomorrow: it gets easier every time." },
  es: { steps: ["1 · Adivina las palabras", "2 · Lee a la vez", "3 · De memoria"], guess: "Adivina qué significan y toca para comprobarlo.", play: "▶ Léemelo", stop: "■ Parar", show: "Ver español", hide: "Ocultar español", tapLine: "Toca cualquier frase para oírla.", memory: "Di qué significa cada frase, en voz alta. Luego toca para comprobarlo.", check: "Comprobar", print: "🖨️ Imprimir una ficha", blanks: "Líneas en blanco en vez del español", speed: "Velocidad", back: "← Todas las historias", next: "Siguiente paso →", done: "Historia terminada. Léela otra vez mañana: cada vez es más fácil." },
};

export default function ReadAlong({ r, learn }: { r: Reading; learn: "es" | "en" }) {
  const ui = learn === "es" ? "en" : "es";
  const src = ui;
  const t = T[ui];
  // Opens straight on the page, like a book (18 Dec); guessing the words first is one tap away.
  const [step, setStep] = useState(1);
  const [pos, setPos] = useState(0);
  const [showSrc, setShowSrc] = useState(true);
  const [seen, setSeen] = useState<number[]>([]);
  const [keysSeen, setKeysSeen] = useState<number[]>([]);
  const [line, setLine] = useState(-1);
  const [word, setWord] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const [rate, setRate] = useState(0.9);
  const [blanks, setBlanks] = useState(false);
  const ctl = useRef<AbortController | null>(null);
  useEffect(() => () => ctl.current?.abort(), []);

  const sayLine = async (i: number, signal: AbortSignal) => {
    const text = r.lines[i]![learn];
    setLine(i);
    setPos(i);
    setWord(-1);
    await speak(text, { lang: learn, voice: "b", flavour: "spain", rate, signal, onWord: (ch) => setWord(wordAtChar(text, ch)) });
    setWord(-1);
  };
  const playFrom = async (i: number, all: boolean) => {
    ctl.current?.abort();
    if (typeof speechSynthesis !== "undefined") speechSynthesis.cancel();
    const c = new AbortController();
    ctl.current = c;
    setPlaying(true);
    try {
      for (let k = i; k < (all ? r.lines.length : i + 1); k++) {
        await sayLine(k, c.signal);
        await new Promise((res) => setTimeout(res, 350));
      }
    } catch {
      /* stopped */
    } finally {
      setPlaying(false);
      setLine(-1);
    }
  };
  const stop = () => {
    ctl.current?.abort();
    if (typeof speechSynthesis !== "undefined") speechSynthesis.cancel();
  };
  const hearWord = (w: string) => {
    stop();
    const c = new AbortController();
    ctl.current = c;
    void speak(w, { lang: learn, voice: "b", flavour: "spain", rate, signal: c.signal }).catch(() => {});
  };

  const look = (r.id.length % 2) as 0 | 1;
  const page = (
    <article className="book-page" lang={learn}>
      <div className="book-art">
        <StoryScene setting={r.setting} look={look} talking={playing && word >= 0} />
      </div>
      <input
        className="book-progress noprint"
        type="range"
        min={0}
        max={r.lines.length - 1}
        value={pos}
        aria-label={ui === "es" ? "Por dónde vas" : "Where you are in the story"}
        onChange={(e) => void playFrom(Number(e.target.value), playing)}
        style={{ ["--p" as string]: `${(100 * pos) / Math.max(1, r.lines.length - 1)}%` }}
      />
      <header className="book-title">
        <h1>{r.title[learn]}</h1>
        <p lang={src}>{r.title[src]}</p>
      </header>
      {step === 0 ? (
        <section className="read-keys noprint">
          <p className="book-hint" lang={ui}>
            {t.guess}
          </p>
          <div className="read-keyrow">
            {r.keys.map((k, i) => (
              <button key={k.es} className={`read-key ${keysSeen.includes(i) ? "open" : ""}`} onClick={() => (setKeysSeen((x) => [...x, i]), hearWord(k[learn]))}>
                <strong lang={learn}>{k[learn]}</strong>
                <span lang={src}>{keysSeen.includes(i) ? k[src] : "?"}</span>
              </button>
            ))}
          </div>
        </section>
      ) : (
        <ol className="book-lines">
          {r.lines.map((l, i) => {
            const open = step === 1 ? showSrc : seen.includes(i);
            return (
              <li key={i} className={line === i ? "now" : ""}>
                {open ? (
                  <span className="book-src" lang={src}>
                    {l[src]}
                  </span>
                ) : (
                  <button className="book-check noprint" lang={ui} onClick={() => setSeen((x) => [...x, i])}>
                    {t.check}
                  </button>
                )}
                <span className="read-blank" aria-hidden="true" />
                <button className="book-line" onClick={() => void playFrom(i, false)}>
                  {tokens(l[learn]).map((tk, j) => (
                    <span key={j}>
                      <span className={line === i && word === j ? "w on" : "w"}>{tk.w}</span>{" "}
                    </span>
                  ))}
                </button>
              </li>
            );
          })}
        </ol>
      )}
      {step === 2 && seen.length === r.lines.length && <p className="book-hint noprint">✅ {t.done}</p>}
    </article>
  );

  return (
    <div className={`readalong${blanks ? " print-blanks" : ""}`} translate="no">
      <div className="read-bar noprint" lang={ui}>
        {playing ? (
          <button className="btn" onClick={stop}>
            {t.stop}
          </button>
        ) : (
          <button className="btn" onClick={() => void playFrom(step === 0 ? 0 : pos, true)}>
            {t.play}
          </button>
        )}
        <span className="read-steps" role="tablist">
          {t.steps.map((st, i) => (
            <button key={st} role="tab" aria-selected={step === i} className={`rp-chip small ${step === i ? "on" : ""}`} onClick={() => (stop(), setStep(i), setShowSrc(i !== 2))}>
              {st}
            </button>
          ))}
        </span>
        {step === 1 && (
          <button className="btn ghost small" onClick={() => setShowSrc((v) => !v)}>
            {showSrc ? t.hide : t.show}
          </button>
        )}
        <label className="note">
          {t.speed}{" "}
          <select value={rate} onChange={(e) => setRate(Number(e.target.value))}>
            <option value={0.75}>0.75×</option>
            <option value={0.9}>0.9×</option>
            <option value={1.05}>1×</option>
          </select>
        </label>
      </div>
      <p className="note noprint read-tip" lang={ui}>
        {step === 0 ? t.guess : step === 1 ? t.tapLine : t.memory}
      </p>
      {page}
      <div className="row read-print noprint" lang={ui}>
        <button className="btn ghost" onClick={() => (setStep(1), setShowSrc(true), setTimeout(() => window.print(), 50))}>
          {t.print}
        </button>
        <label className="note">
          <input type="checkbox" checked={blanks} onChange={(e) => setBlanks(e.target.checked)} /> {t.blanks}
        </label>
      </div>
    </div>
  );
}
