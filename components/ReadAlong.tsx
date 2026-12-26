"use client";
import { recLang } from "@/lib/say-check";
import "@/styles/feat-book.css";
import "@/styles/feat-read.css";
/**
 * Read along (18 Dec): a short story, line by line, the language you're learning on top and yours underneath. Three
 * passes: guess the key words, read along (each word lights up as the voice says it, when the device's voice reports
 * its words; otherwise the whole line lights up), then from memory (your language hidden until you check). Tap any
 * line to hear it. Prints as a handout, with your language or with blank lines to fill in.
 */
import ShadowToggle, { useShadow } from "./ShadowToggle";
import { shadowGap } from "@/lib/shadow";
import { useEffect, useRef, useState } from "react";
import StoryScene from "./StoryScene";
import { chime, ding, speak, wait } from "@/lib/audio";
import { audioSession, canRecognise, listen, micReason, primeMic, releaseMic } from "@/lib/listen";
import { gradeLine, wordsToPractise, type LineResult, type WordMark } from "@/lib/readaloud";
import { lineFinished, progress, spill, words as spokenWords } from "@/lib/follow";
import { noteTrouble } from "@/lib/trouble";
import { checkGap, gapHint, gapIndexes, splitToken, type GapMark } from "@/lib/gapfill";
import { LEVEL_NAME, tokens, wordAtChar, type Reading } from "@/content/readings";

const T = {
  en: { steps: ["Guess the words", "Listen & read along", "From memory", "🎤 Read it aloud", "Fill the gaps"], follow: "🎤 Start reading: I’ll follow you", following: "■ Stop", listening: "Listening… read this line", followTip: "Tap Start and read the story out loud, at your own pace. The phone follows your voice line by line and marks every word: nothing is read to you.", gapTip: "Type the missing words. The first letter is there to help.", gapShow: "Show", gapHear: "🔊 Hear it", gapFirst: "right first time", gapAgain: "↺ Empty the gaps and try again", gapNudge: "Nearly: watch the accent.", gapLabel: "Missing word", aloud: "Tap 🎤 and read the line out loud at your own pace. The phone stops listening when you stop, then marks every word.", startAloud: "🎤 Read line 1", nextAloud: "🎤 Read the next line", hearLine: "🔊 Hear", readLine: "🎤 Read", tapWord: "Tap any word to hear it slowly.", stopAloud: "■ Stop", yourTurn: "🎙️ Your turn: read the line", report: "Your reading report", estimate: "The phone’s estimate, not a certificate. Loop Deck keeps no recordings of your voice.", practise: "Words to practise (tap to hear):", again: "↺ Read it again from your weakest line", lineAgain: "↺ This line again", noMic: "This browser can’t hear you. Open the page in Chrome or Safari to read aloud.", legend: "🟢 clear · 🟡 nearly · 🔴 missed", noHear: "I couldn’t hear anything. Check the microphone is allowed for this site, then tap 🎤 again.", guess: "Guess what these mean, then tap to check.", play: "▶ Read it to me", stop: "■ Stop", show: "Show English", hide: "Hide English", tapLine: "Tap any line to hear it.", memory: "Say what each line means, out loud. Then tap to check.", check: "Check", print: "🖨️ Print a handout", blanks: "Blank lines instead of English", speed: "Speed", back: "← All stories", next: "Next step →", done: "Story done. Read it again tomorrow: it gets easier every time." },
  es: { steps: ["Adivina las palabras", "Escucha y lee", "De memoria", "🎤 Léelo en voz alta", "Rellena los huecos"], follow: "🎤 Empieza a leer: yo te sigo", following: "■ Parar", listening: "Escuchando… lee esta frase", followTip: "Pulsa Empezar y lee la historia en voz alta, a tu ritmo. El móvil sigue tu voz frase a frase y marca cada palabra: no te lee nada.", gapTip: "Escribe las palabras que faltan. La primera letra te ayuda. Si solo falla una tilde, cuenta como bien.", gapShow: "Ver", gapHear: "🔊 Oír", gapFirst: "bien a la primera", gapAgain: "↺ Vaciar los huecos y repetir", gapNudge: "Casi: ojo con la tilde.", gapLabel: "Palabra que falta", aloud: "Toca 🎤 y lee la frase en voz alta, a tu ritmo. El móvil deja de escuchar cuando paras y marca cada palabra.", startAloud: "🎤 Leer la frase 1", nextAloud: "🎤 Leer la siguiente frase", hearLine: "🔊 Oír", readLine: "🎤 Leer", tapWord: "Toca una palabra para oírla despacio.", stopAloud: "■ Parar", yourTurn: "🎙️ Te toca: lee la frase", report: "Tu informe de lectura", estimate: "Es la estimación del móvil, no un certificado. Loop Deck no guarda grabaciones de tu voz.", practise: "Palabras para practicar (toca para oírlas):", again: "↺ Léela otra vez desde tu frase más floja", lineAgain: "↺ Esta frase otra vez", noMic: "Este navegador no puede oírte. Abre la página en Chrome o Safari para leer en voz alta.", legend: "🟢 clara · 🟡 casi · 🔴 no se oyó", noHear: "No te he oído. Comprueba que el micrófono está permitido para esta web y vuelve a pulsar 🎤.", guess: "Adivina qué significan y toca para comprobarlo.", play: "▶ Léemelo", stop: "■ Parar", show: "Ver español", hide: "Ocultar español", tapLine: "Toca cualquier frase para oírla.", memory: "Di qué significa cada frase, en voz alta. Luego toca para comprobarlo.", check: "Comprobar", print: "🖨️ Imprimir una ficha", blanks: "Líneas en blanco en vez del español", speed: "Velocidad", back: "← Todas las historias", next: "Siguiente paso →", done: "Historia terminada. Léela otra vez mañana: cada vez es más fácil." },
};

type SR = { lang: string; continuous: boolean; interimResults: boolean; maxAlternatives: number; start(): void; abort(): void; onresult: ((e: { results: unknown }) => void) | null; onerror: ((e: { error?: string }) => void) | null; onend: (() => void) | null };

export default function ReadAlong({ r, learn }: { r: Reading; learn: "es" | "en" }) {
  const ui = learn === "es" ? "en" : "es";
  const [, shadowRef] = useShadow();
  const src = ui;
  const t = T[ui];
  // Opens straight on the page, like a book (18 Dec); guessing the words first is one tap away.
  // Opens on reading aloud (18 Dec): the learner reads, the phone listens. Listening to it is one tap away.
  const [step, setStep] = useState(3);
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
  // Read it aloud (18 Dec): one result per line, and which line is listening now.
  const [results, setResults] = useState<(LineResult | undefined)[]>([]);
  const [hearing, setHearing] = useState(-1);
  const [reading, setReading] = useState(false);
  const [micNote, setMicNote] = useState("");
  const [rec, setRec] = useState(true);
  // Fill the gaps (18 Dec): what was typed in each gap, how it was marked, and how many tries it took.
  type Gap = { typed: string; mark?: GapMark | "shown"; tries: number };
  const [gaps, setGaps] = useState<Record<string, Gap>>({});
  const gapsOf = (i: number) => gapIndexes(r.lines[i]![learn], learn, r.level);
  const allGaps = r.lines.flatMap((_, i) => gapsOf(i).map((j) => `${i}:${j}`));
  const gapDone = allGaps.length > 0 && allGaps.every((k) => gaps[k]?.mark && gaps[k]!.mark !== "wrong");
  const firstTime = allGaps.filter((k) => (gaps[k]?.mark === "ok" || gaps[k]?.mark === "accent") && gaps[k]!.tries <= 1).length;
  const tryGap = (i: number, j: number, typed: string) => {
    const k = `${i}:${j}`;
    const answer = splitToken(tokens(r.lines[i]![learn])[j]!.w).word;
    if (!typed.trim() || gaps[k]?.mark === "ok" || gaps[k]?.mark === "accent" || gaps[k]?.mark === "shown") return;
    const mark = checkGap(typed, answer);
    setGaps((g) => ({ ...g, [k]: { typed: mark === "wrong" ? typed : answer, mark, tries: (g[k]?.tries ?? 0) + 1 } }));
    if (mark !== "wrong") ding();
  };
  const showGaps = (i: number) => {
    const line = r.lines[i]![learn];
    setGaps((g) => {
      const n = { ...g };
      for (const j of gapsOf(i)) {
        const k = `${i}:${j}`;
        if (n[k]?.mark === "ok" || n[k]?.mark === "accent") continue;
        n[k] = { typed: splitToken(tokens(line)[j]!.w).word, mark: "shown", tries: (n[k]?.tries ?? 0) + 1 };
      }
      return n;
    });
    noteTrouble({ key: `gap:${r.id}:${i}`, kind: "phrase", lang: learn, label: line, href: `/leer/${r.id}${learn === "es" ? "?c=es" : ""}` }, 0);
  };
  useEffect(() => setRec(canRecognise()), []);
  // Follow mode (18 Dec): one tap, then the phone listens continuously and moves on when each line has been read.
  const [following, setFollowing] = useState(false);
  const [live, setLive] = useState<{ i: number; marks: WordMark[] } | null>(null);
  const follow = (from = 0) => {
    stop();
    const R = ((window as unknown as { SpeechRecognition?: new () => SR }).SpeechRecognition || (window as unknown as { webkitSpeechRecognition?: new () => SR }).webkitSpeechRecognition) as (new () => SR) | undefined;
    if (!R) return setMicNote(t.noMic);
    const c = new AbortController();
    ctl.current = c;
    setMicNote("");
    setFollowing(true);
    setResults((xs) => xs.slice(0, from));
    let i = from;
    let carried: string[] = [];
    let heard: string[] = [];
    let quietSince = performance.now();
    let empties = 0;
    setLine(i);
    setPos(i);
    setLive({ i, marks: [] });
    const sr = new R();
    sr.lang = recLang(learn);
    sr.continuous = true;
    sr.interimResults = true;
    sr.maxAlternatives = 1;
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      clearInterval(tick);
      setFollowing(false);
      setLive(null);
      setLine(-1);
      try {
        sr.abort();
      } catch {
        /* already stopped */
      }
    };
    const advance = () => {
      const text = r.lines[i]![learn];
      const said = [...carried, ...heard];
      const g = gradeLine(text, said.length ? [said.join(" ")] : []);
      const at = i;
      setResults((xs) => {
        const n = [...xs];
        n[at] = g;
        return n;
      });
      if (g.score >= 80) ding();
      noteTrouble({ key: `read:${r.id}:${at}`, kind: "phrase", lang: learn, label: text, href: `/leer/${r.id}${learn === "es" ? "?c=es" : ""}` }, g.score);
      carried = spill(text, said);
      heard = [];
      offset = total;
      i++;
      if (i >= r.lines.length) return finish();
      setLine(i);
      setPos(i);
      setLive({ i, marks: progress(r.lines[i]![learn], carried).marks });
      quietSince = performance.now();
    };
    let total = 0;
    let offset = 0;
    sr.onresult = (e) => {
      const all = Array.from(e.results as ArrayLike<ArrayLike<{ transcript: string }>>).map((x) => x[0]?.transcript ?? "").join(" ");
      const w = spokenWords(all);
      total = w.length;
      heard = w.slice(offset);
      empties = 0;
      quietSince = performance.now();
      const p = progress(r.lines[i]![learn], [...carried, ...heard]);
      setLive({ i, marks: p.marks });
      if (lineFinished(p, 0)) advance();
    };
    sr.onerror = (e) => {
      const err = e.error ?? "";
      if (["not-allowed", "service-not-allowed", "audio-capture", "network"].includes(err)) {
        setMicNote(micReason(err, ui));
        finish();
      }
    };
    sr.onend = () => {
      if (done || c.signal.aborted) return;
      // Browsers stop listening after a pause: keep what this line already heard and listen again.
      carried = [...carried, ...heard];
      heard = [];
      total = 0;
      offset = 0;
      if (++empties > 6) {
        setMicNote(t.noHear);
        return finish();
      }
      try {
        sr.start();
      } catch {
        finish();
      }
    };
    const tick = setInterval(() => {
      if (c.signal.aborted) return finish();
      const said = [...carried, ...heard];
      if (!said.length) return;
      if (lineFinished(progress(r.lines[i]![learn], said), performance.now() - quietSince)) advance();
    }, 300);
    c.signal.addEventListener("abort", finish);
    try {
      sr.start();
    } catch {
      finish();
    }
  };

  // One line per tap (18 Dec): the mic never moves on by itself, so nobody is raced.
  const readAloud = async (from: number, only = true) => {
    stop();
    const c = new AbortController();
    ctl.current = c;
    setReading(true);
    setMicNote("");
    void primeMic();
    let silent = 0;
    try {
      for (let i = from; i < (only ? from + 1 : r.lines.length); i++) {
        const text = r.lines[i]![learn];
        setLine(i);
        setPos(i);
        setHearing(i);
        audioSession("play-and-record");
        chime();
        const h = await listen({ ms: 4000 + text.split(/\s+/).length * 900, signal: c.signal, lang: recLang(learn), expect: text.split(/\s+/).length }).catch(() => null);
        audioSession("playback");
        setHearing(-1);
        if (h?.error && ["not-allowed", "service-not-allowed", "audio-capture", "network"].includes(h.error)) {
          setMicNote(micReason(h.error, ui));
          break;
        }
        // Silence is not a score: hearing nothing twice means the mic is not reaching us.
        if (!h?.text?.trim()) {
          if (++silent >= 2 || only) {
            setMicNote(t.noHear);
            break;
          }
          continue;
        }
        silent = 0;
        const g = gradeLine(text, h ? [h.text, ...(h.alts ?? [])].filter(Boolean) : []);
        setResults((xs) => {
          const n = [...xs];
          n[i] = g;
          return n;
        });
        if (g.score >= 80) ding();
        if (only) setPos(Math.min(i + 1, r.lines.length - 1));
        noteTrouble({ key: `read:${r.id}:${i}`, kind: "phrase", lang: learn, label: text, href: `/leer/${r.id}${learn === "es" ? "?c=es" : ""}` }, g.score);
        await wait(700, c.signal);
      }
    } catch {
      /* stopped */
    } finally {
      releaseMic();
      setReading(false);
      setHearing(-1);
      setLine(-1);
    }
  };

  const sayLine = async (i: number, signal: AbortSignal) => {
    const text = r.lines[i]![learn];
    setLine(i);
    setPos(i);
    setWord(-1);
    await speak(text, { lang: learn, voice: "b", sex: "f", flavour: learn === "es" ? "spain" : "neutral", rate, signal, onWord: (ch) => setWord(wordAtChar(text, ch)) });
    setWord(-1);
    // 26 Dec (#17): Shadow mode, a pause to say the line back.
    if (shadowRef.current && !signal.aborted) await wait(shadowGap(text, rate), signal).catch(() => {});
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
  function stop() {
    ctl.current?.abort();
    if (typeof speechSynthesis !== "undefined") speechSynthesis.cancel();
  }
  const hearWord = (w: string, slow = false) => {
    stop();
    const c = new AbortController();
    ctl.current = c;
    void speak(w.replace(/[^\p{L}\p{N}' ]/gu, ""), { lang: learn, voice: "b", sex: "f", flavour: learn === "es" ? "spain" : "neutral", rate: slow ? 0.75 : rate, signal: c.signal }).catch(() => {});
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
            const open = step === 1 ? showSrc : step >= 3 ? true : seen.includes(i);
            if (step === 4) {
              const gi = gapsOf(i);
              return (
                <li key={i} className={line === i ? "now" : ""}>
                  <span className="book-src" lang={src}>
                    {l[src]}
                  </span>
                  <span className="read-blank" aria-hidden="true" />
                  <div className="book-line book-gapline">
                    {tokens(l[learn]).map((tk, j) => {
                      if (!gi.includes(j)) return <span key={j}>{tk.w} </span>;
                      const part = splitToken(tk.w);
                      const k = `${i}:${j}`;
                      const g = gaps[k];
                      const locked = g?.mark === "ok" || g?.mark === "accent" || g?.mark === "shown";
                      return (
                        <span key={j}>
                          {part.lead}
                          <input
                            className={`gap ${g?.mark ? `gap-${g.mark}` : ""}`}
                            aria-label={t.gapLabel}
                            title={g?.mark === "accent" ? t.gapNudge : undefined}
                            placeholder={gapHint(part.word)}
                            value={g?.typed ?? ""}
                            readOnly={locked}
                            autoCapitalize="off"
                            autoCorrect="off"
                            autoComplete="off"
                            spellCheck={false}
                            size={Math.max(3, [...part.word].length)}
                            style={{ width: `calc(${Math.max(3, [...part.word].length) * 0.58}em + 14px)` }}
                            onChange={(e) => {
                              const v = e.target.value;
                              setGaps((x) => ({ ...x, [k]: { typed: v, tries: x[k]?.tries ?? 0, mark: undefined } }));
                            }}
                            onBlur={(e) => tryGap(i, j, e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === "Enter") {
                                tryGap(i, j, (e.target as HTMLInputElement).value);
                                const next = (e.target as HTMLElement).closest("ol")?.querySelectorAll<HTMLInputElement>("input.gap:not([readonly])");
                                const list = next ? [...next] : [];
                                const at = list.indexOf(e.target as HTMLInputElement);
                                list[at + 1]?.focus();
                              }
                            }}
                          />
                          {part.tail}{" "}
                        </span>
                      );
                    })}
                  </div>
                  <span className="book-score noprint">
                    <button className="book-check" onClick={() => void playFrom(i, false)}>
                      {t.gapHear}
                    </button>{" "}
                    {gi.some((j) => !gaps[`${i}:${j}`]?.mark || gaps[`${i}:${j}`]!.mark === "wrong") && (
                      <button className="book-check" onClick={() => showGaps(i)}>
                        {t.gapShow}
                      </button>
                    )}
                    {gi.some((j) => gaps[`${i}:${j}`]?.mark === "accent") && <em> {t.gapNudge}</em>}
                  </span>
                </li>
              );
            }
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
                {step === 3 && (hearing === i || live?.i === i) && <span className="book-turn noprint">{live?.i === i ? t.listening : t.yourTurn}</span>}
                {step === 3 && hearing !== i && !following && (
                  <span className="book-score noprint">
                    {results[i] && <>{results[i]!.score}% · </>}
                    <button className="book-check" onClick={() => void playFrom(i, false)} disabled={reading}>
                      {t.hearLine}
                    </button>{" "}
                    <button className="book-check book-mic" onClick={() => void readAloud(i)} disabled={reading || !rec}>
                      {results[i] ? t.lineAgain : t.readLine}
                    </button>
                  </span>
                )}
                {step === 3 ? (
                  <div className="book-line book-words-line">
                    {tokens(l[learn]).map((tk, j) => (
                      <span key={j}>
                        <button className={live?.i === i ? (live.marks[j] && live.marks[j] !== "missed" ? `w mark-${live.marks[j]}` : "w") : results[i] ? `w mark-${results[i]!.marks[j]}` : "w"} onClick={() => hearWord(tk.w, true)} disabled={reading || following}>
                          {tk.w}
                        </button>{" "}
                      </span>
                    ))}
                  </div>
                ) : (
                <button className="book-line" onClick={() => void playFrom(i, false)}>
                  {tokens(l[learn]).map((tk, j) => (
                    <span key={j}>
                      <span className={line === i && word === j ? "w on" : "w"}>{tk.w}</span>{" "}
                    </span>
                  ))}
                </button>
                )}
              </li>
            );
          })}
        </ol>
      )}
      {step === 2 && seen.length === r.lines.length && <p className="book-hint noprint">✅ {t.done}</p>}
      {step === 4 && gapDone && (
        <section className="book-report noprint" lang={ui}>
          <p className="book-big">
            ✅ {firstTime} / {allGaps.length}
          </p>
          <p>{t.gapFirst}</p>
          <button className="btn" onClick={() => setGaps({})}>
            {t.gapAgain}
          </button>
        </section>
      )}
      {step === 3 && micNote && <p className="book-hint noprint">🎙️ {micNote}</p>}
      {step === 3 && results.filter(Boolean).length === r.lines.length && !reading && !following && (
        <section className="book-report noprint" lang={ui}>
          <h2>{t.report}</h2>
          <p className="book-big">{Math.round(results.reduce((a, x) => a + (x?.score ?? 0), 0) / r.lines.length)}%</p>
          <ol>
            {r.lines.map((l, i) => (
              <li key={i}>
                <span lang={learn}>{l[learn]}</span> <b>{results[i]!.score}%</b>
              </li>
            ))}
          </ol>
          {wordsToPractise(r.lines.map((l) => l[learn]), results).length > 0 && (
            <>
              <p>{t.practise}</p>
              <div className="book-words">
                {wordsToPractise(r.lines.map((l) => l[learn]), results).map((w) => (
                  <button key={w} className="read-key" onClick={() => hearWord(w)} lang={learn}>
                    🔊 {w}
                  </button>
                ))}
              </div>
            </>
          )}
          <button
            className="btn"
            onClick={() => {
              const weakest = results.reduce((b, x, i) => ((x?.score ?? 0) < (results[b]?.score ?? 101) ? i : b), 0);
              follow(weakest);
            }}
          >
            {t.again}
          </button>
          <p className="book-small">{t.estimate}</p>
        </section>
      )}
    </article>
  );

  return (
    <div className={`readalong${blanks ? " print-blanks" : ""}`} translate="no">
      <div className="read-bar noprint" lang={ui}>
        {step === 3 ? (
          reading || following ? (
            <button className="btn" onClick={stop}>
              {following ? t.following : t.stopAloud}
            </button>
          ) : (
            <button className="btn big-mic" onClick={() => follow(0)} disabled={!rec}>
              {t.follow}
            </button>
          )
        ) : playing ? (
          <button className="btn" onClick={stop}>
            {t.stop}
          </button>
        ) : (
          <button className="btn" onClick={() => void playFrom(step === 0 ? 0 : pos, true)}>
            {t.play}
          </button>
        )}
        <span className="read-steps" role="tablist">
          {[3, 0, 1, 2, 4].map((i) => [t.steps[i]!, i] as const).map(([st, i]) => (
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
        <ShadowToggle ui={ui} />
      </div>
      <p className="note noprint read-tip" lang={ui}>
        {step === 0 ? t.guess : step === 1 ? t.tapLine : step === 2 ? t.memory : step === 4 ? t.gapTip : rec ? `${t.followTip} ${t.legend} ${t.tapWord}` : t.noMic}
      </p>
      {page}
      <div className="row read-print noprint" lang={ui}>
        <button className="btn ghost" onClick={() => (step !== 4 && (setStep(1), setShowSrc(true)), setTimeout(() => window.print(), 50))}>
          {t.print}
        </button>
        <label className="note">
          <input type="checkbox" checked={blanks} onChange={(e) => setBlanks(e.target.checked)} /> {t.blanks}
        </label>
      </div>
    </div>
  );
}
