"use client";

import { useEffect, useRef, useState } from "react";
import { PAIRS, round, type Side } from "@/lib/pairs";
import { MOUTH_TEXT } from "@/lib/mouth";
import { ALPHA_VOICE, type AlphaLang } from "@/lib/alphabet";
import { ding, speak } from "@/lib/audio";
import MouthCue from "./MouthCue";

const ROUND = 10;

const T = {
  en: {
    q: "Which one did you hear?",
    play: "🔊 Play the word",
    again: "🔊 Again",
    slow: "🐢 Slower",
    right: "Yes, that's it.",
    wrong: "Not this time. Listen to both:",
    next: "Next →",
    done: "Round done",
    score: (n: number) => `${n} / ${ROUND} heard right`,
    more: "↻ Another round",
    keep: "Ones to listen to again",
    hear: "🔊",
    tip: "Tap a word to hear it. No microphone here: just your ears.",
    back: "← The sounds",
  },
  es: {
    q: "¿Cuál has oído?",
    play: "🔊 Escuchar la palabra",
    again: "🔊 Otra vez",
    slow: "🐢 Más despacio",
    right: "Sí, esa es.",
    wrong: "Esta vez no. Escucha las dos:",
    next: "Siguiente →",
    done: "Ronda terminada",
    score: (n: number) => `${n} de ${ROUND} bien oídas`,
    more: "↻ Otra ronda",
    keep: "Para volver a escuchar",
    hear: "🔊",
    tip: "Toca una palabra para oírla. Aquí no hay micrófono: solo tus oídos.",
    back: "← Los sonidos",
  },
};

/** The ear trainer (18 Dec): hear one of two words, pick it by its meaning, then see the spelling and the mouth. */
export default function PairTrainer({ lang }: { lang: AlphaLang }) {
  const v = ALPHA_VOICE[lang];
  const t = T[v.ui];
  const [seed, setSeed] = useState(1);
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<"a" | "b" | null>(null);
  const [right, setRight] = useState(0);
  const [missed, setMissed] = useState<number[]>([]);
  const ctl = useRef<AbortController | null>(null);

  useEffect(() => setSeed(Math.floor(Math.random() * 1e9)), []);
  const qs = round(lang, ROUND, seed);
  const q = qs[i];
  const pair = q ? PAIRS[lang][q.pair]! : null;

  const say = (word: string, rate = 0.85) => {
    ctl.current?.abort();
    const c = new AbortController();
    ctl.current = c;
    void speak(word, { lang: v.speak, voice: "a", flavour: "spain", rate, signal: c.signal }).catch(() => {});
  };
  // Each new question plays its word by itself.
  useEffect(() => {
    if (pair && q && picked === null) {
      const id = setTimeout(() => say(pair[q.side].word), 350);
      return () => clearTimeout(id);
    }
    return undefined;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i, seed]);

  const pick = (side: "a" | "b") => {
    if (picked || !q) return;
    setPicked(side);
    if (side === q.side) {
      setRight((n) => n + 1);
      ding();
    } else setMissed((m) => (m.includes(q.pair) ? m : [...m, q.pair]));
  };
  const next = () => {
    setPicked(null);
    setI((n) => n + 1);
  };
  const again = () => {
    setSeed(Math.floor(Math.random() * 1e9));
    setI(0);
    setPicked(null);
    setRight(0);
    setMissed([]);
  };

  if (!q || !pair)
    return (
      <section className="pairs-done card">
        <h2>{t.done}</h2>
        <p className="pairs-score">{t.score(right)}</p>
        {missed.length > 0 && (
          <>
            <h3>{t.keep}</h3>
            <ul className="pairs-miss">
              {missed.map((p) => {
                const x = PAIRS[lang][p]!;
                return (
                  <li key={p}>
                    {[x.a, x.b].map((s) => (
                      <button key={s.word} className="btn ghost" onClick={() => say(s.word, 0.75)} lang={v.speak}>
                        {t.hear} {s.word}
                      </button>
                    ))}
                    <small>{x.tip}</small>
                  </li>
                );
              })}
            </ul>
          </>
        )}
        <button className="btn" onClick={again}>
          {t.more}
        </button>
      </section>
    );

  const card = (side: "a" | "b", s: Side) => {
    const state = picked === null ? "" : side === q.side ? "right" : picked === side ? "wrong" : "dim";
    return (
      <button key={side} className={`pair-opt ${state}`} onClick={() => (picked ? say(s.word, 0.75) : pick(side))}>
        <span className="pair-pic" aria-hidden="true">
          {s.pic}
        </span>
        <span className="pair-means">{s.means}</span>
        {picked && (
          <>
            <span className="pair-word" lang={v.speak}>
              {s.word} {t.hear}
            </span>
            <MouthCue kind={s.mouth} size={120} />
            <span className="pair-mouth">{MOUTH_TEXT[v.ui][s.mouth]}</span>
          </>
        )}
      </button>
    );
  };

  return (
    <section className="pairs card">
      <div className="pairs-top">
        <span className="pairs-n">
          {i + 1} / {ROUND}
        </span>
        <div className="pairs-bar">
          <div style={{ width: `${(i / ROUND) * 100}%` }} />
        </div>
      </div>
      <h2>{t.q}</h2>
      <div className="pairs-play">
        <button className="btn" onClick={() => say(pair[q.side].word)}>
          {picked ? t.again : t.play}
        </button>
        <button className="btn ghost" onClick={() => say(pair[q.side].word, 0.7)}>
          {t.slow}
        </button>
      </div>
      <div className="pair-opts">
        {card("a", pair.a)}
        {card("b", pair.b)}
      </div>
      {picked && (
        <div className={`pairs-say ${picked === q.side ? "ok" : "no"}`}>
          <p>
            <b>{picked === q.side ? t.right : t.wrong}</b> {pair.tip}
          </p>
          <button className="btn" onClick={next}>
            {t.next}
          </button>
        </div>
      )}
      <p className="hs-small">{t.tip}</p>
    </section>
  );
}
