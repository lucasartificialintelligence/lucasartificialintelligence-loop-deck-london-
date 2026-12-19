"use client";
/**
 * Dictation (19 Dec): each line is said twice (normal, then slower); type it; see it word by word: right, an accent
 * slip, wrong, or missing. Hear it again up to twice more. The result is kept on this device for class work.
 */
import { useEffect, useRef, useState } from "react";
import { speak } from "@/lib/audio";
import { saveDict, type Marked } from "@/lib/dictation";
import { markDictation, tipFor } from "@/lib/marking";

const T = {
  en: {
    start: "▶ Start",
    listen: "Listen, then type what you hear.",
    again: (n: number) => `🔊 Hear it again (${n} left)`,
    type: "Type what you heard",
    check: "Check",
    next: "Next →",
    right: "✓ Right",
    slip: "✓ Right, with an accent slip",
    not: "Not quite. Here's the line:",
    extra: "Extra words:",
    done: (r: number, of: number) => `${r} of ${of} right.`,
    redo: "↺ Do it again",
    key: "green: right · amber: accent · red: wrong · grey: missing",
  },
  es: {
    start: "▶ Empezar",
    listen: "Escucha y escribe lo que oyes.",
    again: (n: number) => `🔊 Escuchar otra vez (quedan ${n})`,
    type: "Escribe lo que has oído",
    check: "Comprobar",
    next: "Siguiente →",
    right: "✓ Bien",
    slip: "✓ Bien, con un despiste de tilde",
    not: "Casi. Esta es la frase:",
    extra: "Palabras de más:",
    done: (r: number, of: number) => `${r} de ${of} bien.`,
    redo: "↺ Otra vez",
    key: "verde: bien · ámbar: tilde · rojo: mal · gris: falta",
  },
};

export default function Dictation({ id, lang, ui, lines }: { id: string; lang: "en" | "es"; ui: "en" | "es"; lines: string[] }) {
  const t = T[ui];
  const [i, setI] = useState(-1);
  const [typed, setTyped] = useState("");
  const [res, setRes] = useState<{ marks: Marked[]; extra: string[]; right: boolean; slips: number } | null>(null);
  // Class work level (19 Dec): stretch = one hearing, no replays; support = three replays.
  const [lvl, setLvl] = useState<string | null>(null);
  useEffect(() => setLvl(new URLSearchParams(location.search).get("level")), []);
  const replays = lvl === "stretch" ? 0 : lvl === "support" ? 3 : 2;
  const [left, setLeft] = useState(2);
  const [score, setScore] = useState<boolean[]>([]);
  const ctl = useRef<AbortController | null>(null);
  const input = useRef<HTMLInputElement | null>(null);
  const slipsRef = useRef<number[]>([]);
  useEffect(() => () => ctl.current?.abort(), []);

  const play = async (k: number, both: boolean) => {
    ctl.current?.abort();
    const c = new AbortController();
    ctl.current = c;
    const say = (rate: number) => speak(lines[k]!, { lang, voice: "b", flavour: "spain", rate, signal: c.signal }).catch(() => {});
    await say(0.9);
    if (both && lvl !== "stretch" && !c.signal.aborted) {
      await new Promise((r) => setTimeout(r, 700));
      await say(0.7);
    }
    input.current?.focus();
  };
  const go = (k: number) => {
    setI(k);
    setTyped("");
    setRes(null);
    setLeft(replays);
    if (k < lines.length) void play(k, true);
  };
  const check = () => {
    const r = markDictation(typed, lines[i]!);
    setRes(r);
    const next = [...score];
    next[i] = r.right;
    setScore(next);
    slipsRef.current[i] = r.slips;
    if (i === lines.length - 1) saveDict(id, { right: next.filter(Boolean).length, of: lines.length, at: new Date().toISOString(), slips: slipsRef.current.reduce((x, y) => x + (y || 0), 0) });
  };

  if (i === -1)
    return (
      <div className="dict">
        <p>{t.listen}</p>
        <button className="btn wide" onClick={() => go(0)}>
          {t.start}
        </button>
      </div>
    );
  if (i >= lines.length) {
    const r = score.filter(Boolean).length;
    return (
      <div className="dict">
        <p className="dict-done">{t.done(r, lines.length)}</p>
        <ol>
          {lines.map((l, k) => (
            <li key={k} lang={lang}>
              {score[k] ? "✅" : "⭕"} {l}
            </li>
          ))}
        </ol>
        <button className="btn" onClick={() => ((slipsRef.current = []), setScore([]), go(0))}>
          {t.redo}
        </button>
      </div>
    );
  }
  return (
    <div className="dict">
      <p className="dict-step">
        {i + 1} / {lines.length}
      </p>
      <button className="btn ghost small" disabled={!left || !!res} onClick={() => (setLeft(left - 1), void play(i, false))}>
        {t.again(left)}
      </button>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (res) go(i + 1);
          else if (typed.trim()) check();
        }}
      >
        <input ref={input} className="dict-in" value={typed} onChange={(e) => setTyped(e.target.value)} placeholder={t.type} aria-label={t.type} lang={lang} autoComplete="off" autoCapitalize="off" spellCheck={false} readOnly={!!res} />
        {!res ? (
          <button className="btn" type="submit" disabled={!typed.trim()}>
            {t.check}
          </button>
        ) : (
          <button className="btn" type="submit">
            {t.next}
          </button>
        )}
      </form>
      {res && (
        <div className="dict-res" aria-live="polite">
          <p className={res.right ? "dict-ok" : "dict-no"}>{res.right ? (res.slips ? t.slip : t.right) : t.not}</p>
          <p className="dict-words" lang={lang}>
            {res.marks.map((m, k) => (
              <span key={k} className={`dw ${m.mark}`} title={m.typed && m.mark !== "ok" ? `«${m.typed}»` : undefined}>
                {m.word}
              </span>
            ))}
          </p>
          {(() => {
            // One plain tip per slipped word (no grammar terms), up to three.
            const tips = [...new Set(res.marks.filter((m) => m.mark === "accent" || m.mark === "wrong").map((m) => tipFor(m.word, m.typed, lang, ui)).filter((x): x is string => !!x))].slice(0, 3);
            return tips.length ? (
              <ul className="dict-tips">
                {tips.map((x) => (
                  <li key={x}>💡 {x}</li>
                ))}
              </ul>
            ) : null;
          })()}
          {res.extra.length > 0 && (
            <p className="note">
              {t.extra} <s>{res.extra.join(" ")}</s>
            </p>
          )}
          <p className="note">{t.key}</p>
        </div>
      )}
    </div>
  );
}
