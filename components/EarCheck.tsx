"use client";
/**
 * Listen and select, beside the formula card (the owner, 17 Dec, with a mock-up: "press to hear the voice, pick which
 * one you heard", the choices on show from the start, each with a speaker, and a full-width check bar). Our own
 * design and words (no competitor's name or mascot).
 * The voice says one sentence; you pick it from four. The wrong choices are the same sentence with one small word
 * swapped (him / her / them / you, era / fui / estaba…) when the sentence has one, else the lesson's closest other
 * sentences, so you really have to listen. Each choice can be played with its 🔊 (tap-to-compare). Nothing saved.
 */
import { useEffect, useMemo, useRef, useState } from "react";
import { ding, speak } from "@/lib/audio";

const T = {
  es: { title: "Oído rápido", sub: "Escucha y selecciona", hear: "Escucha la voz:", press: "Pulsa para escuchar", again: "Otra vez", check: "Comprobar", next: "Siguiente →", right: "¡Correcto!", wrong: "Era la marcada en verde.", pick: "Elige una frase", score: (a: number, b: number) => `${a}/${b}` },
  en: { title: "Quick ear", sub: "Listen and select", hear: "Listen to the voice:", press: "Press to listen", again: "Again", check: "Check", next: "Next →", right: "Correct!", wrong: "It was the one in green.", pick: "Pick a sentence", score: (a: number, b: number) => `${a}/${b}` },
};

/** Small words that change the meaning: swap one for another to make a close wrong choice. */
const GROUPS: Record<"en" | "es", string[][]> = {
  en: [
    ["him", "her", "them", "you", "me", "us"],
    ["he", "she", "they", "we"],
    ["is", "are", "was", "were"],
    ["do", "does", "did"],
    ["good", "well", "bad", "badly"],
    ["this", "that", "these", "those"],
    ["a", "the"],
    ["for", "to", "since"],
    ["best", "worst", "better"],
  ],
  es: [
    ["le", "les", "me", "te", "nos"],
    ["lo", "la", "los", "las"],
    ["el", "la"],
    ["era", "fui", "estaba", "estuve"],
    ["para", "por"],
    ["bueno", "bien", "malo", "mal"],
    ["tú", "te", "ti"],
    ["eres", "estás"],
    ["mejor", "peor", "mejores"],
    ["hay", "había", "habrá", "habría"],
    ["he", "has", "ha"],
    ["al", "a la", "del"],
  ],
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
const alike = (a: string, b: string) => {
  const A = new Set(words(a));
  return words(b).filter((w) => A.has(w)).length / Math.max(A.size, 1);
};
const keepCase = (orig: string, w: string) => (orig[0] && orig[0] === orig[0].toUpperCase() && orig[0] !== orig[0].toLowerCase() ? w[0]!.toUpperCase() + w.slice(1) : w);

/** The sentence with one small word swapped, for each other word in its group (first group that matches). */
function swaps(target: string, lang: "en" | "es"): string[] {
  for (const g of GROUPS[lang]) {
    for (const w of g) {
      const re = new RegExp(`(^|[\\s¿¡,])(${w})(?=[\\s.,!?]|$)`, "i");
      const m = re.exec(target);
      if (!m) continue;
      return g.filter((x) => x !== w.toLowerCase()).map((x) => target.slice(0, m.index + m[1]!.length) + keepCase(m[2]!, x) + target.slice(m.index + m[0].length));
    }
  }
  return [];
}

function makeRound(pool: string[], lang: "en" | "es"): { target: string; options: string[] } {
  const target = pool[Math.floor(Math.random() * pool.length)]!;
  const close = shuffle(swaps(target, lang)).slice(0, 3);
  const others = pool.filter((p) => p !== target && !close.includes(p)).sort((a, b) => alike(target, b) - alike(target, a));
  const options = shuffle([target, ...[...close, ...others].slice(0, 3)]);
  return { target, options };
}

export default function EarCheck({ phrases, lang, ui }: { phrases: string[]; lang: "en" | "es"; ui: "en" | "es" }) {
  const t = T[ui];
  const pool = useMemo(() => [...new Set(phrases.map((p) => p.trim().replace(/[.]+$/, "")).filter((p) => p && words(p).length <= 12))], [phrases]);
  const [round, setRound] = useState<{ target: string; options: string[] } | null>(null);
  const [picked, setPicked] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState({ ok: 0, n: 0 });
  const ctl = useRef<AbortController | null>(null);
  // The choices are on show from the start (made after load, so the server's page and the phone's agree).
  useEffect(() => {
    if (pool.length >= 2) setRound(makeRound(pool, lang));
  }, [pool, lang]);
  if (pool.length < 2) return null;

  const say = (text: string) => {
    ctl.current?.abort();
    const c = new AbortController();
    ctl.current = c;
    void speak(text, { lang, voice: "a", flavour: "spain", rate: 0.9, signal: c.signal }).catch(() => {});
  };
  const next = () => {
    const r = makeRound(pool, lang);
    setRound(r);
    setPicked(null);
    setChecked(false);
    say(r.target);
  };
  const check = () => {
    if (!round || !picked) return;
    setChecked(true);
    const ok = picked === round.target;
    if (ok) ding();
    setScore((s) => ({ ok: s.ok + (ok ? 1 : 0), n: s.n + 1 }));
  };
  const won = checked && picked === round?.target;

  return (
    <section className="earcheck card" aria-label={`${t.title}: ${t.sub}`}>
      <header className="earcheck-head">
        <span className="earcheck-badge" aria-hidden="true">
          🎧
        </span>
        <strong>
          {t.title} · <span>{t.sub}</span>
        </strong>
        {score.n > 0 && <span className="earcheck-score">✓ {t.score(score.ok, score.n)}</span>}
      </header>
      <div className="earcheck-listen">
        <small>{t.hear}</small>
        <button className="earcheck-play" onClick={() => round && say(round.target)} disabled={!round}>
          <span className="earcheck-spk" aria-hidden="true">
            🔊
          </span>
          {t.press}
        </button>
      </div>
      {round && (
        <ul className="earcheck-options" role="radiogroup" aria-label={t.pick} lang={lang}>
          {round.options.map((o, i) => {
            const state = checked ? (o === round.target ? "right" : o === picked ? "wrong" : "") : o === picked ? "picked" : "";
            return (
              <li key={o} className={`earopt ${state}`}>
                <button className="earopt-spk" aria-label={`🔊 ${o}`} onClick={() => say(o)}>
                  🔊
                </button>
                <button role="radio" aria-checked={o === picked} className="earopt-pick" disabled={checked} onClick={() => setPicked(o)}>
                  <span className="earopt-n">{i + 1}</span>
                  <span className="earopt-text">{o}</span>
                  {state === "right" && <span className="earopt-mark">✓</span>}
                  {state === "wrong" && <span className="earopt-mark">✗</span>}
                </button>
              </li>
            );
          })}
        </ul>
      )}
      <button className={`earcheck-bar ${checked ? (won ? "won" : "lost") : ""}`} disabled={!checked && !picked} onClick={checked ? next : check}>
        <span>{checked ? t.next : t.check}</span>
        {checked && <span className="earcheck-verdict">{won ? t.right : t.wrong}</span>}
      </button>
    </section>
  );
}
