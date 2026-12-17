"use client";
/**
 * One alphabet session (lib/alphabet.ts), at the learner's pace (the owner, 17 Dec: "way too fast… slow this man
 * down… where's the pronunciation meter?"). For each letter: a big letter, its name said slowly, a tip, the name again;
 * you say it; a meter shows how close it was and what the phone heard. Then you choose: next letter, try again, or hear
 * it again. Nothing moves on by itself unless "Keep going by itself" is ticked.
 */
import { useEffect, useRef, useState } from "react";
import { ALPHABET, ALPHA_VOICE, heardWord, letterScore, type AlphaLang, type Letter } from "@/lib/alphabet";
import { SOUNDS } from "@/lib/sounds";
import { audioSession, canRecognise, listen, releaseMic } from "@/lib/listen";
import { chime, preferredVoice, setPreferredVoice, speak, wait } from "@/lib/audio";

const T = {
  es: { start: "Empezar", stop: "Parar", again: "Otra vez", say: "Ahora tú: dila en voz alta.", listening: "🎙️ Te escucho…", next: "Siguiente letra →", retry: "Probar otra vez", hear: "🔊 Oírla otra vez", spell: "Ahora escucha estas letras y di la palabra.", word: "¿Qué palabra es?", done: "Sesión terminada", avg: "de media", nextSession: "Siguiente sesión →", speed: "Velocidad de la voz", auto: "Seguir solo, sin pulsar", heard: "Oímos", nothing: "No te oímos. Acércate al micrófono y prueba otra vez.", meter: "Pronunciación (estimación del móvil)", self: "¿Cómo te ha salido?", good: "Bien", bad: "Otra vez", great: "Claro.", close: "Casi.", far: "Todavía no.", heardP: "Oímos", clean: "Bien hecho:", nearly: "Casi:", tryThis: "Prueba así:", details: "Detalles de la sesión", voice: "Voz", voiceAuto: "Automática", clear: "Claro", nearlyL: "Casi", notyet: "Todavía no", intro: (n: number) => `Sesión ${n}. Vamos despacio, una letra cada vez. Escucha, y luego tú.`, table: ["Letra", "Mejor", "Intentos", "Lo que oímos"], examples: "Unas palabras con ella. Escucha:", letterAgain: "Y otra vez la letra:" },
  en: { start: "Start", stop: "Stop", again: "Again", say: "Now you: say it out loud.", listening: "🎙️ Listening…", next: "Next letter →", retry: "Try again", hear: "🔊 Hear it again", spell: "Now listen to these letters and say the word.", word: "What's the word?", done: "Session done", avg: "average", nextSession: "Next session →", speed: "Voice speed", auto: "Keep going by itself", heard: "We heard", nothing: "We didn't hear you. Get closer to the mic and try again.", meter: "Pronunciation (the phone's estimate)", self: "How did it go?", good: "Good", bad: "Again", great: "Clear.", close: "Nearly.", far: "Not yet.", heardP: "Heard", clean: "Nicely done:", nearly: "Nearly:", tryThis: "Try it like this:", details: "Session details", voice: "Voice", voiceAuto: "Automatic", clear: "Clear", nearlyL: "Nearly", notyet: "Not yet", intro: (n: number) => `Session ${n}. Slowly, one letter at a time. Listen first, then you.`, table: ["Letter", "Best", "Tries", "What we heard"], examples: "Some words with it. Listen:", letterAgain: "And the letter once more:" },
};

const SOUNDS_T = {
  es: { next: "Siguiente sonido →", spell: "Ahora escucha la palabra por sílabas y dila entera.", intro: (n: number) => `Sesión ${n}. Un sonido cada vez, en palabras reales. Escucha, y luego tú.`, table: ["Sonido", "Mejor", "Intentos", "Lo que oímos"], examples: "Más palabras con este sonido. Escucha:", letterAgain: "Y otra vez:" },
  en: { next: "Next sound →", spell: "Now hear a word in syllables, and say it whole.", intro: (n: number) => `Session ${n}. One sound at a time, in real words. Listen first, then you.`, table: ["Sound", "Best", "Tries", "What we heard"], examples: "More words with this sound. Listen:", letterAgain: "And once more:" },
};

function Meter({ score, label }: { score: number; label: string }) {
  const colour = score >= 75 ? "var(--ok)" : score >= 45 ? "var(--near)" : "var(--bad)";
  return (
    <div className="alpha-meter" role="meter" aria-valuemin={0} aria-valuemax={100} aria-valuenow={score} aria-label={label}>
      <div className="alpha-meter-top">
        <small>{label}</small>
        <strong style={{ color: colour }}>{score}%</strong>
      </div>
      <div className="alpha-meter-bar">
        <span style={{ width: `${score}%`, background: colour }} />
      </div>
    </div>
  );
}

/** `set`: the alphabet (letter names), or the sounds (lib/sounds.ts: real words, sound by sound). Same calm flow. */
export default function AlphabetPlayer({ lang, group, set = "alphabet" }: { lang: AlphaLang; group: number; set?: "alphabet" | "sounds" }) {
  const groups = set === "sounds" ? SOUNDS[lang] : ALPHABET[lang];
  const g = groups.find((x) => x.n === group)!;
  const v = ALPHA_VOICE[lang];
  const t = set === "sounds" ? { ...T[v.ui], ...SOUNDS_T[v.ui] } : T[v.ui];
  const [running, setRunning] = useState(false);
  const [big, setBig] = useState<{ ch: string; hint?: string } | null>(null);
  const [say, setSay] = useState("");
  const [last, setLast] = useState<{ score: number; heard: string; note?: string; hint?: string } | null>(null);
  // Every try, per letter: the results table under the letters (the owner: "where's the data?").
  const [log, setLog] = useState<Record<string, { score: number; heard: string }[]>>({});
  const [best, setBest] = useState<Record<string, number>>({});
  const [words, setWords] = useState<Record<string, boolean>>({});
  const [done, setDone] = useState(false);
  const [rate, setRate] = useState(0.85);
  const [auto, setAuto] = useState(false);
  const [choice, setChoice] = useState<((c: "next" | "retry" | "hear") => void) | null>(null);
  const [ask, setAsk] = useState<((ok: boolean) => void) | null>(null);
  const [example, setExample] = useState<string | null>(null);
  const [syl, setSyl] = useState<number | null>(null);
  const [voices, setVoices] = useState<string[]>([]);
  const [voice, setVoice] = useState<string>("");
  useEffect(() => {
    const load = () => setVoices(speechSynthesis.getVoices().filter((x) => x.lang.toLowerCase().startsWith(v.speak)).map((x) => x.name));
    if (typeof speechSynthesis === "undefined") return;
    load();
    speechSynthesis.addEventListener("voiceschanged", load);
    setVoice(preferredVoice(v.speak) || "");
    return () => speechSynthesis.removeEventListener("voiceschanged", load);
  }, [v.speak]);
  const ctl = useRef<AbortController | null>(null);
  useEffect(() => () => ctl.current?.abort(), []);

  // The guide speaks slowly too, and every line is followed by a real pause.
  const guide = async (text: string, s: AbortSignal) => {
    setSay(text);
    await speak(text, { lang: v.ui, voice: "guide", flavour: "spain", rate: 0.75, signal: s });
    await wait(900, s);
  };
  // A breath before and after every model read, so you're never talked over.
  const model = async (text: string, s: AbortSignal, r = rate) => {
    await wait(350, s);
    await speak(text, { lang: v.speak, voice: "a", flavour: "spain", rate: r, signal: s });
    await wait(1000, s);
  };
  const pick = () => new Promise<"next" | "retry" | "hear">((resolve) => setChoice(() => (c: "next" | "retry" | "hear") => (setChoice(null), resolve(c))));
  const selfCheck = () => new Promise<boolean>((resolve) => setAsk(() => (ok: boolean) => (setAsk(null), resolve(ok))));

  /** Listen once and score the letter; without speech recognition, the learner says how it went. */
  const tryLetter = async (l: Letter, s: AbortSignal) => {
    setSay(t.say);
    await wait(400, s);
    if (!canRecognise()) {
      const ok = await selfCheck();
      return { score: ok ? 80 : 40, heard: "" };
    }
    audioSession("play-and-record");
    chime();
    setSay(t.listening);
    const h = await listen({ ms: 4000, signal: s, lang: v.rec });
    audioSession("playback");
    return letterScore(l, [h.text, ...h.alts], h.confidence);
  };

  // Hear it several times: the name twice, why it matters, a few words with it (each said slowly, with its own
  // pause), then the name once more, and only then your turn.
  const letterTurn = async (l: Letter, s: AbortSignal) => {
    setBig({ ch: l.ch, hint: l.hint });
    setLast(null);
    setExample(null);
    setSyl(null);
    // The sound on its own first (the vowels), then the word, then the word in syllables, then the word again.
    if (l.sound) {
      setExample(l.sound);
      await model(l.sound, s);
      await model(l.sound, s);
      setExample(null);
    }
    await model(l.name, s);
    if (l.syl?.length) {
      for (let i = 0; i < l.syl.length; i++) {
        setSyl(i);
        await model(l.syl[i]!, s, Math.max(0.7, rate - 0.1));
      }
      setSyl(null);
    }
    await model(l.name, s);
    await guide(l.hint, s);
    if (l.why) await guide(l.why, s);
    if (l.ex?.length) {
      await guide(t.examples, s);
      for (const w of l.ex) {
        setExample(w);
        await model(w, s);
      }
      setExample(null);
    }
    await guide(t.letterAgain, s);
    await model(l.name, s);
    for (;;) {
      const r = await tryLetter(l, s);
      setLast({ ...r, hint: l.hint });
      setBest((b) => ({ ...b, [l.ch]: Math.max(b[l.ch] ?? 0, r.score) }));
      setLog((x) => ({ ...x, [l.ch]: [...(x[l.ch] || []), { score: r.score, heard: r.heard }] }));
      await guide(r.heard === "" && canRecognise() ? t.nothing : "note" in r && r.note ? r.note : r.score >= 75 ? t.great : r.score >= 45 ? `${t.close} ${l.hint}` : `${t.far} ${l.hint}`, s);
      if (auto) {
        if (r.score < 45) await model(l.name, s, Math.max(0.7, rate - 0.15));
        await wait(1500, s);
        return;
      }
      const c = await pick();
      if (c === "next") return;
      if (c === "hear") await model(l.name, s, Math.max(0.7, rate - 0.1));
    }
  };

  const start = async () => {
    ctl.current?.abort();
    const c = new AbortController();
    ctl.current = c;
    const s = c.signal;
    setRunning(true);
    setDone(false);
    setBest({});
    setLog({});
    setWords({});
    try {
      await guide(t.intro(g.n), s);
      for (const l of g.letters) await letterTurn(l, s);
      if (g.words.length) {
        setBig(null);
        setLast(null);
        await guide(t.spell, s);
        for (const w of g.words) {
          setBig({ ch: w.spelt.map(() => "_").join(" ") });
          for (const ch of w.spelt) {
            const l = set === "alphabet" ? ALPHABET[lang].flatMap((x) => x.letters).find((x) => x.ch === ch) : null;
            await model(l?.name ?? ch, s);
          }
          setSay(t.word);
          let ok = false;
          if (canRecognise()) {
            audioSession("play-and-record");
            chime();
            const h = await listen({ ms: 4000, signal: s, lang: v.rec });
            audioSession("playback");
            ok = heardWord(w.word, [h.text, ...h.alts]);
          } else ok = await selfCheck();
          setBig({ ch: w.word });
          await model(w.word, s);
          setWords((x) => ({ ...x, [w.word]: ok }));
        }
      }
      setDone(true);
      try {
        const key = "loopdeck.alpha";
        const all = JSON.parse(localStorage.getItem(key) || "{}") as Record<string, string>;
        all[`${set}:${lang}${g.n}`] = new Date().toISOString();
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
      setChoice(null);
      setAsk(null);
    }
  };
  const stop = () => {
    ctl.current?.abort();
    if (typeof speechSynthesis !== "undefined") speechSynthesis.cancel();
  };

  const scores = Object.values(best);
  const avg = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
  const nextGroup = groups.find((x) => x.n === g.n + 1);
  return (
    <div lang={v.ui}>
      <div className="row" style={{ alignItems: "center", gap: 12, flexWrap: "wrap" }}>
        {running ? (
          <button className="btn" onClick={stop}>
            ■ {t.stop}
          </button>
        ) : (
          <button className="btn" onClick={() => void start()}>
            ▶ {done ? t.again : t.start}
          </button>
        )}
        <label className="pillctl">
          {t.speed}
          <select value={rate} onChange={(e) => setRate(Number(e.target.value))}>
            <option value={0.7}>0.7×</option>
            <option value={0.85}>0.85×</option>
            <option value={1}>1×</option>
          </select>
        </label>
        {voices.length > 1 && (
          <label className="pillctl">
            {t.voice}
            <select
              value={voice}
              onChange={(e) => {
                setVoice(e.target.value);
                setPreferredVoice(v.speak, e.target.value || null);
              }}
            >
              <option value="">{t.voiceAuto}</option>
              {voices.map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </label>
        )}
        <label className="pillctl">
          <input type="checkbox" checked={auto} onChange={(e) => setAuto(e.target.checked)} /> {t.auto}
        </label>
      </div>
      {big && (
        <section className="card alpha-big" aria-live="polite">
          <div className={`alpha-ch${big.ch.length > 3 ? " word" : ""}`} lang={v.speak}>
            {big.ch}
          </div>
          {(() => {
            const cur = groups.flatMap((x) => x.letters).find((x) => x.ch === big.ch);
            return cur?.syl?.length ? (
              <div className="alpha-syl" lang={v.speak}>
                {cur.syl.map((x, i) => (
                  <span key={i} className={syl === i ? "on" : ""}>
                    {x}
                  </span>
                ))}
              </div>
            ) : null;
          })()}
          {big.hint && <p className="note">{big.hint}</p>}
          {example && (
            <p className="alpha-ex" lang={v.speak}>
              {example}
            </p>
          )}
        </section>
      )}
      {say && <p className="alpha-say">{say}</p>}
      {last && (
        <section className="card">
          <div className="alpha-verdict">{last.heard === "" ? t.notyet : last.score >= 75 ? t.clear : last.score >= 45 ? t.nearlyL : t.notyet}</div>
          <Meter score={last.score} label={t.meter} />
          {last.heard && (
            <p>
              {t.heardP} «{last.heard}»
              {last.note ? "" : last.hint ? ` · ${last.score >= 75 ? t.clean : last.score >= 45 ? t.nearly : t.tryThis} ${last.hint}` : ""}
            </p>
          )}
          {last.note && <p className="flag">{last.note}</p>}
        </section>
      )}
      {choice && (
        <div className="row" style={{ justifyContent: "center" }}>
          <button className="btn" onClick={() => choice("next")}>
            {t.next}
          </button>
          <button className="btn ghost" onClick={() => choice("retry")}>
            {t.retry}
          </button>
          <button className="btn ghost" onClick={() => choice("hear")}>
            {t.hear}
          </button>
        </div>
      )}
      {ask && (
        <div className="row" style={{ justifyContent: "center" }}>
          <p className="note">{t.self}</p>
          <button className="btn" onClick={() => ask(true)}>
            {t.good}
          </button>
          <button className="btn ghost" onClick={() => ask(false)}>
            {t.bad}
          </button>
        </div>
      )}
      {Object.keys(log).length > 0 && (
        <details className="alpha-details">
          <summary>{t.details}</summary>
        <table className="alpha-table">
          <thead>
            <tr>
              {t.table.map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {g.letters
              .filter((l) => log[l.ch])
              .map((l) => (
                <tr key={l.ch}>
                  <td>
                    <strong>{l.ch}</strong>
                  </td>
                  <td style={{ color: (best[l.ch] ?? 0) >= 75 ? "var(--ok)" : (best[l.ch] ?? 0) >= 45 ? "var(--near)" : "var(--bad)" }}>{best[l.ch] ?? 0}%</td>
                  <td>{log[l.ch]!.map((x) => `${x.score}%`).join(" → ")}</td>
                  <td>{log[l.ch]!.map((x) => (x.heard ? `«${x.heard}»` : "—")).join(", ")}</td>
                </tr>
              ))}
          </tbody>
        </table>
        </details>
      )}
      <div className="alpha-row">
        {g.letters.map((l) => {
          const b = best[l.ch];
          return (
            <span key={l.ch} className={`alpha-chip ${b === undefined ? "" : b >= 75 ? "first" : b >= 45 ? "second" : "later"}`} title={b === undefined ? l.hint : `${b}%`}>
              {l.ch}
            </span>
          );
        })}
      </div>
      {done && (
        <section className="card">
          <h3>{t.done}</h3>
          <Meter score={avg} label={`${t.meter}, ${t.avg}`} />
          <div className="alpha-row">
            {g.letters.map((l) => (
              <span key={l.ch} className="note">
                {l.ch} {best[l.ch] ?? 0}%{" "}
              </span>
            ))}
          </div>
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
              <a className="btn" href={`/${set}/${lang}/${nextGroup.n}`}>
                {t.nextSession}
              </a>
            </p>
          )}
        </section>
      )}
    </div>
  );
}
