"use client";
import "@/styles/feat-chap.css";
import "@/styles/feat-sb.css";
/**
 * A clash chapter, read along (21 Dec). Listen: the story line by line, the current line lit. Shadow: each line at
 * normal speed, then slower, then a pause sized to the line for you to say it yourself. Tap any line to hear it or
 * start from there. The two sides of the pair are coloured to match the Classroom board. The phone's own voice;
 * nothing recorded, the microphone isn't used.
 */
import { markLab } from "@/lib/lab-progress";
import { here, readPlace, savePlace } from "@/lib/resume";
import SayYourOwn from "./SayYourOwn";
import { useEffect, useRef, useState } from "react";
import { speak } from "@/lib/audio";
import type { Chapter, ChapterLine } from "@/content/chapters";

const T = {
  en: {
    listen: "🎧 Listen",
    shadow: "🗣️ Shadow: hear it, then say it",
    listenWhy: "The story, line by line.",
    shadowWhy: "Each line twice, normal then slower, then a pause for you to say it out loud.",
    play: "▶ Play",
    playFrom: "▶ From the start",
    stop: "⏸ Stop",
    yourTurn: "Your turn: say it",
    other: "🌐",
    otherT: "Show the English",
    allTr: (on: boolean) => (on ? "🙈 Hide the English" : "👀 Show all the English"),
    speed: (r: number) => `${r < 1 ? "🐢" : "🗣️"} ${r}×`,
    count: (a: string, b: string) => `${a} and ${b} in this story`,
    back: "← Back to the lesson",
    done: "The end. Try it again in Shadow, or go back to the lesson's questions.",
    note: "The phone's own voice. The phone doesn't listen here: the pause is just for you.",
  },
  es: {
    listen: "🎧 Escuchar",
    shadow: "🗣️ Repetir: escúchalo y dilo",
    listenWhy: "La historia, frase a frase.",
    shadowWhy: "Cada frase dos veces, normal y más despacio, y luego una pausa para que la digas en voz alta.",
    play: "▶ Reproducir",
    playFrom: "▶ Desde el principio",
    stop: "⏸ Parar",
    yourTurn: "Te toca: dilo",
    other: "🌐",
    otherT: "Ver en español",
    allTr: (on: boolean) => (on ? "🙈 Ocultar el español" : "👀 Ver todo en español"),
    speed: (r: number) => `${r < 1 ? "🐢" : "🗣️"} ${String(r).replace(".", ",")}×`,
    count: (a: string, b: string) => `${a} y ${b} en esta historia`,
    back: "← Volver a la clase",
    done: "Fin. Prueba otra vez en modo Repetir, o vuelve a las preguntas de la clase.",
    note: "La voz es la de tu móvil. Aquí el móvil no escucha: la pausa es solo para ti.",
  },
};

const sleep = (ms: number, signal: AbortSignal) =>
  new Promise<void>((r) => {
    const id = setTimeout(r, ms);
    signal.addEventListener("abort", () => (clearTimeout(id), r()), { once: true });
  });

/** A line split into plain text and marked bits: "a" for one side of the pair, "b" for the other. */
function pieces(l: ChapterLine) {
  const marks = [...(l.a ?? []).map((m) => ({ m, k: "a" as const })), ...(l.b ?? []).map((m) => ({ m, k: "b" as const }))];
  const out: { s: string; k?: "a" | "b" }[] = [];
  let rest = l.t;
  while (rest) {
    let best: { at: number; m: string; k: "a" | "b" } | null = null;
    for (const x of marks) {
      const at = rest.indexOf(x.m);
      if (at >= 0 && (!best || at < best.at)) best = { at, m: x.m, k: x.k };
    }
    if (!best) {
      out.push({ s: rest });
      break;
    }
    if (best.at) out.push({ s: rest.slice(0, best.at) });
    out.push({ s: best.m, k: best.k });
    rest = rest.slice(best.at + best.m.length);
  }
  return out;
}

export default function ClashChapter({ ch }: { ch: Chapter }) {
  const ui = ch.lang === "es" ? "en" : "es";
  const t = T[ui];
  const flavour = ch.lang === "es" ? "spain" : "neutral";
  const [mode, setMode] = useState<"listen" | "shadow">("listen");
  const [cur, setCur] = useState<number | null>(null);
  const [turn, setTurn] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [shown, setShown] = useState<Record<number, boolean>>({});
  const [allTr, setAllTr] = useState(false);
  const [rate, setRate] = useState(1);
  const [ended, setEnded] = useState(false);
  // 26 Dec (#32): pick up where you stopped.
  const [resumeAt, setResumeAt] = useState<number | null>(null);
  useEffect(() => setResumeAt(readPlace(here())?.at ?? null), []);
  useEffect(() => {
    if (cur !== null) savePlace(here(), cur, ch.title);
  }, [cur, ch.title]);
  const ctl = useRef<AbortController | null>(null);
  const rows = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => () => ctl.current?.abort(), []);
  useEffect(() => {
    if (cur !== null) rows.current[cur]?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [cur]);

  const stop = () => {
    ctl.current?.abort();
    setPlaying(false);
    setTurn(false);
  };

  const run = async (from: number, only = false) => {
    stop();
    const ac = new AbortController();
    ctl.current = ac;
    setPlaying(true);
    setEnded(false);
    for (let k = from; k < ch.lines.length; k++) {
      const line = ch.lines[k]!;
      setCur(k);
      await speak(line.t, { lang: ch.lang, voice: "a", sex: ch.lang === "es" ? "f" : "m", flavour, rate, signal: ac.signal }).catch(() => {});
      if (ac.signal.aborted) return;
      if (mode === "shadow") {
        await sleep(350, ac.signal);
        await speak(line.t, { lang: ch.lang, voice: "a", sex: ch.lang === "es" ? "f" : "m", flavour, rate: Math.min(rate, 0.8), signal: ac.signal }).catch(() => {});
        if (ac.signal.aborted) return;
        // Your turn: long enough to say the line at an easy pace.
        setTurn(true);
        await sleep(1200 + line.t.split(/\s+/).length * 450, ac.signal);
        setTurn(false);
      } else await sleep(450, ac.signal);
      if (ac.signal.aborted || only) break;
    }
    if (!ac.signal.aborted) {
      setPlaying(false);
      if (!only) {
        setEnded(true);
        markLab(); // 26 Dec (#1): ticks the chapter on the course map
        savePlace(here(), 0, ch.title, true);
      }
    }
  };

  const nA = ch.lines.reduce((n, l) => n + (l.a?.length ?? 0), 0);
  const nB = ch.lines.reduce((n, l) => n + (l.b?.length ?? 0), 0);

  return (
    <div className="chap">
      <p className="chap-intro">{ch.intro}</p>
      <div className="chap-key" lang={ui}>
        <span className="chap-side a">
          <b lang={ch.lang}>{ch.sides.a.name}</b> {ch.sides.a.what}
        </span>
        <span className="chap-side b">
          <b lang={ch.lang}>{ch.sides.b.name}</b> {ch.sides.b.what}
        </span>
        <small className="note">{t.count(`${nA}× ${ch.sides.a.name.split(",")[0]}`, `${nB}× ${ch.sides.b.name.split(",")[0]}`)}</small>
      </div>

      <div className="chap-bar">
        <div className="sb-modes" role="group">
          <button className={mode === "listen" ? "on" : ""} aria-pressed={mode === "listen"} onClick={() => (stop(), setMode("listen"))}>
            {t.listen}
          </button>
          <button className={mode === "shadow" ? "on" : ""} aria-pressed={mode === "shadow"} onClick={() => (stop(), setMode("shadow"))}>
            {t.shadow}
          </button>
          <span className="note">{mode === "listen" ? t.listenWhy : t.shadowWhy}</span>
        </div>
        <div className="row">
          {playing ? (
            <button className="btn" onClick={stop}>
              {t.stop}
            </button>
          ) : (
            <>
              <button className="btn" onClick={() => void run(cur !== null && !ended ? cur : 0)}>
                {cur !== null && !ended && cur > 0 ? t.play : t.playFrom}
              </button>
              {cur === null && resumeAt !== null && resumeAt > 0 && resumeAt < ch.lines.length && (
                <button className="btn ghost" onClick={() => void run(resumeAt)}>
                  ↪ {ch.lang === "es" ? `Carry on from line ${resumeAt + 1}` : `Seguir desde la frase ${resumeAt + 1}`}
                </button>
              )}
            </>
          )}
          <button className="btn ghost" onClick={() => setRate((r) => (r === 1 ? 0.85 : 1))}>
            {t.speed(rate)}
          </button>
          <button className="btn ghost" aria-pressed={allTr} onClick={() => setAllTr((v) => !v)}>
            {t.allTr(allTr)}
          </button>
        </div>
      </div>

      <ol className="chap-lines" lang={ch.lang}>
        {ch.lines.map((l, k) => (
          <li key={k} ref={(el) => void (rows.current[k] = el)} className={`chap-line${cur === k ? " now" : ""}${cur === k && turn ? " turn" : ""}`}>
            <button className="chap-say" onClick={() => void run(k, !playing)}>
              {pieces(l).map((p, j) =>
                p.k ? (
                  <mark key={j} className={`chap-m ${p.k}`}>
                    {p.s}
                  </mark>
                ) : (
                  <span key={j}>{p.s}</span>
                ),
              )}
            </button>
            <button className="sb-tool" title={t.otherT} aria-pressed={!!shown[k]} onClick={() => setShown((s) => ({ ...s, [k]: !s[k] }))}>
              {t.other}
            </button>
            {(allTr || shown[k]) && (
              <small className="chap-tr" lang={ui}>
                {l.tr}
              </small>
            )}
            {cur === k && turn && (
              <small className="chap-turn" lang={ui} role="status">
                🎤 {t.yourTurn}
              </small>
            )}
          </li>
        ))}
      </ol>

      {ended && <p className="chap-end">🌟 {t.done}</p>}
      {ended && <SayYourOwn lessonId={ch.lesson} course={ch.lang} copies={ch.lines.map((x) => x.t)} />}
      <p className="row">
        <a className="btn ghost" href={`/classroom/${ch.lesson}`}>
          {t.back}
        </a>
      </p>
      <p className="note">{t.note}</p>
    </div>
  );
}
