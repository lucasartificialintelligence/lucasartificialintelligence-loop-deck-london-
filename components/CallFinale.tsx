"use client";
import { recLang } from "@/lib/say-check";
import "@/styles/feat-call.css";
/**
 * The 1-minute call (18 Dec): three lines from a hack's scene, as a call with a drawn character. The character's
 * face fills the frame; your corner card shows a starter pill and a level meter while you speak. A clean answer gets
 * a chime, a ✓ and the next line; a miss gets the answer said slowly and one more go. No camera, nothing recorded.
 */
import { useEffect, useRef, useState } from "react";
import type { RolePlay, RoleTurn } from "@/content/roleplays-types";
import CallCharacter from "./CallCharacter";
import { callerFor } from "@/lib/callers";
import { ACK, echoLine, echoTopic, ownWords, REPAIR } from "@/lib/call-react";
import { reactionFor } from "@/lib/branch";
import { isEcho } from "@/lib/echo";
import { chime, ding, hangUpClick, ring, speak, wait } from "@/lib/audio";
import { audioSession, canRecognise, listen, primeMic, releaseMic } from "@/lib/listen";
import { OK, asksAgain, judge, oneWord } from "@/lib/roleplay";
import { CALL_LENS, FATAL_MIC, callSummary, loadCall, saveCall, starter, type CallLen } from "@/lib/call";
import { noteTrouble } from "@/lib/trouble";
import { isPinned, loadClutch, toggleClutch, type Clutch } from "@/lib/clutch";
import MicTest from "./MicTest";
import AskWarmup from "./AskWarmup";

type Res = "memory" | "helped" | "missed";
const REPEATS = 2;

const T = {
  en: { title: "📞 On a call", honest: "A practice call with a drawn character. No camera, and Loop Deck keeps no recordings of your voice.", start: "📞 Start the call", end: "End call", you: "You", finish: "Finish it out loud:", listening: "Listening…", yourTurn: "Your turn", ok: "✓ Nice", help: "Here's one way. Your go again:", noRec: "This browser can't hear you. Say it out loud, then tap.", said: "I said it", notYet: "Not yet", show: "Show me", scene: "🎬 Play the full scene", back: "Back to the hack", again: "↺ Call again", answer: "Answer", hint: "💡 Hint", pin: "Save to my clutch phrases", calling: "Calling…", repeat: "🔁 Repeat", skip: "⏭️ Skip", hearIt: "🔊 Hear it", sayOnce: "🎙️ Say it once more", street: "⚡ Again at street speed", len: "How long", lines: "lines", lens: { 1: "📞 1 min", 3: "💬 Keep talking · 3 min", 5: "🚇 Commute call · 5 min" } as Record<CallLen, string>, cold: "From memory this time: no starter. Tap Hint if you need it.", still: "Still there? Tap to hear it again", switched: "The mic stopped working, so: say it out loud, then tap.", last: (m: number, n: number) => `Your best call: ${m} of ${n} from memory.`, asked: (n: number) => `You asked for a repeat ${n === 1 ? "once" : `${n} times`}: that's a real-life skill, well done.`, heard: "Heard:", ownWay: "In your own words:", sceneWay: "The scene's way:", iHeard: "It heard:", heardNothing: "It heard nothing.", echo: "That was my own voice coming back. Earphones help. Say it again:", ended: (n: number, of: number) => `Call ended after ${n} of ${of} lines.`, nothingYet: "Say it now, I'm listening…", done: "✓ Done", type: "⌨️ Type it", send: "Send", cancel: "Cancel", typeHere: "Type your answer", typedNote: "Typed answers count as \"with help\", not from memory.", repeatLeft: (n: number) => `🔁 Repeat (${n} left)`, fuller: "Good start. Now say it as a full sentence." },
  es: { title: "📞 En llamada", honest: "Una llamada de práctica con un personaje dibujado. Sin cámara, y Loop Deck no guarda grabaciones de tu voz.", start: "📞 Empezar la llamada", end: "Colgar", you: "Tú", finish: "Termínala en voz alta:", listening: "Te escucho…", yourTurn: "Te toca", ok: "✓ ¡Bien!", help: "Una forma de decirlo. Otra vez tú:", noRec: "Este navegador no puede oírte. Dilo en voz alta y toca.", said: "Lo he dicho", notYet: "Todavía no", show: "Enséñamela", scene: "🎬 Hacer la escena entera", back: "Volver al truco", again: "↺ Llamar otra vez", answer: "Respuesta", hint: "💡 Pista", pin: "Guardar en mis frases clave", calling: "Llamando…", repeat: "🔁 Repetir", skip: "⏭️ Saltar", hearIt: "🔊 Escúchala", sayOnce: "🎙️ Dila otra vez", street: "⚡ Otra vez, a velocidad de calle", len: "Duración", lines: "frases", lens: { 1: "📞 1 min", 3: "💬 Sigue hablando · 3 min", 5: "🚇 Llamada de trayecto · 5 min" } as Record<CallLen, string>, cold: "Esta vez de memoria: sin principio. Toca Pista si la necesitas.", still: "¿Sigues ahí? Toca para oírla otra vez", switched: "El micrófono ha dejado de funcionar: dilo en voz alta y toca.", last: (m: number, n: number) => `Tu mejor llamada: ${m} de ${n} de memoria.`, asked: (n: number) => `Pediste que te lo repitieran ${n === 1 ? "una vez" : `${n} veces`}: eso también es saber defenderse.`, heard: "Te oigo:", ownWay: "Con tus palabras:", sceneWay: "La de la escena:", iHeard: "Oyó:", heardNothing: "No oyó nada.", echo: "Eso era mi propia voz rebotando. Con auriculares va mejor. Dilo otra vez:", ended: (n: number, of: number) => `Llamada terminada tras ${n} de ${of} frases.`, nothingYet: "Dilo ahora, te escucho…", done: "✓ Ya está", type: "⌨️ Escribirla", send: "Enviar", cancel: "Cancelar", typeHere: "Escribe tu respuesta", typedNote: "Las respuestas escritas cuentan como «con ayuda», no de memoria.", repeatLeft: (n: number) => `🔁 Repetir (quedan ${n})`, fuller: "Buen comienzo. Ahora dilo con una frase completa." },
};

export default function CallFinale({ play, backHref, plans, means = {}, embedded }: { play: RolePlay; backHref: string; plans: Record<CallLen, RoleTurn[]>; means?: Record<string, string>; /** Inside the street (19 Dec): no length picker, and a way back instead of the scene links. */ embedded?: { back: string; onBack: () => void; /** what the frame says instead of "On a call" */ frame?: string; /** speaking speed (passport control: an officer in a hurry) */ rate?: number } }) {
  // One tap to keep a line for real life (18 Dec): it joins your clutch phrases, practised on /frases.
  const [pins, setPins] = useState<Clutch[]>([]);
  useEffect(() => setPins(loadClutch()), []);
  const pin = (say: string) => setPins(toggleClutch({ lang: play.lang, say, means: means[say] ?? "", from: play.title }));
  const hackId = play.hack ?? play.id;
  const caller = callerFor(play.id, play.lang);
  const ui = play.ui;
  const t = T[ui];
  const lang = recLang(play.lang);
  // How long a call (18 Dec): ?len=3 or ?len=5 for the longer ones; the 1-minute call is the default.
  const [len, setLen] = useState<CallLen>(1);
  useEffect(() => {
    const n = Number(new URLSearchParams(location.search).get("len"));
    if ((n === 3 || n === 5) && !embedded) setLen(n);
  }, []);
  const turns = plans[len];
  const [phase, setPhase] = useState<"ready" | "on" | "done">("ready");
  const [k, setK] = useState(0);
  const [line, setLine] = useState("");
  const [pill, setPill] = useState("");
  const [full, setFull] = useState("");
  const [state, setState] = useState<"" | "calling" | "speaking" | "listening" | "ok" | "help">("");
  const [level, setLevel] = useState(0);
  const [results, setResults] = useState<Res[]>([]);
  const [rec, setRec] = useState(true);
  const [self, setSelf] = useState<((ok: boolean) => void) | null>(null);
  const ctl = useRef<AbortController | null>(null);
  // A return visit (18 Dec): the starter pill stays hidden until you ask for a hint.
  const [best, setBest] = useState<ReturnType<typeof loadCall>>(null);
  const [showPill, setShowPill] = useState(true);
  const [still, setStill] = useState<(() => void) | null>(null);
  const [secs, setSecs] = useState(0);
  const [curve, setCurve] = useState(false);
  const [fast, setFast] = useState(false);
  const [fixed, setFixed] = useState<number[]>([]);
  const [note, setNote] = useState("");
  const recRef = useRef(true);
  // What the phone heard, as you say it (18 Dec); and the way out of a bad mic run: Done, or type it.
  const [heardNow, setHeardNow] = useState("");
  // What the phone heard on each line (18 Dec, the owner's Mac: "it ignores me"), shown on the end screen.
  const [heardBy, setHeardBy] = useState<string[]>([]);
  const [ownBy, setOwnBy] = useState<string[]>([]);
  // Asking for a repeat is a skill, not a slip (19 Dec): counted, and praised on the end screen.
  const [asked, setAsked] = useState(0);
  // Two repeats per line (19 Dec): the button and asking aloud share them, so you learn to ask, not to freeze.
  const [reps, setReps] = useState(REPEATS);
  const repsRef = useRef(REPEATS);
  const takeRepeat = () => {
    if (repsRef.current <= 0) return false;
    repsRef.current--;
    setReps(repsRef.current);
    return true;
  };
  const [typing, setTyping] = useState(false);
  const [typed, setTyped] = useState("");
  const doneRef = useRef<AbortController | null>(null);
  const typingRef = useRef(false);
  const typedRes = useRef<((s: string | null) => void) | null>(null);
  const typedUsed = useRef(false);
  useEffect(() => {
    const r = canRecognise();
    setRec(r);
    recRef.current = r;
    const b = loadCall(hackId);
    setBest(b);
    setShowPill(!b);
  }, [hackId]);
  useEffect(() => () => ctl.current?.abort(), []);
  // A simple meter while the mic is open: it pulses, it doesn't measure (nothing is kept).
  useEffect(() => {
    if (state !== "listening") return setLevel(0);
    const id = setInterval(() => setLevel(0.25 + Math.random() * 0.75), 140);
    return () => clearInterval(id);
  }, [state]);

  const say = (text: string, signal: AbortSignal, rate = 0.9) => speak(text, { lang: play.lang, voice: "b", flavour: "spain", rate, signal }).catch(() => {});

  const hear = async (signal: AbortSignal, expect?: number) => {
    setState("listening");
    setHeardNow("");
    typedUsed.current = false;
    audioSession("play-and-record");
    chime();
    const done = new AbortController();
    doneRef.current = done;
    const typedP = new Promise<string | null>((res) => {
      typedRes.current = res;
      signal.addEventListener("abort", () => res(null), { once: true });
    });
    // Raced against Repeat / Skip / End and a hard time limit (18 Dec: a mic that never opens must not freeze the call).
    const h = await Promise.race([
      listen({ ms: 9000, signal, lang, expect, done: done.signal, onWords: setHeardNow }).catch(() => null),
      new Promise<null>((res) => {
        const t = setTimeout(() => res(null), 12000);
        signal.addEventListener("abort", () => (clearTimeout(t), res(null)), { once: true });
      }),
    ]);
    audioSession("playback");
    doneRef.current = null;
    // Typing instead: the mic has stopped; the turn waits for what you type (or Cancel).
    if (typingRef.current) {
      const tx = await typedP;
      typingRef.current = false;
      setTyping(false);
      setTyped("");
      if (tx && tx.trim()) {
        typedUsed.current = true;
        setHeardNow(tx.trim());
        return { texts: [tx.trim()], error: null };
      }
    }
    typedRes.current = null;
    return { texts: h ? [h.text, ...(h.alts ?? [])].filter(Boolean) : [], error: h?.error ?? null };
  };
  const finishTurn = () => doneRef.current?.abort();
  const startTyping = () => {
    typingRef.current = true;
    setTyping(true);
    doneRef.current?.abort();
  };
  const sendTyped = (v: string | null) => {
    // Close the box at once and show what you sent, while the mic finishes closing.
    setTyping(false);
    if (v && v.trim()) setHeardNow(v.trim());
    typedRes.current?.(v);
    typedRes.current = null;
  };

  // Turn controls (18 Dec): Repeat and Skip stop the current line only; End call stops everything.
  const turnCtl = useRef<AbortController | null>(null);
  const action = useRef<"repeat" | "skip" | null>(null);
  const control = (a: "repeat" | "skip") => {
    if (a === "repeat" && !takeRepeat()) return;
    action.current = a;
    turnCtl.current?.abort();
    if (typeof speechSynthesis !== "undefined") speechSynthesis.cancel();
  };
  const tapSelf = (signal: AbortSignal) =>
    new Promise<boolean>((res, rej) => {
      setSelf(() => (v: boolean) => (setSelf(null), res(v)));
      signal.addEventListener("abort", () => (setSelf(null), rej(new DOMException("stopped", "AbortError"))), { once: true });
    });
  const tapStill = (signal: AbortSignal) =>
    new Promise<void>((res, rej) => {
      setStill(() => () => (setStill(null), res()));
      signal.addEventListener("abort", () => (setStill(null), rej(new DOMException("stopped", "AbortError"))), { once: true });
    });

  const run = async (street = false) => {
    ctl.current?.abort();
    const c = new AbortController();
    ctl.current = c;
    const s = c.signal;
    void primeMic();
    setFast(street);
    setPhase("on");
    // Phones: bring the whole call (picture, your tile, the call bar) into view once the page header folds away.
    requestAnimationFrame(() => document.querySelector(".call")?.scrollIntoView({ block: "start", behavior: "smooth" }));
    setResults([]);
    setHeardBy([]);
    setOwnBy([]);
    setAsked(0);
    setFixed([]);
    setNote("");
    setSecs(0);
    const out: Res[] = [];
    const echoed = new Set<string>();
    // Keyed by the scene line it replaces: the plan reaches the page as a copy, so objects don't match.
    const thenFor = new Map<string, string>();
    // Class work level (19 Dec): stretch hides the starter from the first try; support always shows it.
    const level = new URLSearchParams(location.search).get("level");
    const cold = level === "stretch" ? true : level === "support" ? false : len === 1 && !!loadCall(hackId);
    const rate = street ? 1.1 : (embedded?.rate ?? 0.9);
    let clock: ReturnType<typeof setInterval> | null = null;
    try {
      // Calling…: the ring, then the line connects and the clock starts.
      setState("calling");
      setLine("");
      ring();
      await wait(1300, s);
      const t0 = Date.now();
      clock = setInterval(() => setSecs(Math.floor((Date.now() - t0) / 1000)), 500);
      let lineAt = -1;
      for (let i = 0; i < turns.length; i++) {
        const tu = turns[i]!;
        // A new line gets two fresh repeats; the Repeat button replays the same line and keeps the count.
        if (i !== lineAt) {
          lineAt = i;
          repsRef.current = REPEATS;
          setReps(REPEATS);
        }
        // Branching (19 Dec): an earlier answer may have changed this line.
        const tuSay = thenFor.get(tu.say) ?? tu.say;
        const tc = new AbortController();
        const stopTurn = () => tc.abort();
        s.addEventListener("abort", stopTurn, { once: true });
        turnCtl.current = tc;
        action.current = null;
        const ts = tc.signal;
        let res: Res = "missed";
        try {
          setK(i);
          setCurve(!!tu.curve);
          setFull("");
          setHeardNow("");
          // The starter fades: every line on a first 1-minute call; on longer calls only the first; none on a return visit.
          setShowPill(!cold && (len === 1 || i === 0));
          setPill(starter(tu.answers[0]!));
          setLine(tuSay);
          setState("speaking");
          await say(tuSay, ts, rate);
          if (!recRef.current) {
            setState("");
            const ok = await tapSelf(ts);
            res = ok ? "memory" : "helped";
            if (!ok) (setFull(tu.answers[0]!), setState("help"), await say(tu.answers[0]!, ts, 0.75));
          } else {
            for (let go = 0, nudged = false, quiet = 0, echoes = 0; go < 2; go++) {
              // Echo guard: a beat after the voice ends, so the speaker's tail isn't taken as your answer.
              await wait(450, ts);
              const { texts: raw, error } = await hear(ts, tu.answers[0]!.split(/\s+/).length);
              if (ts.aborted) throw new DOMException("stopped", "AbortError");
              // The caller's own voice coming back through a laptop's speakers is never your answer (lib/echo, as in
              // the lessons): the mic simply listens again, at most twice, with no penalty.
              const spoken = `${REPAIR[play.lang]} ${tuSay}`;
              const heard = typedUsed.current ? raw : raw.filter((h) => !isEcho(h, spoken, tu.answers[0]!, play.lang));
              if (raw.length && !heard.length && echoes++ < 2) {
                go--;
                setHeardNow("");
                setNote(t.echo);
                continue;
              }
              setNote("");
              if (heard[0]) setHeardBy((b) => Object.assign([...b], { [i]: heard[0]! }));
              // The mic died (blocked, no network…): the rest of the call is "say it, then tap".
              if (error && FATAL_MIC.includes(error)) {
                recRef.current = false;
                setRec(false);
                setNote(t.switched);
                setState("");
                const ok = await tapSelf(ts);
                res = ok ? (go === 0 ? "memory" : "helped") : "missed";
                if (!ok) (setFull(tu.answers[0]!), setState("help"), await say(tu.answers[0]!, ts, 0.75));
                break;
              }
              // Silence (interrupted on the bus?): no penalty. The starter pulses; one tap hears it again.
              if (!heard.length && quiet++ < 2) {
                go--;
                setShowPill(true);
                // The first time, the caller speaks up like a real call ("Hello? You cut out…") and listens again.
                // The second time, the call holds until you tap: you may have been interrupted.
                if (quiet === 1) {
                  setState("help");
                  await say(REPAIR[play.lang], ts, 0.9);
                } else {
                  setState("");
                  await tapStill(ts);
                }
                setState("speaking");
                await say(tuSay, ts, 0.85);
                continue;
              }
              // One word where a sentence is wanted (19 Dec): a nudge and the same go again, never a mark against you.
              if (!nudged && oneWord(heard[0]!, tu.answers[0]!)) {
                nudged = true;
                go--;
                setNote(t.fuller);
                continue;
              }
              const top = heard.map((h) => judge(tu, h)).reduce((a, b) => (b.score > a.score ? b : a), { score: 0, best: tu.answers[0]! });
              const best = top.score;
              if (best >= OK) {
                res = go === 0 && !typedUsed.current ? "memory" : "helped";
                setState("ok");
                ding();
                await wait(700, ts);
                // Branching (19 Dec): the reaction written for the answer you gave, and maybe a different next line.
                const br = reactionFor(tu, top.best);
                // A written blank ("") means the next line already reacts: no general reaction either.
                if (br || tu.reacts) {
                  if (br?.then) {
                    const at = play.turns.findIndex((x) => x.say === tu.say);
                    const nx = at >= 0 ? play.turns[at + 1] : undefined;
                    if (nx) thenFor.set(nx.say, br.then);
                  }
                  if (br?.r) {
                    setLine(br.r);
                    setState("speaking");
                    await say(br.r, ts, rate);
                  }
                  break;
                }
                // Otherwise a few words about what you actually said (the Tube, work, your sister…) before the next line.
                const topic = echoTopic(play.lang, heard[0]!, tuSay);
                if (topic && echoed.size < 3 && !echoed.has(topic)) {
                  echoed.add(topic);
                  setLine(echoLine(play.lang, topic, i));
                  setState("speaking");
                  await say(echoLine(play.lang, topic, i), ts, rate);
                }
                break;
              }
              // "Sorry?" / "más despacio": the line again, slower, and it doesn't use up your go.
              if (heard[0] && asksAgain(heard[0]) && takeRepeat()) {
                setAsked((n) => n + 1);
                go--;
                setState("speaking");
                await say(tuSay, ts, 0.7);
                continue;
              }
              // Your own words: the caller acknowledges them first, never straight to the model line.
              // Asking again with both repeats used isn't an answer: no "uh-huh", straight to one way of saying it.
              const own = !!heard[0] && ownWords(heard[0]) && !asksAgain(heard[0]);
              if (own) {
                const ack = ACK[play.lang][(i + go) % ACK[play.lang].length]!;
                const topic = echoTopic(play.lang, heard[0]!, tuSay);
                const react = topic && !echoed.has(topic) ? (echoed.add(topic), echoLine(play.lang, topic, i)) : ack;
                setLine(react);
                setState("speaking");
                await say(react, ts, rate);
              }
              if (go === 0) {
                setFull(tu.answers[0]!);
                setState("help");
                await say(tu.answers[0]!, ts, 0.75);
              } else if (own) {
                // Second go, your own words again: the call goes on. It counts as with help, and the end screen
                // shows your words next to the scene's way.
                setOwnBy((b) => Object.assign([...b], { [i]: heard[0]! }));
                res = "helped";
              }
            }
          }
        } catch (e) {
          if (s.aborted) throw e;
          setStill(null);
          setSelf(null);
          if (action.current === "repeat") {
            s.removeEventListener("abort", stopTurn);
            i--;
            continue;
          }
          // Skip: the line counts as one to come back to, nothing more.
          res = "missed";
        }
        s.removeEventListener("abort", stopTurn);
        out.push(res);
        setResults([...out]);
        // A line you needed help with joins your trouble spots; a clean one clears it.
        noteTrouble({ key: `call:${hackId}:${i}`, kind: "phrase", lang: play.lang === "en" ? "en" : "es", label: tu.answers[0]!, href: embedded ? `/calle${play.lang === "es" ? "?c=es" : ""}` : `/llamada/${hackId}` }, res === "memory" ? 100 : res === "helped" ? 40 : 0);
      }
      // In the street the character says goodbye (the price, "have a good trip"), like the end of a real exchange.
      if (embedded && play.bye && !s.aborted) {
        setLine(play.bye);
        setState("speaking");
        await say(play.bye, s, rate);
        setState("");
      }
      hangUpClick();
      const rec0 = { memory: out.filter((r) => r === "memory").length, of: out.length, at: new Date().toISOString() };
      if (len === 1 && !street) saveCall(hackId, rec0);
      setBest(loadCall(hackId));
      setPhase("done");
    } catch {
      /* hung up */
    } finally {
      if (clock) clearInterval(clock);
      releaseMic();
      setState("");
      setCurve(false);
    }
  };

  // The end screen (18 Dec): the lines you missed, to hear and say once more, so you leave on a clean one.
  const retry = async (i: number) => {
    const tu = turns[i]!;
    ctl.current?.abort();
    const c = new AbortController();
    ctl.current = c;
    try {
      await wait(300, c.signal);
      const { texts } = await hear(c.signal, tu.answers[0]!.split(/\s+/).length);
      const raw = texts;
      if (raw[0]) setHeardBy((b) => Object.assign([...b], { [i]: raw[0]! }));
      setState("");
      if (Math.max(0, ...texts.map((h) => judge(tu, h).score)) >= OK) {
        ding();
        setFixed((f) => [...f, i]);
        noteTrouble({ key: `call:${hackId}:${i}`, kind: "phrase", lang: play.lang === "en" ? "en" : "es", label: tu.answers[0]!, href: `/llamada/${hackId}` }, 100);
      } else await say(tu.answers[0]!, c.signal, 0.8);
    } catch {
      /* stopped */
    } finally {
      releaseMic();
      setState("");
    }
  };
  const hearIt = (i: number) => {
    ctl.current?.abort();
    const c = new AbortController();
    ctl.current = c;
    void say(turns[i]!.answers[0]!, c.signal, 0.85);
  };
  const hangUp = () => {
    ctl.current?.abort();
    setStill(null);
    setSelf(null);
    hangUpClick();
    if (typeof speechSynthesis !== "undefined") speechSynthesis.cancel();
    setPhase(results.length ? "done" : "ready");
  };

  return (
    <section className={`call call-${phase}`} translate="no" lang={ui}>
      <div className={`call-stage call-video is-${state || "idle"}`}>
        <div className="call-view">
        {/* The other person (18 Dec): a drawn caller in a room, not a placeholder face. No camera on either side. */}
        <CallCharacter caller={caller} state={state} heard={heardNow} />
        <span className="call-top">
          <span className="call-who">
            <b>{caller.name}</b>
            <small>{embedded?.frame ?? t.title}</small>
          </span>
          {phase === "on" && (
            <i className="call-live">
              {state === "calling" ? t.calling : `● ${String(Math.floor(secs / 60)).padStart(2, "0")}:${String(secs % 60).padStart(2, "0")} · ${k + 1}/${turns.length}`}
              {fast && " · ⚡"}
            </i>
          )}
        </span>
        {state === "ok" && <span className="call-badge" aria-label={t.ok}>✓</span>}
        {phase === "on" && state === "calling" && (
          <p className="call-ringing">
            <span aria-hidden="true">📞</span> {t.calling.replace("…", "")} {caller.name}…
          </p>
        )}
        <div className="call-caption">
          {phase === "on" && line && state !== "calling" && (
            <p className="call-line" lang={play.lang}>
              {line}
            </p>
          )}
          {phase === "ready" && <p className="call-honest">{t.honest}</p>}
          {phase !== "on" && best && <p className="call-honest">📞 {t.last(best.memory, best.of)}</p>}
        </div>
        </div>
      {phase === "on" && (
        <div className="call-you call-pip">
          <small>{t.you}</small>
          <span className="call-hint">{showPill ? t.finish : t.cold}</span>
          {showPill ? (
            <span className={`call-pill ${still ? "pulse" : ""}`} lang={play.lang}>
              {pill}
            </span>
          ) : (
            <button className="btn ghost small" onClick={() => setShowPill(true)}>
              {t.hint}
            </button>
          )}
          {still && (
            <button className="btn" onClick={still}>
              {t.still}
            </button>
          )}
          {/* What the phone heard, live (18 Dec): you can see it's not deaf, and what it caught. */}
          {(state === "listening" || heardNow) && !typing && (
            <span className={`call-heard ${heardNow ? "has" : ""}`} lang={play.lang} aria-live="polite">
              {heardNow ? (
                <>
                  <small>{t.heard}</small> {heardNow}
                </>
              ) : (
                t.nothingYet
              )}
            </span>
          )}
          {state === "listening" && !typing && (
            <span className="call-turnbtns">
              <button className="btn small" onClick={finishTurn} disabled={!heardNow}>
                {t.done}
              </button>
              <button className="btn ghost small" onClick={startTyping}>
                {t.type}
              </button>
            </span>
          )}
          {typing && (
            <form
              className="call-type"
              onSubmit={(e) => {
                e.preventDefault();
                sendTyped(typed);
              }}
            >
              <input autoFocus value={typed} onChange={(e) => setTyped(e.target.value)} placeholder={t.typeHere} lang={play.lang} aria-label={t.typeHere} />
              <button className="btn small" type="submit" disabled={!typed.trim()}>
                {t.send}
              </button>
              <button className="btn ghost small" type="button" onClick={() => sendTyped(null)}>
                {t.cancel}
              </button>
              <small>{t.typedNote}</small>
            </form>
          )}
          {note && <span className="call-full">{note}</span>}
          {full && (
            <span className="call-full" lang={play.lang}>
              {t.help} <b>{full}</b>{" "}
              <button className={`rp-pin ${isPinned(pins, play.lang, full) ? "on" : ""}`} onClick={() => pin(full)} aria-pressed={isPinned(pins, play.lang, full)} aria-label={t.pin} title={t.pin}>
                {isPinned(pins, play.lang, full) ? "★" : "☆"}
              </button>
            </span>
          )}
          <span className={`call-meter ${state === "listening" ? "on" : ""}`} aria-hidden="true">
            {[0.6, 1, 0.8, 1, 0.6].map((f, i) => (
              <i key={i} style={{ height: `${Math.round(6 + 22 * level * f)}px` }} />
            ))}
          </span>
          <span className="call-state">{state === "listening" ? t.listening : state === "ok" ? t.ok : ""}</span>
          {!rec && self && (
            <span className="row">
              <button className="btn" onClick={() => self(true)}>
                {t.said}
              </button>
              <button className="btn ghost" onClick={() => self(false)}>
                {t.notYet}
              </button>
            </span>
          )}
        </div>
      )}
      </div>

      {phase === "done" && (
        <div className="call-done">
          <strong>{callSummary(results, ui, turns.length)}</strong>
          {results.length < turns.length && <p className="note">{t.ended(results.length, turns.length)}</p>}
          {asked > 0 && <p className="call-asked">👂 {t.asked(asked)}</p>}
          <ul>
            {/* Only the lines the call reached (18 Dec: unplayed lines showed as misses). */}
            {turns.slice(0, results.length).map((tu, i) => (
              <li key={i}>
                {results[i] === "memory" || fixed.includes(i) ? "✅" : ownBy[i] ? "🗣️" : results[i] === "helped" ? "🟡" : "⭕"} {ownBy[i] && !fixed.includes(i) && <small>{t.sceneWay} </small>}
                <span lang={play.lang}>{tu.answers[0]}</span>
                <button className={`rp-pin ${isPinned(pins, play.lang, tu.answers[0]!) ? "on" : ""}`} onClick={() => pin(tu.answers[0]!)} aria-pressed={isPinned(pins, play.lang, tu.answers[0]!)} aria-label={t.pin} title={t.pin}>
                  {isPinned(pins, play.lang, tu.answers[0]!) ? "★" : "☆"}
                </button>
                {results[i] !== "memory" && !fixed.includes(i) && (
                  <span className="call-saw" lang={play.lang}>
                    {heardBy[i] ? (
                      <>
                        {ownBy[i] ? t.ownWay : t.iHeard} <i>«{heardBy[i]}»</i>
                      </>
                    ) : (
                      t.heardNothing
                    )}
                  </span>
                )}
                {results[i] !== "memory" && !fixed.includes(i) && (
                  <span className="call-redo">
                    <button className="btn ghost small" onClick={() => hearIt(i)}>
                      {t.hearIt}
                    </button>
                    <button className="btn small" onClick={() => void retry(i)} disabled={state === "listening"}>
                      {state === "listening" ? t.listening : t.sayOnce}
                    </button>
                  </span>
                )}
              </li>
            ))}
          </ul>
          {results.length === turns.length && results.every((r) => r === "memory") && !fast && (
            <button className="btn" onClick={() => void run(true)}>
              {t.street}
            </button>
          )}
        </div>
      )}

      {phase !== "on" && !embedded && (
        <div className="row call-lens" role="radiogroup" aria-label={t.len}>
          {CALL_LENS.map((n) => (
            <button key={n} role="radio" aria-checked={len === n} className={`rp-chip small ${len === n ? "on" : ""}`} onClick={() => (setLen(n), setPhase("ready"), setResults([]))}>
              {t.lens[n]} · {plans[n].length} {t.lines}
            </button>
          ))}
        </div>
      )}
      <div className="row call-actions">
        {phase === "on" ? (
          <span className="call-bar">
            <button className="btn ghost" onClick={() => control("repeat")} disabled={state === "calling" || reps <= 0}>
              {t.repeatLeft(reps)}
            </button>
            <button className="btn ghost" onClick={() => control("skip")} disabled={state === "calling"}>
              {t.skip}
            </button>
            <button className="btn danger" onClick={hangUp}>
              {t.end}
            </button>
          </span>
        ) : (
          <button className="btn big" onClick={() => void run(false)}>
            {phase === "done" ? t.again : t.start}
          </button>
        )}
        {phase === "done" && embedded && (
          <button className="btn ghost" onClick={embedded.onBack}>
            {embedded.back}
          </button>
        )}
        {phase === "done" && !embedded && (
          <>
            <a className="btn ghost" href={`/roleplay/${play.id}`}>
              {t.scene}
            </a>
            <a className="btn ghost" href={backHref}>
              {t.back}
            </a>
          </>
        )}
      </div>
      {!rec && phase === "ready" && <p className="note">{t.noRec}</p>}
      {phase === "ready" && <MicTest first ui={ui} learn={play.lang} />}
      {phase === "ready" && <AskWarmup ui={ui} learn={play.lang} />}
    </section>
  );
}
