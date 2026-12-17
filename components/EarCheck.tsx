"use client";
/**
 * Quick ear: a listening check beside the formula card (the owner, 17 Dec, from a Gemini sketch: make the left column
 * active, "press to hear the voice, pick which one you heard"). Our own design: no competitor's names, mascots or
 * wording. The voice says one of the lesson's own sentences; you pick it from up to four close options (the other
 * sentences of the same lesson, so "him / her / them" really have to be heard); Check marks it; only then can you
 * play each option to hear the difference. Scores stay in this tab, nothing is saved.
 */
import { useMemo, useRef, useState } from "react";
import { ding, speak } from "@/lib/audio";

const T = {
  es: { title: "Oído rápido", lead: "Escucha y elige la frase que oyes.", play: "▶ Escuchar", again: "🔊 Otra vez", check: "Comprobar", next: "Siguiente →", right: "¡Bien oído!", wrong: "Casi: era la verde. Toca 🔊 para oír la diferencia.", score: (a: number, b: number) => `${a} de ${b} bien`, first: "Primero, escucha." },
  en: { title: "Quick ear", lead: "Listen, then pick the sentence you heard.", play: "▶ Listen", again: "🔊 Again", check: "Check", next: "Next →", right: "Well heard!", wrong: "Nearly: it was the green one. Tap 🔊 to hear the difference.", score: (a: number, b: number) => `${a} of ${b} right`, first: "Listen first." },
};

function shuffle<X>(xs: X[]): X[] {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j]!, a[i]!];
  }
  return a;
}
const words = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}' ]/gu, " ").split(/\s+/).filter(Boolean);
/** How alike two sentences are (shared words), so the wrong options are the close ones. */
const alike = (a: string, b: string) => {
  const A = new Set(words(a));
  return words(b).filter((w) => A.has(w)).length / Math.max(A.size, 1);
};

export default function EarCheck({ phrases, lang, ui }: { phrases: string[]; lang: "en" | "es"; ui: "en" | "es" }) {
  const t = T[ui];
  // Short enough to hear and compare: drop the long "say it all" lines.
  const pool = useMemo(() => [...new Set(phrases.map((p) => p.trim()).filter((p) => p && words(p).length <= 12))], [phrases]);
  const [round, setRound] = useState<{ target: string; options: string[] } | null>(null);
  const [picked, setPicked] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);
  const [heard, setHeard] = useState(false);
  const [score, setScore] = useState({ ok: 0, n: 0 });
  const ctl = useRef<AbortController | null>(null);
  if (pool.length < 3) return null;

  const say = (text: string) => {
    ctl.current?.abort();
    const c = new AbortController();
    ctl.current = c;
    void speak(text, { lang, voice: "a", flavour: "spain", rate: 0.9, signal: c.signal }).catch(() => {});
  };
  const newRound = () => {
    const target = pool[Math.floor(Math.random() * pool.length)]!;
    const others = pool.filter((p) => p !== target).sort((a, b) => alike(target, b) - alike(target, a));
    const options = shuffle([target, ...others.slice(0, 3)]);
    setRound({ target, options });
    setPicked(null);
    setChecked(false);
    setHeard(true);
    say(target);
  };
  const check = () => {
    if (!round || !picked) return;
    setChecked(true);
    const ok = picked === round.target;
    if (ok) ding();
    setScore((s) => ({ ok: s.ok + (ok ? 1 : 0), n: s.n + 1 }));
  };

  return (
    <section className="earcheck card" aria-label={t.title}>
      <header className="earcheck-head">
        <span className="earcheck-badge" aria-hidden="true">
          🎧
        </span>
        <span>
          <strong>{t.title}</strong>
          <small>{t.lead}</small>
        </span>
        {score.n > 0 && <span className="earcheck-score">{t.score(score.ok, score.n)}</span>}
      </header>
      <div className="earcheck-controls">
        {!round ? (
          <button className="btn" onClick={newRound}>
            {t.play}
          </button>
        ) : (
          <button className="btn ghost" onClick={() => say(round.target)}>
            {t.again}
          </button>
        )}
      </div>
      {round && (
        <>
          <ul className="earcheck-options" role="radiogroup" lang={lang}>
            {round.options.map((o, i) => {
              const state = checked ? (o === round.target ? "right" : o === picked ? "wrong" : "") : o === picked ? "picked" : "";
              return (
                <li key={o}>
                  <button role="radio" aria-checked={o === picked} className={`earopt ${state}`} disabled={checked} onClick={() => setPicked(o)}>
                    <span className="earopt-n">{i + 1}</span>
                    <span className="earopt-text">{o}</span>
                    {state === "right" && <span aria-hidden="true">✓</span>}
                    {state === "wrong" && <span aria-hidden="true">✗</span>}
                  </button>
                  {checked && (
                    <button className="earopt-play" aria-label={`🔊 ${o}`} onClick={() => say(o)}>
                      🔊
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
          <div className="earcheck-foot">
            {!checked ? (
              <button className="btn" disabled={!picked || !heard} onClick={check}>
                {t.check}
              </button>
            ) : (
              <>
                <p className={picked === round.target ? "earcheck-ok" : "earcheck-bad"} role="status">
                  {picked === round.target ? t.right : t.wrong}
                </p>
                <button className="btn" onClick={newRound}>
                  {t.next}
                </button>
              </>
            )}
          </div>
        </>
      )}
    </section>
  );
}
