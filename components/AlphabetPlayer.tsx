"use client";
import "@/styles/feat-alpha.css";
/**
 * One alphabet or sounds session, drilled the lib/drill.ts way (the owner, 17 Dec: "learners should be speaking 80% of
 * the time"). Each letter: hear it once, say it (guided); then say it from memory with no audio first (recall). Two
 * clean hits lock it in (● ●). A clean answer gets a ding and a green flash, no words. A miss gets one short cue on
 * screen, the letter again, and a retry; a miss from memory comes back a couple of letters later. Tips, why it matters,
 * examples and syllables are behind a tap, or all of it, every new letter, with "Talk me through each new letter".
 * Pause stops before the next rep, for your own pace.
 */
import MouthCue from "./MouthCue";
import { MOUTH_TEXT } from "@/lib/mouth";
import { useEffect, useRef, useState } from "react";
import { ALPHABET, ALPHA_VOICE, heardWord, letterScore, type AlphaLang, type Letter } from "@/lib/alphabet";
import { SOUNDS } from "@/lib/sounds";
import { audioSession, canRecognise, listen, micReason, releaseMic, speechOnly } from "@/lib/listen";
import { chime, ding, speak, wait } from "@/lib/audio";
import { LETTER, afterTry, cue, deal, fresh, locked, repFor, tierOf, type Card, type Mastery, type Rep, type Tier } from "@/lib/drill";
import Pips from "./Pips";
import VoicePicker from "./VoicePicker";
import { noteTrouble } from "@/lib/trouble";
import { keepAwake } from "@/lib/awake";
import MicCheck from "./MicCheck";

const T = {
  es: { start: "Empezar", stop: "Parar", again: "Otra vez", say: "Ahora tú: dila en voz alta.", listening: "🎙️ Te escucho…", next: "Siguiente letra →", retry: "Probar otra vez", hear: "🔊 Oírla otra vez", spell: "Ahora escucha estas letras y di la palabra.", word: "¿Qué palabra es?", done: "Sesión terminada", avg: "de media", nextSession: "Siguiente sesión →", speed: "Velocidad de la voz", auto: "Seguir solo, sin pulsar", heard: "Oímos", nothing: "No te oímos. Acércate al micrófono y prueba otra vez.", meter: "Pronunciación (estimación del móvil)", self: "¿Cómo te ha salido?", good: "Bien", bad: "Otra vez", great: "Claro.", close: "Casi.", far: "Todavía no.", heardP: "Oímos", clean: "Bien hecho:", nearly: "Casi:", tryThis: "Prueba así:", details: "Detalles de la sesión", voice: "Voz", guideVoice: "Voz del guía", voiceAuto: "Automática", clear: "Claro", nearlyL: "Casi", notyet: "Todavía no", intro: (n: number) => `Sesión ${n}. Vamos despacio, una letra cada vez. Escucha, y luego tú.`, table: ["Letra", "Mejor", "Intentos", "Lo que oímos"], examples: "Unas palabras con ella. Escucha:", letterAgain: "Y otra vez la letra:", guided: "Escucha y repite", recall: "De memoria", pause: "Pausa", resume: "Seguir", teach: "Explícame cada letra nueva", tipB: "💡 Consejo", whyB: "¿Por qué importa?", exB: "+ Ejemplos", sylB: "🐢 Por sílabas", againB: "🔊 Otra vez", wrap: "Dos de memoria, para terminar.", lockedL: "Fijadas", keep: "Para repasar", intro2: "Cascos puestos. La oyes una vez y la dices tú." },
  en: { start: "Start", stop: "Stop", again: "Again", say: "Now you: say it out loud.", listening: "🎙️ Listening…", next: "Next letter →", retry: "Try again", hear: "🔊 Hear it again", spell: "Now listen to these letters and say the word.", word: "What's the word?", done: "Session done", avg: "average", nextSession: "Next session →", speed: "Voice speed", auto: "Keep going by itself", heard: "We heard", nothing: "We didn't hear you. Get closer to the mic and try again.", meter: "Pronunciation (the phone's estimate)", self: "How did it go?", good: "Good", bad: "Again", great: "Clear.", close: "Nearly.", far: "Not yet.", heardP: "Heard", clean: "Nicely done:", nearly: "Nearly:", tryThis: "Try it like this:", details: "Session details", voice: "Voice", guideVoice: "Guide's voice", voiceAuto: "Automatic", clear: "Clear", nearlyL: "Nearly", notyet: "Not yet", intro: (n: number) => `Session ${n}. Slowly, one letter at a time. Listen first, then you.`, table: ["Letter", "Best", "Tries", "What we heard"], examples: "Some words with it. Listen:", letterAgain: "And the letter once more:", guided: "Listen, then say it", recall: "From memory", pause: "Pause", resume: "Carry on", teach: "Talk me through each new letter", tipB: "💡 Tip", whyB: "Why it matters", exB: "+ Examples", sylB: "🐢 In syllables", againB: "🔊 Again", wrap: "Two from memory, to finish.", lockedL: "Locked in", keep: "Keep practising", intro2: "Headphones on. Hear it once, then say it." },
};

const SOUNDS_T = {
  es: { next: "Siguiente sonido →", spell: "Ahora escucha la palabra por sílabas y dila entera.", intro: (n: number) => `Sesión ${n}. Un sonido cada vez, en palabras reales. Escucha, y luego tú.`, table: ["Sonido", "Mejor", "Intentos", "Lo que oímos"], examples: "Más palabras con este sonido. Escucha:", letterAgain: "Y otra vez:", teach: "Explícame cada sonido nuevo" },
  en: { next: "Next sound →", spell: "Now hear a word in syllables, and say it whole.", intro: (n: number) => `Session ${n}. One sound at a time, in real words. Listen first, then you.`, table: ["Sound", "Best", "Tries", "What we heard"], examples: "More words with this sound. Listen:", letterAgain: "And once more:", teach: "Talk me through each new sound" },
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
type Extra = "tip" | "why" | "ex" | "syl" | "again";

/** `set`: the alphabet (letter names), or the sounds (lib/sounds.ts: real words, sound by sound). Same drill. */
export default function AlphabetPlayer({ lang, group, set = "alphabet" }: { lang: AlphaLang; group: number; set?: "alphabet" | "sounds" }) {
  const groups = set === "sounds" ? SOUNDS[lang] : ALPHABET[lang];
  const g = groups.find((x) => x.n === group)!;
  const v = ALPHA_VOICE[lang];
  const t = set === "sounds" ? { ...T[v.ui], ...SOUNDS_T[v.ui] } : T[v.ui];
  const [running, setRunning] = useState(false);
  const [big, setBig] = useState<{ ch: string; hint?: string } | null>(null);
  const [rep, setRep] = useState<Rep | null>(null);
  const [say, setSay] = useState("");
  const [last, setLast] = useState<{ score: number; heard: string; note?: string; tier: Tier; cue?: string } | null>(null);
  // Every try, per letter: the results table under the letters (the owner: "where's the data?").
  const [log, setLog] = useState<Record<string, { score: number; heard: string }[]>>({});
  const [best, setBest] = useState<Record<string, number>>({});
  const [mastery, setMastery] = useState<Record<string, Mastery>>({});
  const [words, setWords] = useState<Record<string, boolean>>({});
  const [done, setDone] = useState(false);
  const [rate, setRate] = useState(0.85);
  const [teach, setTeach] = useState(false);
  const [paused, setPaused] = useState(false);
  const [listening, setListening] = useState(false);
  const [flash, setFlash] = useState(0);
  const [ask, setAsk] = useState<((ok: boolean) => void) | null>(null);
  // The live stage (18 Dec, Gemini): is the voice playing (teal), and the "where's the beat?" question before you speak.
  const [talking, setTalking] = useState(false);
  const [beat, setBeat] = useState<{ syl: string[]; answer: number; picked: number | null } | null>(null);
  const beatRes = useRef<((i: number) => void) | null>(null);
  const beatAsked = useRef(new Set<string>());
  // Skip for now, and "done speaking" (ends the listening window early).
  const skipRef = useRef<string | null>(null);
  const doneCtl = useRef<AbortController | null>(null);
  const missedRef = useRef(new Set<string>());
  const [example, setExample] = useState<string | null>(null);
  const [syl, setSyl] = useState<number | null>(null);

  const ctl = useRef<AbortController | null>(null);
  const pausedRef = useRef(false);
  const teachRef = useRef(false);
  const rateRef = useRef(0.85);
  const extra = useRef<{ kind: Extra; ch: string } | null>(null);
  const prevCh = useRef("");
  useEffect(() => () => ctl.current?.abort(), []);
  useEffect(() => {
    try {
      const on = localStorage.getItem("loopdeck.teach") === "1";
      setTeach(on);
      teachRef.current = on;
    } catch {
      /* private mode */
    }
  }, []);
  rateRef.current = rate;

  // The guide only speaks when asked (a tap, or "Talk me through"), slowly, with a pause after.
  const guide = async (text: string, s: AbortSignal) => {
    setSay(text);
    setTalking(true);
    try {
      await speak(text, { lang: v.ui, voice: "guide", flavour: "spain", rate: 0.75, signal: s });
    } finally {
      setTalking(false);
    }
    await wait(700, s);
  };
  // A breath before and after every model read, so you're never talked over.
  const model = async (text: string, s: AbortSignal, r = rateRef.current) => {
    await wait(300, s);
    setTalking(true);
    try {
      await speak(text, { lang: v.speak, voice: "a", flavour: "spain", rate: r, signal: s });
    } finally {
      setTalking(false);
    }
    await wait(600, s);
  };
  const gate = async (s: AbortSignal) => {
    while (pausedRef.current) await wait(200, s);
  };
  const selfCheck = () => new Promise<boolean>((resolve) => setAsk(() => (ok: boolean) => (setAsk(null), resolve(ok))));
  const slow = () => Math.max(0.7, rateRef.current - 0.1);

  const syllables = async (l: Letter, s: AbortSignal) => {
    if (!l.syl?.length) return;
    for (let i = 0; i < l.syl.length; i++) {
      setSyl(i);
      await model(l.syl[i]!, s, slow());
    }
    setSyl(null);
  };
  const examples = async (l: Letter, s: AbortSignal) => {
    for (const w of l.ex ?? []) {
      setExample(w);
      await model(w, s);
    }
    setExample(null);
  };
  /** Whatever was tapped (tip, why, examples, syllables, again), played before the mic opens. */
  const extras = async (l: Letter, s: AbortSignal) => {
    for (;;) {
      const x = extra.current;
      extra.current = null;
      if (!x || x.ch !== l.ch) return;
      if (x.kind === "tip") await guide(l.hint, s);
      else if (x.kind === "why" && l.why) await guide(l.why, s);
      else if (x.kind === "ex") await examples(l, s);
      else if (x.kind === "syl") await syllables(l, s);
      else await model(l.name, s, slow());
      setSay("");
    }
  };
  /** The full talk-through, the first time a letter is met, only when "Talk me through" is on. */
  const teachLetter = async (l: Letter, s: AbortSignal) => {
    if (l.sound) {
      setExample(l.sound);
      await model(l.sound, s);
      await model(l.sound, s);
      setExample(null);
    }
    await model(l.name, s);
    await syllables(l, s);
    await guide(l.hint, s);
    if (l.why) await guide(l.why, s);
    if (l.ex?.length) {
      await guide(t.examples, s);
      await examples(l, s);
    }
    await guide(t.letterAgain, s);
    setSay("");
  };

  /** Listen once and score the letter; without speech recognition, the learner says how it went. */
  const tryLetter = async (l: Letter, s: AbortSignal) => {
    if (!canRecognise()) {
      setSay(t.self);
      const ok = await selfCheck();
      setSay("");
      return { score: ok ? 80 : 30, heard: ok ? l.ch : "" };
    }
    audioSession("play-and-record");
    chime();
    setListening(true);
    setSay(t.listening);
    try {
      // Android's recogniser takes a moment to start after its own beep: a longer window there.
      const d = new AbortController();
      doneCtl.current = d;
      const h = await listen({ ms: speechOnly() ? 6500 : 4500, signal: s, done: d.signal, lang: v.rec });
      if (skipRef.current === l.ch) return { score: 0, heard: "", skipped: true as const };
      return { ...letterScore(l, [h.text, ...h.alts], h.confidence), error: h.error };
    } finally {
      doneCtl.current = null;
      setListening(false);
      setSay("");
      audioSession("playback");
    }
  };
  /** Ear before mouth (18 Dec): on a word's second pass, accents hidden, tap the syllable that carries the beat. */
  const askBeat = async (l: Letter, s: AbortSignal) => {
    const strip = (x: string) => x.normalize("NFD").replace(/[\u0301]/g, "").normalize("NFC");
    setBeat({ syl: l.syl!.map(strip), answer: l.stress!, picked: null });
    await model(l.name, s);
    const i = await new Promise<number>((res) => {
      beatRes.current = res;
      s.addEventListener("abort", () => res(-1), { once: true });
    });
    beatRes.current = null;
    if (s.aborted) throw new Error("stopped");
    setBeat((b) => (b ? { ...b, picked: i } : b));
    if (i === l.stress) ding();
    await wait(1100, s);
    setBeat(null);
  };

  /** One rep on the front card; returns the new queue. */
  const repOn = async (queue: Card<Letter>[], seen: Set<string>, s: AbortSignal): Promise<Card<Letter>[]> => {
    const card = queue[0]!;
    const l = card.item;
    const r0 = repFor(card.m);
    // A new letter: the last letter's verdict goes (the same letter keeps it, so the cue stays while you retry).
    if (prevCh.current !== l.ch) setLast(null);
    prevCh.current = l.ch;
    setBig({ ch: l.ch, hint: l.hint });
    setRep(r0);
    setExample(null);
    setSyl(null);
    if (r0 === "guided") {
      if (teachRef.current && !seen.has(l.ch)) await teachLetter(l, s);
      else {
        // Hear it once (a retry: a touch slower). The bare vowel first, for the sounds that have one.
        if (l.sound && card.misses === 0) await model(l.sound, s);
        await model(l.name, s, card.misses ? slow() : rateRef.current);
      }
    } else if (l.syl && l.syl.length > 1 && l.stress !== undefined && !beatAsked.current.has(l.ch)) {
      beatAsked.current.add(l.ch);
      await askBeat(l, s);
    } else await wait(500, s);
    seen.add(l.ch);
    await extras(l, s);
    await gate(s);
    if (skipRef.current === l.ch) {
      skipRef.current = null;
      setLast(null);
      return queue.slice(1);
    }
    const r = await tryLetter(l, s);
    if ("skipped" in r) {
      skipRef.current = null;
      setLast(null);
      return queue.slice(1);
    }
    const tier: Tier = r.heard === "" ? "miss" : tierOf(r.score, LETTER);
    if (tier !== "clean") missedRef.current.add(l.ch);
    setBest((b) => ({ ...b, [l.ch]: Math.max(b[l.ch] ?? 0, r.score) }));
    setLog((x) => ({ ...x, [l.ch]: [...(x[l.ch] || []), { score: r.score, heard: r.heard }] }));
    if (r.heard) noteTrouble({ key: `${set}:${lang}:${l.ch}`, kind: set === "sounds" ? "sound" : "letter", lang, label: l.ch, href: `/${set}/${lang}/${g.n}` }, r.score);
    const next = afterTry(queue, tier);
    setMastery((m) => ({ ...m, [l.ch]: next.card.m }));
    if (tier === "clean") {
      // No words: a ding, a flash, the next rep.
      ding();
      setFlash((f) => f + 1);
      setLast({ ...r, tier });
      await wait(650, s);
      return next.queue;
    }
    // One short cue on screen; the letter said again unless the retry (next rep) says it anyway.
    const c = r.heard === "" && canRecognise() ? `${t.nothing}${"error" in r && r.error ? ` ${micReason(r.error, v.ui)}` : ""}` : "note" in r && r.note ? cue(r.note) : cue(l.hint);
    setLast({ ...r, tier, cue: c });
    if (next.step !== "retry") await model(l.name, s, slow());
    else await wait(1500, s);
    return next.queue;
  };

  const start = async () => {
    ctl.current?.abort();
    const c = new AbortController();
    ctl.current = c;
    const s = c.signal;
    setRunning(true);
    setDone(false);
    const wake = keepAwake(() => stop());
    setBest({});
    setLog({});
    setWords({});
    setMastery({});
    setLast(null);
    beatAsked.current = new Set();
    missedRef.current = new Set();
    skipRef.current = null;
    try {
      await guide(teachRef.current ? t.intro(g.n) : t.intro2, s);
      setSay("");
      let queue = deal(g.letters);
      const seen = new Set<string>();
      const tries: Record<string, number> = {};
      while (queue.length) {
        await gate(s);
        const ch = queue[0]!.item.ch;
        tries[ch] = (tries[ch] ?? 0) + 1;
        queue = await repOn(queue, seen, s);
      }
      if (g.words.length) {
        setBig(null);
        setLast(null);
        setRep(null);
        await guide(t.spell, s);
        for (const w of g.words) {
          await gate(s);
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
            setListening(true);
            const h = await listen({ ms: 4000, signal: s, lang: v.rec });
            setListening(false);
            audioSession("playback");
            ok = heardWord(w.word, [h.text, ...h.alts]);
          } else ok = await selfCheck();
          setSay("");
          setBig({ ch: w.word });
          if (ok) {
            ding();
            setFlash((f) => f + 1);
            await wait(500, s);
          } else await model(w.word, s);
          setWords((x) => ({ ...x, [w.word]: ok }));
        }
      }
      // The wrap: two from memory, the ones that took most work, so you leave on a win.
      // Only the words that needed another go (18 Dec): a clean session goes straight to the finish.
      const two = g.letters.filter((l) => missedRef.current.has(l.ch)).sort((a, b) => (tries[b.ch] ?? 0) - (tries[a.ch] ?? 0)).slice(0, 2);
      if (two.length) {
        setLast(null);
        await guide(t.wrap, s);
        setSay("");
        for (const l of two) {
          await gate(s);
          setBig({ ch: l.ch, hint: l.hint });
          setRep("recall");
          await wait(400, s);
          const r = await tryLetter(l, s);
          if ("skipped" in r) {
            skipRef.current = null;
            setLast(null);
            continue;
          }
          const tier: Tier = r.heard === "" ? "miss" : tierOf(r.score, LETTER);
          setBest((b) => ({ ...b, [l.ch]: Math.max(b[l.ch] ?? 0, r.score) }));
          setLog((x) => ({ ...x, [l.ch]: [...(x[l.ch] || []), { score: r.score, heard: r.heard }] }));
          if (tier === "clean") {
            ding();
            setFlash((f) => f + 1);
            setLast({ ...r, tier });
            await wait(650, s);
          } else {
            setLast({ ...r, tier, cue: cue(l.hint) });
            await model(l.name, s, slow());
          }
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
      wake();
      releaseMic();
      setRunning(false);
      setListening(false);
      setSay("");
      setBig(null);
      setRep(null);
      setAsk(null);
      setBeat(null);
      setTalking(false);
      pausedRef.current = false;
      setPaused(false);
    }
  };
  const stop = () => {
    ctl.current?.abort();
    if (typeof speechSynthesis !== "undefined") speechSynthesis.cancel();
  };
  const togglePause = () => {
    pausedRef.current = !pausedRef.current;
    setPaused(pausedRef.current);
  };
  const tap = (kind: Extra) => big && (extra.current = { kind, ch: big.ch });
  const skip = () => {
    if (!big) return;
    skipRef.current = big.ch;
    doneCtl.current?.abort();
  };
  const doneSpeaking = () => doneCtl.current?.abort();
  // Tap a word before starting to hear it (18 Dec): proves the sound works before the mic session.
  const previewCtl = useRef<AbortController | null>(null);
  const preview = (l: Letter) => {
    previewCtl.current?.abort();
    if (typeof speechSynthesis !== "undefined") speechSynthesis.cancel();
    const c = new AbortController();
    previewCtl.current = c;
    void model(l.name, c.signal).catch(() => {});
  };

  const scores = Object.values(best);
  const avg = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
  const nextGroup = groups.find((x) => x.n === g.n + 1);
  const cur = big ? groups.flatMap((x) => x.letters).find((x) => x.ch === big.ch) : undefined;
  const lockedN = g.letters.filter((l) => mastery[l.ch] && locked(mastery[l.ch]!)).length;
  // The ring round the word (18 Dec): teal while the voice plays, purple when it's your turn, amber to try again, green when clear.
  const ring = listening ? "turn" : talking ? "play" : beat ? "turn" : last && last.tier !== "clean" ? "again" : last?.tier === "clean" ? "ok" : "play";
  const ringLabel = { play: v.ui === "es" ? "👂 Escucha" : "👂 Listen", turn: beat ? (v.ui === "es" ? "👆 ¿Dónde va la fuerza?" : "👆 Where's the beat?") : v.ui === "es" ? "🎙️ Te toca" : "🎙️ Your turn", again: v.ui === "es" ? "↻ Otra vez" : "↻ Try again", ok: "✓" }[ring];
  const at = cur ? g.letters.findIndex((x) => x.ch === cur.ch) : -1;
  return (
    <div lang={v.ui} className={`alpha-player${running ? " running" : ""}`}>
      {/* The launch strip (18 Dec, Gemini: "Start and the first word above the fold; settings out of the way"). */}
      <div className="alpha-launch">
      <div className="alpha-launch-main">
        {running ? (
          <>
            <button className="btn" onClick={stop}>
              ■ {t.stop}
            </button>
            <button className="btn ghost" onClick={togglePause} aria-pressed={paused}>
              {paused ? `▶ ${t.resume}` : `⏸ ${t.pause}`}
            </button>
            {cur && (
              <button className="btn ghost" disabled={listening} onClick={() => tap("again")}>
                {t.againB}
              </button>
            )}
            {listening && (
              <button className="btn" onClick={doneSpeaking}>
                {v.ui === "es" ? "✓ Ya lo he dicho" : "✓ Done speaking"}
              </button>
            )}
            {cur && last && last.tier !== "clean" && (
              <button className="btn ghost alpha-skip" onClick={skip}>
                {v.ui === "es" ? "Saltar por ahora →" : "Skip for now →"}
              </button>
            )}
          </>
        ) : (
          <button className="btn alpha-go" onClick={() => void start()}>
            ▶ {done ? t.again : t.start}
          </button>
        )}
        {!running && !done && <MicCheck ui={v.ui} lang={v.rec} kind={set === "sounds" ? "sounds" : "letters"} compact />}
      </div>
      {!running && (
        <div className="alpha-preview" translate="no">
          <span className="alpha-preview-t">{v.ui === "es" ? "Toca para oír:" : "Tap to hear:"}</span>
          {g.letters.map((l) => {
            const m = mastery[l.ch];
            return (
              <button key={l.ch} className={`alpha-pill ${!m ? "" : locked(m) ? "first" : m.hits ? "second" : "later"}`} lang={v.speak} onClick={() => preview(l)} title={l.hint}>
                {l.syl && l.stress !== undefined
                  ? l.syl.map((x, i) => (
                      <span key={i} className={i === l.stress ? "beat" : ""}>
                        {i ? "·" : ""}
                        {x}
                      </span>
                    ))
                  : l.ch}
              </button>
            );
          })}
        </div>
      )}
      {!running && <details className="alpha-settings">
        <summary>
          ⚙️ {rate}× · {t.voice}
        </summary>
        <div className="alpha-settings-in">
        <label className="pillctl">
          {t.speed}
          <select value={rate} onChange={(e) => setRate(Number(e.target.value))}>
            <option value={0.6}>0.6×</option>
            <option value={0.7}>0.7×</option>
            <option value={0.85}>0.85×</option>
            <option value={1}>1×</option>
          </select>
        </label>
        <VoicePicker lang={v.speak} role="model" label={t.voice} auto={t.voiceAuto} sample={v.speak === "es" ? "Hola, ¿qué tal?" : "Hello, how are you?"} />
        <VoicePicker lang={v.ui} role="guide" label={t.guideVoice} auto={t.voiceAuto} sample={v.ui === "es" ? "Hola, soy tu guía." : "Hello, I'm your guide."} />
        <label className="pillctl">
          <input
            type="checkbox"
            checked={teach}
            onChange={(e) => {
              setTeach(e.target.checked);
              teachRef.current = e.target.checked;
              try {
                localStorage.setItem("loopdeck.teach", e.target.checked ? "1" : "0");
              } catch {
                /* private mode */
              }
            }}
          />{" "}
          {t.teach}
        </label>
        </div>
      </details>}
      </div>
      {big && (
        <section key={flash} className={`card alpha-big ring-${ring}${flash && last?.tier === "clean" ? " flash" : ""}`} aria-live="polite">
          <div className="alpha-stagebar">
            {at >= 0 && <span>{v.ui === "es" ? `Palabra ${at + 1} de ${g.letters.length}` : `${set === "sounds" ? "Word" : "Letter"} ${at + 1} of ${g.letters.length}`}</span>}
            <span className={`alpha-state ${ring}`}>{ringLabel}</span>
            {rep && <span className={`alpha-rep ${rep}`}>{rep === "recall" ? t.recall : t.guided}</span>}
          </div>
          {beat ? (
            <div className="alpha-beat" lang={v.speak} translate="no">
              {beat.syl.map((x, i) => (
                <button
                  key={i}
                  className={beat.picked === null ? "" : i === beat.answer ? "right" : i === beat.picked ? "wrong" : ""}
                  disabled={beat.picked !== null}
                  onClick={() => beatRes.current?.(i)}
                >
                  {x}
                </button>
              ))}
              {beat.picked !== null && <p className="alpha-beat-note">{beat.picked === beat.answer ? (v.ui === "es" ? "¡Eso es! Ahora dila tú." : "That's it! Now say it.") : v.ui === "es" ? `La fuerza va en «${beat.syl[beat.answer]}». Ahora dila tú.` : `The beat is on «${beat.syl[beat.answer]}». Now say it.`}</p>}
            </div>
          ) : (
          <div className={`alpha-ch${big.ch.length > 3 ? " word" : ""}`} lang={v.speak} translate="no">
            {big.ch}
            {cur && <Pips m={mastery[cur.ch]} />}
          </div>
          )}
          {/* Hidden during "where's the beat?", or it gives the answer away. */}
          {!beat && cur?.syl?.length ? (
            <div className="alpha-syl" lang={v.speak} translate="no">
              {cur.syl.map((x, i) => (
                <span key={i} className={`${syl === i ? "on" : ""}${cur.stress === i ? " beat" : ""}`}>
                  {x}
                </span>
              ))}
            </div>
          ) : null}
          {cur?.mouth && (
            <div className="alpha-mouth">
              <MouthCue kind={cur.mouth} size={150} />
              <p>
                <b>{v.ui === "es" ? "👄 La boca" : "👄 Your mouth"}</b> {MOUTH_TEXT[v.ui][cur.mouth]}
              </p>
            </div>
          )}
          {example && (
            <p className="alpha-ex" lang={v.speak} translate="no">
              {example}
            </p>
          )}
          {last && last.tier !== "clean" && last.cue && <p className="alpha-cue">{last.cue}</p>}
        </section>
      )}
      {running && cur && (
        <div className="extras">
          <button className="btn ghost" disabled={listening} onClick={() => tap("tip")}>
            {t.tipB}
          </button>
          {cur.why && (
            <button className="btn ghost" disabled={listening} onClick={() => tap("why")}>
              {t.whyB}
            </button>
          )}
          {!!cur.ex?.length && (
            <button className="btn ghost" disabled={listening} onClick={() => tap("ex")}>
              {t.exB}
            </button>
          )}
          {!!cur.syl?.length && (
            <button className="btn ghost" disabled={listening} onClick={() => tap("syl")}>
              {t.sylB}
            </button>
          )}
        </div>
      )}
      {say && <p className="alpha-say">{say}</p>}
      {last && last.tier !== "clean" && (
        <section className="card">
          <div className="alpha-verdict">{last.heard === "" ? t.notyet : last.tier === "near" ? t.nearlyL : t.notyet}</div>
          {/* No raw percentage mid-session (18 Dec): the word's beats, the strong one marked, to say again. The score is in Session details. */}
          {cur && (
            <div className="alpha-fb" lang={v.speak} translate="no">
              {(cur.syl ?? [cur.ch]).map((x, i) => (
                <span key={i} className={cur.stress === i ? "beat" : ""}>
                  {x} ↻
                </span>
              ))}
            </div>
          )}
          {last.heard && (
            <p>
              {t.heardP} «{last.heard}»
            </p>
          )}
        </section>
      )}
      {ask && (
        <div className="row" style={{ justifyContent: "center" }}>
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
                      <strong translate="no">{l.ch}</strong>
                      <Pips m={mastery[l.ch]} />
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
      {running && <div className="alpha-row" translate="no">
        {g.letters.map((l) => {
          const m = mastery[l.ch];
          return (
            <span key={l.ch} className={`alpha-chip ${!m ? "" : locked(m) ? "first" : m.hits ? "second" : "later"}`} title={l.hint}>
              {l.ch}
            </span>
          );
        })}
      </div>}
      {done && (
        <section className="card">
          <h3>{t.done}</h3>
          <p>
            <strong>
              {t.lockedL}: {lockedN} / {g.letters.length}
            </strong>
          </p>
          <Meter score={avg} label={`${t.meter}, ${t.avg}`} />
          <div className="alpha-row" translate="no">
            {g.letters.map((l) => (
              <span key={l.ch} className="note">
                {l.ch}
                <Pips m={mastery[l.ch] ?? fresh()} /> {best[l.ch] ?? 0}%{" "}
              </span>
            ))}
          </div>
          {lockedN < g.letters.length && (
            <p className="note">
              {t.keep}: {g.letters.filter((l) => !(mastery[l.ch] && locked(mastery[l.ch]!))).map((l) => l.ch).join(", ")}
            </p>
          )}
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
