"use client";
import { recLang } from "@/lib/say-check";
import { addCards } from "@/lib/review";
import { regionNote } from "@/lib/wordbank";
import "@/styles/feat-cold.css";
/**
 * A scripted end-of-level roleplay (content/roleplays.ts): a short scene with the other person's lines spoken, the
 * learner answering out loud at their own pace (they tap Hablar; nothing moves on by itself), a toolkit of the lesson's
 * phrases, a whisper when they're stuck, one curveball, and three takeaways at the end. Free: no AI, the phone's own
 * voice and speech recognition. Nothing is sent or kept except a phrase the learner chooses to save for review.
 */
import { useEffect, useMemo, useRef, useState } from "react";
import { reactionFor } from "@/lib/branch";
import { chime, ding, speak } from "@/lib/audio";
import { canRecognise, listen, micReason, primeMic } from "@/lib/listen";
import { asksAgain, judge, OK, cueFor, boldKeys, toneOf, aimUsed, remixTurns, withCutIn, missedTurns } from "@/lib/roleplay";
import { CUTIN, TWISTS } from "@/content/remix";
import { review } from "@/lib/recall";
import type { RolePlay as Play } from "@/content/roleplays";
import { rpKey, type RpKept } from "@/lib/deck";
import DinnerScene, { type Mood } from "./DinnerScene";
import MicWave from "./MicWave";
import { modelHits } from "@/lib/talk";
import { beatsOf } from "@/lib/syllables";
import { MEANS } from "@/content/scene-meanings";
import { isPinned, loadClutch, toggleClutch, type Clutch } from "@/lib/clutch";

const PLACE: Record<string, string> = { restaurant: "🍽️", cafe: "☕", pub: "🍺", home: "🏠", park: "🌳", party: "🎉" };

const T = {
  es: { pal: "Tu acompañante", cheer: "¡Muy bien!", encourage: "¡Tú puedes!", with: "Cenas con:", woman: "👩 una mujer", man: "👨 un hombre", kit: "Tu kit", kitHint: "Toca una frase para oírla.", start: "▶ Empezar la escena", speak: "🎙️ Hablar", listening: "Te escucho…", again: "🔊 Otra vez", slow: "🐢 Más despacio", means: "¿Qué significa?", you: "Tú", them: "Camarero", ok: "✓ ¡Bien!", miss: "Casi.", tryAgain: "↺ Prueba otra vez", go: "Seguir →", goAnyway: "Seguir igual →", none: "No te he oído.", end: "Escena terminada", well: "Lo que hiciste bien", upgrade: "Para sonar más natural", yours: "Tú:", natural: "Natural:", save: "★ Guardar para repasar", saved: "✓ Guardada", replay: "↺ Repetir la escena", allGood: "Todo natural. ¡Muy bien!", turnsOk: (a: number, b: number) => `${a} de ${b} respuestas a la primera.`, curve: "Imprevisto", goal: "Tu objetivo", ideas: "Puedes decir (toca para oírlo):", orOwn: "…o dilo a tu manera. Toca Hablar cuando estés listo.", heardLbl: "Oí:", turnOf: (a: number, b: number) => `Turno ${a} de ${b}`, tones: "Tres formas de resolverlo (toca para oírla):", warm: "Calentamiento de 15 segundos", cutin: "Interrupción", cutOn: "🗣️ Con interrupciones", cutOff: "Sin interrupciones", remixOn: "🎲 Remix: imprevistos al azar", remixOff: "Cena clásica", remixNote: "Cada vez, dos imprevistos distintos.", warmHint: "Elige una frase que vas a intentar usar, y cómo quieres la escena.", mode: "Modo", withCurves: "🌊 Con imprevistos", calmMode: "🍃 Tranquila, sin imprevistos", aimNow: "Tu objetivo", aimDone: (a: string) => `🎯 Usaste tu frase objetivo: «${a}». ¡Bien!`, aimNext: (a: string) => `🎯 La próxima vez, intenta meter: «${a}».`, calmNext: "🌊 La has hecho en modo tranquilo. Cuando quieras, actívale los imprevistos.", tone: { polite: "🙂 Educado", firm: "💪 Firme", casual: "😎 Con un amigo" }, pin: "Guardar en mis frases clave", pinned: "Guardada", clutchLink: "⭐ Mis frases clave", repair: "¡Bien pedido! Otra vez, más despacio.", repairs: (n: number) => `🛟 Pediste que te lo repitieran ${n} ${n === 1 ? "vez" : "veces"}: eso es saber conversar, no un fallo.`, meansOn: "Ver significados", meansOff: "Ocultar significados", history: (n: number) => `Ver la conversación (${n})`, noRec: "Este navegador no puede oírte. Abre la página en Chrome o Safari.", routed: (n: number) => `🔁 ${n === 1 ? "Esta frase vuelve" : `Estas ${n} frases vuelven`} en tu repaso, sin que hagas nada.`, speed: "Velocidad", natural1: "🗣️ Velocidad natural", clear1: "🐢 Más clara y despacio" },
  en: { pal: "Your companion", cheer: "¡Muy bien!", encourage: "You've got this!", with: "Dining with:", woman: "👩 a woman", man: "👨 a man", kit: "Your toolkit", kitHint: "Tap a phrase to hear it.", start: "▶ Start the scene", speak: "🎙️ Speak", listening: "Listening…", again: "🔊 Again", slow: "🐢 Slower", means: "What does it mean?", you: "You", them: "Waiter", ok: "✓ Nice!", miss: "Nearly.", tryAgain: "↺ Try again", go: "Carry on →", goAnyway: "Carry on anyway →", none: "I didn't hear you.", end: "Scene done", well: "What you did well", upgrade: "To sound more natural", yours: "You:", natural: "Natural:", save: "★ Save for review", saved: "✓ Saved", replay: "↺ Play the scene again", allGood: "All natural. Well done!", turnsOk: (a: number, b: number) => `${a} of ${b} answers first time.`, curve: "Curveball", goal: "Your goal", ideas: "You could say (tap to hear it):", orOwn: "…or say it your own way. Tap Speak when you're ready.", heardLbl: "I heard:", turnOf: (a: number, b: number) => `Turn ${a} of ${b}`, tones: "Three ways to handle it (tap to hear one):", warm: "15-second warm-up", cutin: "Interruption", cutOn: "🗣️ With interruptions", cutOff: "No interruptions", remixOn: "🎲 Remix: random twists", remixOff: "Classic dinner", remixNote: "Two different twists every time.", warmHint: "Pick one phrase you'll try to use, and how you want the scene.", mode: "Mode", withCurves: "🌊 With curveballs", calmMode: "🍃 Calm, no curveballs", aimNow: "Your aim", aimDone: (a: string) => `🎯 You used your aim phrase: «${a}». Nice!`, aimNext: (a: string) => `🎯 Next time, try to fit in: «${a}».`, calmNext: "🌊 You did it in calm mode. When you're ready, switch the curveballs on.", tone: { polite: "🙂 Polite", firm: "💪 Firm", casual: "😎 Casual, with a mate" }, pin: "Save to my clutch phrases", pinned: "Saved", clutchLink: "⭐ My clutch phrases", repair: "Good save! Again, more slowly.", repairs: (n: number) => `🛟 You asked for a repeat ${n} ${n === 1 ? "time" : "times"}: that's a real conversation skill, not a mistake.`, meansOn: "Show meanings", meansOff: "Hide meanings", history: (n: number) => `See the conversation (${n})`, noRec: "This browser can't hear you. Open the page in Chrome or Safari.", routed: (n: number) => `🔁 ${n === 1 ? "This line comes" : `These ${n} lines come`} back in your review, with nothing to do.`, speed: "Speed", natural1: "🗣️ Natural speed", clear1: "🐢 Clearer and slower" },
};

type Line = { who: "them" | "me"; text: string; note?: string; means?: string; by?: "companion" };
type Res = { heard: string; score: number; best: string; first: boolean };

export default function RolePlay({ play: base }: { play: Play }) {
  // Calm or with curveballs (17 Dec): warm up without the twist, then switch it on. Remembered on this device.
  const [calm, setCalm] = useState(false);
  useEffect(() => {
    try {
      setCalm(localStorage.getItem("loopdeck.rp.calm") === "1");
    } catch {
      /* private mode */
    }
  }, []);
  const pickCalm = (v: boolean) => {
    setCalm(v);
    try {
      localStorage.setItem("loopdeck.rp.calm", v ? "1" : "0");
    } catch {
      /* private mode */
    }
  };
  // Interruptions (any scene) and the remixed dinner (17 Dec), both remembered on this device.
  const [cuts, setCuts] = useState(false);
  // Clear speed (18 Dec): every line of the scene a little slower, not just one replay. Remembered on this device.
  const [clear, setClear] = useState(false);
  const [remix, setRemix] = useState(false);
  const [seed, setSeed] = useState(() => Date.now());
  useEffect(() => {
    try {
      setCuts(localStorage.getItem("loopdeck.rp.cutin") === "1");
      setRemix(localStorage.getItem("loopdeck.rp.remix") === "1");
      setClear(localStorage.getItem("loopdeck.rp.clear") === "1");
    } catch {
      /* private mode */
    }
  }, []);
  const remember = (k: string, v: boolean) => {
    try {
      localStorage.setItem(k, v ? "1" : "0");
    } catch {
      /* private mode */
    }
  };
  const canRemix = base.id.startsWith("dinner-");
  const hasStaff = ["restaurant", "cafe", "pub"].includes(base.setting ?? "restaurant");
  const play = useMemo(() => {
    let turns = base.turns;
    if (canRemix && remix && !calm) turns = remixTurns(turns, TWISTS[base.lang], seed);
    if (calm) turns = turns.filter((x) => !x.curve);
    if (cuts) turns = withCutIn(turns, CUTIN[base.lang], hasStaff);
    return turns === base.turns ? base : { ...base, turns };
  }, [base, calm, remix, cuts, seed, canRemix, hasStaff]);
  // The warm-up aim (17 Dec): one phrase you mean to use; the debrief tells you if you did.
  const [aim, setAim] = useState<string | null>(null);
  const t = T[play.ui];
  const [k, setK] = useState(-1);
  const [lines, setLines] = useState<Line[]>([]);
  const [state, setState] = useState<"wait" | "listening" | "result">("wait");
  const [last, setLast] = useState<{ score: number; heard: string; reason: string | null } | null>(null);
  const [tries, setTries] = useState(0);
  const [results, setResults] = useState<Res[]>([]);
  const [saved, setSaved] = useState<Set<number>>(new Set());
  const [rec, setRec] = useState(true);
  // The scene: who you're dining with (remembered), and how the waiter and companion look right now.
  const [companion, setCompanion] = useState<"woman" | "man">("woman");
  const [waiterMood, setWaiterMood] = useState<Mood>("idle");
  const [compMood, setCompMood] = useState<Mood>("idle");
  const [you, setYou] = useState<string | null>(null);
  const [repairs, setRepairs] = useState(0);
  const [pins, setPins] = useState<Clutch[]>([]);
  useEffect(() => setPins(loadClutch()), []);
  const pin = (say: string, means: string) => setPins(toggleClutch({ lang: play.lang, say, means, from: play.title }));
  const [bubble, setBubble] = useState<{ text: string; who: "waiter" | "companion" } | null>(null);
  const say = (text: string, who: "waiter" | "companion" = "companion") => setBubble({ text, who });
  // Meanings under the example answers: on unless you turn them off (remembered on this phone).
  const [ideaMeans, setIdeaMeans] = useState(true);
  useEffect(() => {
    try {
      if (localStorage.getItem("loopdeck.rp.means") === "0") setIdeaMeans(false);
    } catch {
      /* private mode */
    }
  }, []);
  const toggleMeans = () =>
    setIdeaMeans((v) => {
      try {
        localStorage.setItem("loopdeck.rp.means", v ? "0" : "1");
      } catch {
        /* private mode */
      }
      return !v;
    });
  const top = useRef<HTMLElement | null>(null);
  useEffect(() => {
    try {
      const c = localStorage.getItem("loopdeck.rp.companion");
      if (c === "man" || c === "woman") setCompanion(c);
    } catch {
      /* private mode */
    }
  }, []);
  const pickCompanion = (c: "woman" | "man") => {
    setCompanion(c);
    try {
      localStorage.setItem("loopdeck.rp.companion", c);
    } catch {
      /* private mode */
    }
  };
  const waiterVoice = play.lang === "en" ? ("local" as const) : ("a" as const);
  const ctl = useRef<AbortController | null>(null);
  // Branching (19 Dec): lines your earlier answers changed, keyed by the scene line they replace.
  const thenFor = useRef(new Map<string, string>());
  const [liveWords, setLiveWords] = useState("");
  useEffect(() => setRec(canRecognise()), []);

  const voice = (text: string, rate = 0.9, who: "waiter" | "companion" = "waiter") => {
    ctl.current?.abort();
    const c = new AbortController();
    ctl.current = c;
    return speak(text, { lang: play.lang, voice: who === "companion" ? "b" : waiterVoice, flavour: "spain", rate: clear && rate > 0.8 ? rate * 0.8 : rate, signal: c.signal }).catch(() => {});
  };
  const turn = k >= 0 && k < play.turns.length ? play.turns[k]! : null;
  // Once the scene starts, the page's intro cards fold away (17 Dec: "they eat the top 30% of the screen").
  const playing = k >= 0;
  useEffect(() => {
    if (!playing) return;
    document.body.classList.add("rp-playing");
    top.current?.scrollIntoView({ block: "start" });
    return () => document.body.classList.remove("rp-playing");
  }, [playing]);

  const warmed = useRef(false);
  const begin = async (i: number) => {
    if (i === 0) void primeMic();
    setK(i);
    setTries(0);
    setLast(null);
    setState("wait");
    setWaiterMood("idle");
    setCompMood("idle");
    setBubble(null);
    setYou(null);
    if (i >= play.turns.length) {
      setCompMood("happy");
      // The goodbye comes from whoever spoke last (the companion in most scene extensions).
      const byPal = play.turns[play.turns.length - 1]?.by === "companion";
      setLines((l) => [...l, { who: "them", text: play.bye, by: byPal ? "companion" : undefined }]);
      say(play.bye, byPal ? "companion" : "waiter");
      await voice(play.bye, 0.9, byPal ? "companion" : "waiter");
      return;
    }
    const tu = play.turns[i]!;
    const line = thenFor.current.get(tu.say) ?? tu.say;
    setLines((l) => [...l, { who: "them", text: line, note: tu.curve ? t.curve : tu.cutin ? t.cutin : undefined, means: line === tu.say ? tu.means : undefined, by: tu.by }]);
    say(line, tu.by === "companion" ? "companion" : "waiter");
    // A curveball: your companion's brows go up.
    if (tu.curve) setCompMood("surprised");
    await voice(line, 0.9, tu.by === "companion" ? "companion" : "waiter");
    // The companion's gentle aside (at the curveballs and over the food), then it's your turn. Nothing moves on alone.
    if (tu.aside) {
      say(tu.aside);
      await voice(tu.aside, 0.95, "companion");
    }
  };
  // Again / Slower: the speaker leans in and says it again, with the bubble back up.
  const again = async (rate: number) => {
    if (!turn) return;
    const who = turn.by === "companion" ? "companion" : "waiter";
    if (who === "companion") setCompMood("lean");
    else setWaiterMood("lean");
    const line = thenFor.current.get(turn.say) ?? turn.say;
    say(line, who);
    await voice(line, rate, who);
    if (who === "companion") setCompMood("idle");
    else setWaiterMood("idle");
  };
  const hear = async () => {
    if (!turn) return;
    // The app stops talking first: Safari cuts the listening off ("aborted") when its own voice is still going.
    ctl.current?.abort();
    try {
      window.speechSynthesis?.cancel();
    } catch {
      /* no speech engine */
    }
    setLiveWords("");
    setState("listening");
    // While you speak, they lean an ear in.
    setCompMood("listen");
    if (turn.by !== "companion") setWaiterMood("listen");
    chime();
    // A breath after the chime, so its sound isn't still playing when the mic opens.
    await new Promise((r) => setTimeout(r, 350));
    const t0 = Date.now();
    const opts = () => ({ ms: 8000, signal: new AbortController().signal, lang: recLang(play.lang), expect: turn.answers[0]!.split(/\s+/).length, onWords: (w: string) => setLiveWords(w) });
    let h = await listen(opts()).catch(() => null);
    // The very first answer of a visit, gone in a flash (the browser was still asking for the mic): the mic is ready
    // now, so it listens again by itself instead of saying "I didn't hear you".
    if ((!warmed.current && !h?.text.trim() && Date.now() - t0 < 4000) || (!h?.text.trim() && h?.error === "aborted")) {
      warmed.current = true;
      say(play.ui === "es" ? "🎙️ Micrófono listo: ¡dilo ahora!" : "🎙️ Mic ready: say it now!");
      chime();
      await new Promise((r) => setTimeout(r, 300));
      h = await listen(opts()).catch(() => null);
    }
    warmed.current = true;
    const heard = h?.text.trim() || "";
    if (heard && asksAgain(heard)) {
      // "Sorry?" / "más despacio": a repair, which is a skill (17 Dec). Praised, never scored down; they say it again slowly.
      setState("wait");
      setRepairs((n) => n + 1);
      setCompMood("happy");
      say(t.repair);
      await new Promise((r) => setTimeout(r, 900));
      await again(0.75);
      return;
    }
    const j = heard ? judge(turn, heard) : { score: 0, best: turn.answers[0]! };
    setLast({ score: j.score, heard, reason: h?.error ?? null });
    if (heard) setLines((l) => [...l, { who: "me", text: heard }]);
    setYou(heard || null);
    const tone = heard ? toneOf(turn, heard) : null;
    if (j.score >= OK && tone) {
      // A curveball handled your way: they answer that tone (17 Dec: choices that change the reaction).
      ding();
      const who = turn.by === "companion" ? "companion" : "waiter";
      setWaiterMood(tone.tone === "firm" ? "nod" : "happy");
      setCompMood(tone.tone === "firm" ? "surprised" : "happy");
      say(tone.reply, who);
      void voice(tone.reply, 0.9, who);
    } else if (j.score >= OK) {
      ding();
      setWaiterMood("nod");
      setCompMood("happy");
      // Branching (19 Dec): the reaction written for the answer you gave, said by whoever asked; maybe a new next line.
      const br = reactionFor(turn, j.best);
      if (br?.then && play.turns[k + 1]) thenFor.current.set(play.turns[k + 1]!.say, br.then);
      if (br?.r) {
        const who = turn.by === "companion" ? "companion" : "waiter";
        setLines((l) => [...l, { who: "them", text: br.r, by: turn.by }]);
        say(br.r, who);
        void voice(br.r, 0.9, who);
      } else say(play.lang === "es" ? "¡Muy bien!" : "Nice one!");
    } else {
      // Whoever asked tilts their head; your companion leans in to encourage you.
      if (turn.by === "companion") setCompMood("puzzled");
      else {
        setWaiterMood("puzzled");
        setCompMood("happy");
      }
      if (turn.by === "companion") setCompMood("happy");
      say(t.encourage);
    }
    // One result per turn, at the turn's index; "first" only counts the first try.
    setResults((r) => {
      const copy = [...r];
      const prev = copy[k];
      copy[k] = prev ? { ...prev, heard: heard || prev.heard, score: Math.max(prev.score, j.score) } : { heard, score: j.score, best: j.best, first: j.score >= OK };
      return copy;
    });
    setTries((n) => n + 1);
    setState("result");
  };

  const done = k >= play.turns.length;
  // The scene's results, kept on this phone for the summary deck (the learner's own words never leave it).
  useEffect(() => {
    if (!done || !results.length) return;
    const kept: RpKept = {
      at: new Date().toISOString(),
      firstOk: results.filter((r) => r?.first).length,
      of: play.turns.length,
      upgrades: results.map((r, i) => (r && !r.first ? { heard: r.heard, natural: play.turns[i]!.answers[0]! } : null)).filter((x): x is { heard: string; natural: string } => !!x).slice(0, 3),
    };
    try {
      localStorage.setItem(rpKey(play.id), JSON.stringify(kept));
    } catch {
      /* private mode */
    }
    // 26 Dec (late, Gemini): a turn that wasn't right first time comes back in the review queue by itself.
    addCards(missedTurns(play, results).map((tu) => ({ course: play.lang, prompt: cueFor(tu).goal || tu.answers[0]!, model: tu.answers[0]!, from: play.title, href: play.lang === "es" ? "/escenas?c=es" : "/escenas", src: "scene" as const })));
  }, [done, results, play]);
  // The full dinner fills the table as it goes; a hack's short scene happens over the food.
  const stage = play.hack ? 2 : k <= 3 ? 0 : k === 4 ? 2 : k <= 6 ? 3 : 4;
  const sceneEl = (
    <DinnerScene
      waiterVoice={waiterVoice}
      companionVoice="b"
      companion={companion}
      waiterMood={waiterMood}
      companionMood={compMood}
      bubble={bubble}
      stage={k >= play.turns.length ? 4 : play.hack ? Math.min(k + 1, (play.setting ?? "restaurant") === "restaurant" ? 2 : 3) : Math.max(0, stage)}
      place={play.lang === "en" ? "london" : "spain"}
      setting={play.setting ?? "restaurant"}
      third={["restaurant", "cafe", "pub"].includes(play.setting ?? "restaurant") || play.turns.some((x) => !x.by)}
      you={you}
    />
  );
  const picker = (
    <div className="rp-with" role="radiogroup" aria-label={t.with}>
      <span>{t.with}</span>
      {(["woman", "man"] as const).map((c) => (
        <button key={c} role="radio" aria-checked={companion === c} className={`rp-chip small ${companion === c ? "on" : ""}`} onClick={() => pickCompanion(c)}>
          {c === "woman" ? t.woman : t.man}
        </button>
      ))}
    </div>
  );
  if (k === -1)
    return (
      <section className="rp card" translate="no">
        {sceneEl}
        {picker}
        <div className="rp-kit">
          <strong>🧰 {t.kit}</strong>
          <small>{t.kitHint}</small>
          <ul>
            {play.toolkit.map((x) => (
              <li key={x.say}>
                <button className="rp-chip" onClick={() => void voice(x.say)} lang={play.lang}>
                  🔊 {x.say}
                </button>
                <span>{x.means}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rp-warm">
          <strong>⏱️ {t.warm}</strong>
          <small>{t.warmHint}</small>
          <div className="rp-warm-row" role="radiogroup" aria-label={t.warm}>
            {play.toolkit.map((x) => (
              <button key={x.say} role="radio" aria-checked={aim === x.say} className={`rp-chip small ${aim === x.say ? "on" : ""}`} onClick={() => setAim(aim === x.say ? null : x.say)} lang={play.lang}>
                🎯 {x.say}
              </button>
            ))}
          </div>
          <div className="rp-warm-row" role="radiogroup" aria-label={t.cutin}>
            <button role="radio" aria-checked={!cuts} className={`rp-chip small ${!cuts ? "on" : ""}`} onClick={() => (setCuts(false), remember("loopdeck.rp.cutin", false))}>
              {t.cutOff}
            </button>
            <button role="radio" aria-checked={cuts} className={`rp-chip small ${cuts ? "on" : ""}`} onClick={() => (setCuts(true), remember("loopdeck.rp.cutin", true))}>
              {t.cutOn}
            </button>
          </div>
          {canRemix && !calm && (
            <div className="rp-warm-row" role="radiogroup" aria-label={t.remixOn}>
              <button role="radio" aria-checked={!remix} className={`rp-chip small ${!remix ? "on" : ""}`} onClick={() => (setRemix(false), remember("loopdeck.rp.remix", false))}>
                {t.remixOff}
              </button>
              <button role="radio" aria-checked={remix} className={`rp-chip small ${remix ? "on" : ""}`} onClick={() => (setRemix(true), setSeed(Date.now()), remember("loopdeck.rp.remix", true))}>
                {t.remixOn}
              </button>
              {remix && <small>{t.remixNote}</small>}
            </div>
          )}
          <div className="rp-warm-row" role="radiogroup" aria-label={t.speed}>
            <button role="radio" aria-checked={!clear} className={`rp-chip small ${!clear ? "on" : ""}`} onClick={() => (setClear(false), remember("loopdeck.rp.clear", false))}>
              {t.natural1}
            </button>
            <button role="radio" aria-checked={clear} className={`rp-chip small ${clear ? "on" : ""}`} onClick={() => (setClear(true), remember("loopdeck.rp.clear", true))}>
              {t.clear1}
            </button>
          </div>
          {base.turns.some((x) => x.curve) && (
            <div className="rp-warm-row" role="radiogroup" aria-label={t.mode}>
              <button role="radio" aria-checked={!calm} className={`rp-chip small ${!calm ? "on" : ""}`} onClick={() => pickCalm(false)}>
                {t.withCurves}
              </button>
              <button role="radio" aria-checked={calm} className={`rp-chip small ${calm ? "on" : ""}`} onClick={() => pickCalm(true)}>
                {t.calmMode}
              </button>
            </div>
          )}
        </div>
        {!rec && <p className="flag">{t.noRec}</p>}
        <button className="earcheck-bar" onClick={() => void begin(0)}>
          <span>{t.start}</span>
        </button>
      </section>
    );

  const firstOk = results.filter((r) => r?.first).length;
  const upgrades = results.map((r, i) => ({ r, i })).filter(({ r }) => r && !r.first);
  const lastThem = [...lines].reverse().find((l) => l.who === "them");
  const cue = turn ? cueFor(turn) : null;
  return (
    <section className="rp card rp-live" translate="no" ref={top}>
      <div className="rp-strip" lang={play.ui}>
        <span className="rp-strip-where">
          {PLACE[play.setting ?? "restaurant"]} {play.where}
        </span>
        <span className="rp-dots" aria-label={t.turnOf(Math.min(k + 1, play.turns.length), play.turns.length)}>
          {play.turns.map((x, i) => (
            <i key={i} className={i < k ? "done" : i === k ? "now" : ""} title={x.curve ? t.curve : x.cutin ? t.cutin : undefined}>
              {x.curve ? "⚡" : x.cutin ? "🗣️" : ""}
            </i>
          ))}
        </span>
        <span className="rp-strip-turn">{done ? "🎉" : t.turnOf(k + 1, play.turns.length)}</span>
        {cue && <span className="rp-strip-goal">🎯 {cue.goal}</span>}
        {aim && <span className="rp-strip-aim">⭐ {t.aimNow}: {aim}</span>}
        <a className="rp-exit" href={play.hack ? (play.lang === "en" ? `/lesson/${play.hack}` : `/spanish/${play.hack}`) : play.lang === "en" ? "/escenas" : "/escenas?c=es"} title={play.ui === "es" ? "Salir de la escena" : "Leave the scene"}>
          ✕ {play.ui === "es" ? "Salir" : "Exit"}
        </a>
      </div>
      <div className="rp-stagecol">{sceneEl}</div>
      <div className="rp-side">
      {lastThem && (
        <div className="rp-now" lang={play.lang} aria-live="polite">
          <small>
            {lastThem.by === "companion" ? t.pal : t.them}
            {lastThem.note && <em> · ⚡ {lastThem.note}</em>}
          </small>
          <p>{lastThem.text}</p>
          {lastThem.means && (
            <p className="rp-ref" lang={play.ui}>
              {lastThem.means}
            </p>
          )}
        </div>
      )}
      {!done && turn && cue && (
        <div className="rp-cue" lang={play.ui}>
          <p className="rp-goal">
            <b>🎯 {t.goal}:</b> {cue.goal}
          </p>
          <div className="rp-ideas-head">
            <small>{t.ideas}</small>
            <button className="rp-meanstoggle" onClick={toggleMeans} aria-pressed={ideaMeans}>
              {ideaMeans ? t.meansOff : t.meansOn}
            </button>
          </div>
          {turn.tones?.length ? (
            <div className="rp-ideas rp-tones">
              <small className="rp-tones-head">{t.tones}</small>
              {turn.tones.map((x) => (
                <div key={x.say} className={`rp-idearow tone-${x.tone}`}>
                  <button className="rp-chip rp-idea" onClick={() => void voice(x.say, 0.85)}>
                    <small className="rp-tone-label">{t.tone[x.tone]}</small>
                    <span lang={play.lang}>🔊 {x.say}</span>
                    {ideaMeans && (
                      <small className="rp-idea-means" lang={play.ui}>
                        {x.means}
                      </small>
                    )}
                  </button>
                  <button className={`rp-pin ${isPinned(pins, play.lang, x.say) ? "on" : ""}`} onClick={() => pin(x.say, x.means)} aria-pressed={isPinned(pins, play.lang, x.say)} title={isPinned(pins, play.lang, x.say) ? t.pinned : t.pin} aria-label={t.pin}>
                    {isPinned(pins, play.lang, x.say) ? "★" : "☆"}
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="rp-ideas">
              {cue.examples.map((x) => (
                <div key={x} className="rp-idearow">
                  <button className="rp-chip rp-idea" onClick={() => void voice(x, 0.85)}>
                    <span lang={play.lang}>
                      🔊 {boldKeys(x, turn.keys ?? []).map((p, i) => (p.key ? <b key={i}>{p.text}</b> : <span key={i}>{p.text}</span>))}
                    </span>
                    {ideaMeans && MEANS[play.lang][x] && (
                      <small className="rp-idea-means" lang={play.ui}>
                        {MEANS[play.lang][x]}
                      </small>
                    )}
                  </button>
                  <button className={`rp-pin ${isPinned(pins, play.lang, x) ? "on" : ""}`} onClick={() => pin(x, MEANS[play.lang][x] ?? "")} aria-pressed={isPinned(pins, play.lang, x)} title={isPinned(pins, play.lang, x) ? t.pinned : t.pin} aria-label={t.pin}>
                    {isPinned(pins, play.lang, x) ? "★" : "☆"}
                  </button>
                </div>
              ))}
            </div>
          )}
          <small>{t.orOwn}</small>
        </div>
      )}
      {!done && turn && (
        <div className="rp-turn">
          <div className="rp-helps">
            <button className="btn ghost" onClick={() => void again(0.9)}>
              {t.again}
            </button>
            <button className="btn ghost" onClick={() => void again(0.7)}>
              {t.slow}
            </button>
          </div>
          {state === "result" && last && (
            <div className={`rp-verdict ${last.score >= OK ? "ok" : "miss"}`} role="status">
              {last.heard && (
                <p className="rp-heard" lang={play.lang}>
                  {t.heardLbl} «{last.heard}»
                </p>
              )}
              {last.heard && turn && (() => {
                const note = regionNote(last.heard, judge(turn, last.heard).best, play.ui);
                return note ? <p className="reg-note">{note}</p> : null;
              })()}
              {last.heard && (() => {
                // What it caught, word by word, against the closest natural answer (an estimate, not a mark).
                const target = judge(turn, last.heard).best;
                return (
                  <p className="rp-caught" lang={play.lang}>
                    {modelHits(target, last.heard).map((w, i) => (
                      <span key={i} className={w.hit ? "hit" : "miss"}>
                        {w.word}{" "}
                      </span>
                    ))}
                  </p>
                );
              })()}
              {play.lang === "es" && (() => {
                const target = last.heard ? judge(turn, last.heard).best : turn.answers[0]!;
                const words = beatsOf(target).filter((w) => w.parts.length > 1);
                if (!words.length) return null;
                return (
                  <p className="rp-beats" lang="es">
                    <small>{play.ui === "es" ? "La fuerza va en:" : "The strong beat:"}</small>{" "}
                    {words.map((w) => (
                      <span key={w.word} className="cls-beat-word">
                        {w.parts.map((x, k) => (
                          <i key={k} className={k === w.strong ? "strong" : ""}>
                            {k === w.strong ? x.toUpperCase() : x}
                          </i>
                        ))}
                      </span>
                    ))}
                  </p>
                );
              })()}
              {last.score >= OK ? (
                <strong>{t.ok}</strong>
              ) : (
                <>
                  <strong>{last.heard ? t.miss : `${t.none}${last.reason ? ` ${micReason(last.reason, play.ui)}` : ""}`}</strong>
                  <p lang={play.ui}>💬 {turn.whisper}</p>
                </>
              )}
            </div>
          )}
          {state === "listening" && <MicWave label={play.ui === "es" ? "Te escucho… habla ahora" : "Listening… speak now"} words={liveWords} />}
          <div className="rp-actions">
            {state !== "result" && (
              <button className="btn big-step" onClick={() => void hear()} disabled={state === "listening" || !rec}>
                {state === "listening" ? t.listening : t.speak}
              </button>
            )}
            {state === "result" && last && last.score < OK && (
              <button className="btn big-step" onClick={() => setState("wait")}>
                {t.tryAgain}
              </button>
            )}
            {state === "result" && last && last.score >= OK && (
              // Say that line again, smoother (17 Dec): re-record just this turn; the best try counts.
              <button className="btn ghost" onClick={() => (setState("wait"), setYou(null))}>
                {play.ui === "es" ? "↺ Dila otra vez, más fluida" : "↺ Say it again, smoother"}
              </button>
            )}
            {state === "result" && (
              <button className={last && last.score >= OK ? "btn big-step" : "btn ghost"} onClick={() => void begin(k + 1)}>
                {last && last.score >= OK ? t.go : t.goAnyway}
              </button>
            )}
            {!rec && (
              <button className="btn ghost" onClick={() => void begin(k + 1)}>
                {t.go}
              </button>
            )}
          </div>
        </div>
      )}
      {done && (
        <div className="rp-end">
          <h3>🎉 {t.end}</h3>
          <div className="rp-take">
            <strong>✅ {t.well}</strong>
            <p>{t.turnsOk(firstOk, play.turns.length)}</p>
            {repairs > 0 && <p>{t.repairs(repairs)}</p>}
            {aim && <p>{aimUsed(aim, results.map((r) => r?.heard ?? "")) ? t.aimDone(aim) : t.aimNext(aim)}</p>}
            {calm && base.turns.some((x) => x.curve) && <p>{t.calmNext}</p>}
            {upgrades.length > 0 && (
              <p>
                <a href={play.lang === "es" ? "/review?c=es" : "/review"}>{t.routed(Math.min(upgrades.length, missedTurns(play, results).length))}</a>
              </p>
            )}
          </div>
          <div className="rp-take">
            <strong>✨ {t.upgrade}</strong>
            {upgrades.length === 0 ? (
              <p>{t.allGood}</p>
            ) : (
              <ul>
                {upgrades.slice(0, 3).map(({ r, i }) => (
                  <li key={i} lang={play.lang}>
                    {r.heard && (
                      <span>
                        {t.yours} «{r.heard}»
                      </span>
                    )}
                    <span>
                      {t.natural} <b>{play.turns[i]!.answers[0]}</b>{" "}
                      <button className="rp-chip small" onClick={() => void voice(play.turns[i]!.answers[0]!)}>
                        🔊
                      </button>
                    </span>
                    {play.lang === "en" && (
                      <button
                        className="btn ghost"
                        disabled={saved.has(i)}
                        onClick={() => {
                          const tu = play.turns[i]!;
                          review(`roleplay-${play.id}`, { id: `${play.id}.t${i}`, kind: "prompt", es: tu.means, answers: tu.answers.map((text) => ({ text })), tags: [], think: 4 }, 40);
                          setSaved((s) => new Set(s).add(i));
                        }}
                      >
                        {saved.has(i) ? t.saved : t.save}
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
          {pins.some((x) => x.lang === play.lang) && (
            <p>
              <a className="btn ghost" href={play.lang === "es" ? "/frases?c=es" : "/frases"}>
                {t.clutchLink}
              </a>
            </p>
          )}
          <p className="resumen-links">
            <a className="btn" href={`/resumen/${play.id}`}>
              📄 {play.ui === "es" ? "Mi resumen" : "My summary"}
            </a>
            <a className="btn ghost" href={`/resumen/${play.id}?para=profes`}>
              👩‍🏫 {play.ui === "es" ? "Versión para profes" : "Teacher's version"}
            </a>
          </p>
          <button
            className="earcheck-bar"
            onClick={() => {
              setLines([]);
              thenFor.current.clear();
              if (canRemix && remix && !calm) {
                // A remixed dinner draws new twists each time: back to the warm-up with a fresh seed.
                setResults([]);
                setSeed(Date.now());
                setK(-1);
                return;
              }
              setResults([]);
              void begin(0);
            }}
          >
            <span>{t.replay}</span>
          </button>
        </div>
      )}
      {lines.length > 1 && (
        <details className="rp-history">
          <summary>{t.history(lines.length)}</summary>
          <div className="rp-chat" lang={play.lang}>
            {lines.map((l, i) => (
              <div key={i} className={`rp-msg ${l.who}`}>
                <small>{l.who === "them" ? (l.by === "companion" ? t.pal : t.them) : t.you}</small>
                <p>{l.text}</p>
              </div>
            ))}
          </div>
        </details>
      )}
      </div>
    </section>
  );
}
