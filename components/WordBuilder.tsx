"use client";
import { recLang } from "@/lib/say-check";
import "@/styles/feat-wbuild.css";
/**
 * Build the sentence (the owner, 17 Dec: yes to Gemini's word-tile idea; our own design and words). The sentence to
 * say is shown in the learner's language; the words of the answer come as shuffled tiles with two traps from the same
 * lesson; tap them into order, Check, hear it, then say it out loud. Bridges reading, thinking and speaking. Nothing
 * saved.
 */
import { useEffect, useMemo, useRef, useState } from "react";
import { chime, ding, speak } from "@/lib/audio";
import { canRecognise, listen } from "@/lib/listen";
import { isRight, makeTiles, shuffle, spokenMatch, tileWords, type Tile } from "@/lib/wordbank";

type Item = { cue: string; answer: string };

const T = {
  es: { title: "Construye la frase", brief: "Toca las palabras en orden para decir la frase en inglés. Ojo: sobran dos.", say: "Di en inglés:", empty: "Toca las palabras de abajo…", check: "Comprobar", right: "¡Perfecto!", wrong: "Casi. Así es:", retry: "↺ Otra vez esta", next: "Siguiente →", hear: "🔊 Escúchala", speak: "🎙️ Ahora dila", listening: "Te escucho…", heard: "Oí:", good: "✓ ¡Bien dicha!", close: "Casi: vuelve a probar.", none: "No te he oído. Prueba otra vez." },
  en: { title: "Build the sentence", brief: "Tap the words in order to say it in Spanish. Careful: two don't belong.", say: "Say in Spanish:", empty: "Tap the words below…", check: "Check", right: "Perfect!", wrong: "Nearly. It goes:", retry: "↺ This one again", next: "Next →", hear: "🔊 Hear it", speak: "🎙️ Now say it", listening: "Listening…", heard: "Heard:", good: "✓ Well said!", close: "Nearly: try again.", none: "I didn't hear you. Try again." },
};

export default function WordBuilder({ items, lang, ui }: { items: Item[]; lang: "en" | "es"; ui: "en" | "es" }) {
  const t = T[ui];
  // Sentences of 2–10 words: long enough to build, short enough to hold in your head.
  const pool = useMemo(() => items.filter((x) => x.cue && tileWords(x.answer).length >= 2 && tileWords(x.answer).length <= 10), [items]);
  const order = useRef<number[]>([]);
  const [k, setK] = useState(0);
  const [tiles, setTiles] = useState<Tile[]>([]);
  const [built, setBuilt] = useState<Tile[]>([]);
  const [result, setResult] = useState<null | boolean>(null);
  const [said, setSaid] = useState<null | { text: string; score: number } | "listening">(null);
  const ctl = useRef<AbortController | null>(null);
  const item = pool.length ? pool[order.current[k % pool.length] ?? 0] : undefined;

  const deal = (i: number) => {
    const it = pool[order.current[i % pool.length] ?? 0];
    if (!it) return;
    setTiles(makeTiles(it.answer, pool.filter((x) => x !== it).map((x) => x.answer)));
    setBuilt([]);
    setResult(null);
    setSaid(null);
  };
  // Dealt after load, so the server's page and the phone's agree.
  useEffect(() => {
    order.current = shuffle(pool.map((_, i) => i));
    setK(0);
    deal(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pool]);
  if (pool.length < 2 || !item) return null;

  const say = (text: string) => {
    ctl.current?.abort();
    const c = new AbortController();
    ctl.current = c;
    void speak(text, { lang, voice: "a", flavour: "spain", rate: 0.9, signal: c.signal }).catch(() => {});
  };
  const place = (tile: Tile) => result === null && (setTiles((ts) => ts.filter((x) => x.id !== tile.id)), setBuilt((b) => [...b, tile]));
  const unplace = (tile: Tile) => result === null && (setBuilt((b) => b.filter((x) => x.id !== tile.id)), setTiles((ts) => [...ts, tile]));
  const check = () => {
    const ok = isRight(built.map((x) => x.w), item.answer);
    setResult(ok);
    if (ok) ding();
    say(item.answer);
  };
  const next = () => {
    const n = k + 1;
    setK(n);
    deal(n);
  };
  const sayIt = async () => {
    setSaid("listening");
    chime();
    try {
      const h = await listen({ ms: 7000, signal: new AbortController().signal, lang: recLang(lang) });
      const text = h.text.trim();
      setSaid({ text, score: text ? spokenMatch(text, item.answer) : 0 });
    } catch {
      setSaid({ text: "", score: 0 });
    }
  };

  return (
    <section className="wbuild card" aria-label={t.title}>
      <header className="wbuild-head">
        <span className="wbuild-badge" aria-hidden="true">
          🧩
        </span>
        <strong>{t.title}</strong>
        <span className="wbuild-count">
          {(k % pool.length) + 1}/{pool.length}
        </span>
      </header>
      <p className="wbuild-brief">{t.brief}</p>
      <p className="wbuild-cue" lang={ui}>
        <span>{t.say}</span> {item.cue}
      </p>
      <div className={`wbuild-line ${result === true ? "right" : result === false ? "wrong" : ""}`} lang={lang} aria-live="polite">
        {built.length ? (
          built.map((x) => (
            <button key={x.id} className="wtile placed" onClick={() => unplace(x)}>
              {x.w}
            </button>
          ))
        ) : (
          <span className="wbuild-empty">{t.empty}</span>
        )}
      </div>
      {result === null && (
        <div className="wbuild-bank" lang={lang}>
          {tiles.map((x) => (
            <button key={x.id} className="wtile" onClick={() => place(x)}>
              {x.w}
            </button>
          ))}
        </div>
      )}
      {result === false && (
        <p className="wbuild-fix" lang={lang}>
          {t.wrong} <strong>{item.answer}</strong>
        </p>
      )}
      {result !== null && (
        <div className="wbuild-say">
          <button className="btn ghost" onClick={() => say(item.answer)}>
            {t.hear}
          </button>
          {canRecognise() && (
            <button className="btn ghost" onClick={() => void sayIt()} disabled={said === "listening"}>
              {said === "listening" ? t.listening : t.speak}
            </button>
          )}
          {said && said !== "listening" && (
            <p className={said.score >= 0.8 ? "earcheck-ok" : "earcheck-bad"} role="status">
              {said.text ? `${t.heard} «${said.text}» · ${said.score >= 0.8 ? t.good : t.close}` : t.none}
            </p>
          )}
        </div>
      )}
      {result === null ? (
        <button className="earcheck-bar" disabled={!built.length} onClick={check}>
          <span>{t.check}</span>
        </button>
      ) : (
        <div className="wbuild-foot">
          {result === false && (
            <button className="btn ghost" onClick={() => deal(k)}>
              {t.retry}
            </button>
          )}
          <button className={`earcheck-bar ${result ? "won" : "lost"}`} onClick={next}>
            <span>{t.next}</span>
            <span className="earcheck-verdict">{result ? t.right : ""}</span>
          </button>
        </div>
      )}
    </section>
  );
}
