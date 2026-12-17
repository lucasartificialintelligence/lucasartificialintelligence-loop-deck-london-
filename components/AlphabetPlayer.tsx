"use client";
/**
 * One alphabet session (lib/alphabet.ts), slowly and one thing at a time: a big letter on the screen, its name said
 * twice, a tip, and you say it. Heard right: on to the next. Not yet: once more, slower; still not: it comes back at the
 * end. Then a listening game: a word spelt out letter by letter, and you say the word. Nothing else on the screen.
 */
import { useEffect, useRef, useState } from "react";
import { ALPHABET, ALPHA_VOICE, heardLetter, heardWord, type AlphaLang, type Letter } from "@/lib/alphabet";
import { audioSession, canRecognise, listen, releaseMic } from "@/lib/listen";
import { chime, speak, wait } from "@/lib/audio";

const T = {
  es: { start: "Empezar", stop: "Parar", again: "Otra vez", say: "Ahora tú: dila en voz alta.", ok: "¡Bien!", slower: "Otra vez, más despacio.", later: "La repasamos al final.", review: "Repasamos las que costaron.", spell: "Ahora escucha estas letras y di la palabra.", word: "¿Qué palabra es?", done: "Sesión terminada", firstTime: "a la primera", next: "Siguiente sesión →", speed: "Velocidad", self: "¿Cómo te ha salido?", good: "Bien", meh: "Casi", bad: "Otra vez", intro: (n: number, t: string) => `Sesión ${n}: ${t}. Despacio, una letra cada vez.` },
  en: { start: "Start", stop: "Stop", again: "Again", say: "Now you: say it out loud.", ok: "Good!", slower: "Once more, slower.", later: "We'll come back to it at the end.", review: "Let's go over the tricky ones.", spell: "Now listen to these letters and say the word.", word: "What's the word?", done: "Session done", firstTime: "first time", next: "Next session →", speed: "Speed", self: "How did it go?", good: "Good", meh: "Almost", bad: "Again", intro: (n: number, t: string) => `Session ${n}: ${t}. Slowly, one letter at a time.` },
};

export default function AlphabetPlayer({ lang, group }: { lang: AlphaLang; group: number }) {
  const g = ALPHABET[lang].find((x) => x.n === group)!;
  const v = ALPHA_VOICE[lang];
  const t = T[v.ui];
  const [running, setRunning] = useState(false);
  const [big, setBig] = useState<{ ch: string; hint?: string } | null>(null);
  const [say, setSay] = useState("");
  const [marks, setMarks] = useState<Record<string, "first" | "second" | "later">>({});
  const [words, setWords] = useState<Record<string, boolean>>({});
  const [done, setDone] = useState(false);
  const [rate, setRate] = useState(0.8);
  const [ask, setAsk] = useState<((ok: boolean) => void) | null>(null);
  const ctl = useRef<AbortController | null>(null);
  useEffect(() => () => ctl.current?.abort(), []);

  const guide = async (text: string, s: AbortSignal) => {
    setSay(text);
    await speak(text, { lang: v.ui, voice: "guide", flavour: "spain", rate: 1, signal: s });
    await wait(300, s);
  };
  const model = async (text: string, s: AbortSignal, r = rate) => {
    await speak(text, { lang: v.speak, voice: "a", flavour: "spain", rate: r, signal: s });
    await wait(500, s);
  };
  const selfCheck = () => new Promise<boolean>((resolve) => setAsk(() => (ok: boolean) => (setAsk(null), resolve(ok))));
  const hear = async (s: AbortSignal, check: (readings: string[]) => boolean): Promise<boolean> => {
    if (!canRecognise()) return selfCheck();
    audioSession("play-and-record");
    chime();
    const h = await listen({ ms: 4000, signal: s, lang: v.rec });
    audioSession("playback");
    return check([h.text, ...h.alts]);
  };

  const letterTurn = async (l: Letter, s: AbortSignal): Promise<"first" | "second" | "no"> => {
    setBig({ ch: l.ch, hint: l.hint });
    await model(l.name, s);
    await guide(l.hint, s);
    await model(l.name, s);
    setSay(t.say);
    if (await hear(s, (r) => heardLetter(l, r))) {
      setSay(t.ok);
      await wait(600, s);
      return "first";
    }
    await guide(t.slower, s);
    await model(l.name, s, Math.max(0.6, rate - 0.15));
    setSay(t.say);
    if (await hear(s, (r) => heardLetter(l, r))) {
      setSay(t.ok);
      await wait(600, s);
      return "second";
    }
    await guide(t.later, s);
    return "no";
  };

  const start = async () => {
    ctl.current?.abort();
    const c = new AbortController();
    ctl.current = c;
    const s = c.signal;
    setRunning(true);
    setDone(false);
    setMarks({});
    setWords({});
    try {
      await guide(t.intro(g.n, g.title), s);
      const missed: Letter[] = [];
      for (const l of g.letters) {
        const r = await letterTurn(l, s);
        setMarks((m) => ({ ...m, [l.ch]: r === "no" ? "later" : r }));
        if (r === "no") missed.push(l);
      }
      if (missed.length) {
        await guide(t.review, s);
        for (const l of missed) {
          const r = await letterTurn(l, s);
          if (r !== "no") setMarks((m) => ({ ...m, [l.ch]: "second" }));
        }
      }
      if (g.words.length) {
        setBig(null);
        await guide(t.spell, s);
        for (const w of g.words) {
          setBig({ ch: w.spelt.map(() => "_").join(" ") });
          for (const ch of w.spelt) {
            const l = g.letters.find((x) => x.ch === ch) ?? ALPHABET[lang].flatMap((x) => x.letters).find((x) => x.ch === ch);
            await model(l?.name ?? ch, s);
          }
          setSay(t.word);
          let ok = await hear(s, (r) => heardWord(w.word, r));
          setBig({ ch: w.word });
          await model(w.word, s);
          if (!ok) ok = await hear(s, (r) => heardWord(w.word, r));
          setWords((x) => ({ ...x, [w.word]: ok }));
        }
      }
      setDone(true);
      try {
        const key = "loopdeck.alpha";
        const all = JSON.parse(localStorage.getItem(key) || "{}") as Record<string, string>;
        all[`${lang}${g.n}`] = new Date().toISOString();
        localStorage.setItem(key, JSON.stringify(all));
      } catch {
        /* private mode */
      }
    } catch {
      /* stopped */
    } finally {
      releaseMic();
      setRunning(false);
      setSay("");
      setBig(null);
    }
  };
  const stop = () => {
    ctl.current?.abort();
    if (typeof speechSynthesis !== "undefined") speechSynthesis.cancel();
  };

  const firstTime = g.letters.filter((l) => marks[l.ch] === "first").length;
  const nextGroup = ALPHABET[lang].find((x) => x.n === g.n + 1);
  return (
    <div lang={v.ui}>
      <div className="row" style={{ alignItems: "center", gap: 12 }}>
        {running ? (
          <button className="btn" onClick={stop}>
            ■ {t.stop}
          </button>
        ) : (
          <button className="btn" onClick={() => void start()}>
            ▶ {done ? t.again : t.start}
          </button>
        )}
        <label className="note">
          {t.speed}{" "}
          <select value={rate} onChange={(e) => setRate(Number(e.target.value))}>
            <option value={0.65}>0.65×</option>
            <option value={0.8}>0.8×</option>
            <option value={1}>1×</option>
          </select>
        </label>
      </div>
      {big && (
        <section className="card alpha-big" aria-live="polite">
          <div className="alpha-ch" lang={v.speak}>
            {big.ch}
          </div>
          {big.hint && <p className="note">{big.hint}</p>}
        </section>
      )}
      {say && <p className="alpha-say">{say}</p>}
      {ask && (
        <div className="row">
          <p className="note">{t.self}</p>
          <button className="btn" onClick={() => ask(true)}>
            {t.good}
          </button>
          <button className="btn ghost" onClick={() => ask(false)}>
            {t.bad}
          </button>
        </div>
      )}
      <div className="alpha-row">
        {g.letters.map((l) => (
          <span key={l.ch} className={`alpha-chip ${marks[l.ch] ?? ""}`} title={l.hint}>
            {l.ch}
          </span>
        ))}
      </div>
      {done && (
        <section className="card">
          <strong className="bigstat">
            {firstTime}/{g.letters.length}
          </strong>{" "}
          {t.firstTime}
          {Object.keys(words).length > 0 && (
            <p className="note">
              {Object.entries(words).map(([w, ok]) => (
                <span key={w}>
                  {ok ? "✓" : "·"} {w}{" "}
                </span>
              ))}
            </p>
          )}
          {nextGroup && (
            <p>
              <a className="btn" href={`/alphabet/${lang}/${nextGroup.n}`}>
                {t.next}
              </a>
            </p>
          )}
        </section>
      )}
    </div>
  );
}
