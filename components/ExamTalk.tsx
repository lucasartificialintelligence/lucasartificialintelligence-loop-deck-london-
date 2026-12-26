"use client";
import { recLang } from "@/lib/say-check";
import "@/styles/feat-call.css";
/**
 * Speaking practice for the language part (19 Dec): B1 English (English course) or DELE A2-style Spanish (Spanish
 * course). A drawn examiner asks three open questions; you answer in your own words; plain checks on what the phone
 * heard (did you keep going, say why, say when, join your ideas) and one way to say it. Two repeats per question,
 * by the button or by asking. No camera, nothing recorded or sent. Practice, not a grade.
 */
import { useEffect, useRef, useState } from "react";
import CallCharacter, { type CallState } from "./CallCharacter";
import MicWave from "./MicWave";
import { callerFor } from "@/lib/callers";
import { speak, chime } from "@/lib/audio";
import { canRecognise, listen, micReason, primeMic, releaseMic } from "@/lib/listen";
import { checkTalk, modelHits, repeatAsk, type TalkCheck } from "@/lib/talk";
import { TALK } from "@/content/citizenship";

const T = {
  es: { h: (l: string) => `🗣️ Practica la parte oral (${l})`, intro: "El examinador te hace tres preguntas. Contesta con tus palabras, sin prisa. Si no entiendes, pide que lo repita: eso también es hablar bien.", start: "▶ Empezar", repeat: (n: number) => `🔁 Repetir (quedan ${n})`, done: "✓ He terminado", listening: "Te escucho… habla con calma.", heard: "Oyó:", nothing: "No me ha llegado nada. Si hablaste, mira las barras del micrófono la próxima vez: se mueven cuando te oye. Puedes pedir que repita o contestar ahora.", again: "🎙️ Contestar otra vez", next: "Siguiente pregunta →", end: "Ver el resumen", words: (n: number) => `Unas ${n} palabras (la estimación del teléfono).`, enough: "✓ Seguiste hablando", short: "Intenta decir un poco más: dos o tres frases.", why: "✓ Dijiste por qué", noWhy: "Añade por qué: «…because…»", when: "✓ Dijiste cuándo", noWhen: "Añade cuándo: «usually…», «last weekend…»", join: "✓ Uniste ideas", noJoin: "Une ideas: «…and…», «…but…»", one: "Una forma de decirlo", hear: "🔊 Escúchala", rescue: "Si no entiendes, di:", summary: "Resumen", sum: (a: number, n: number) => `Contestaste ${a} de ${n} preguntas.`, asked: (n: number) => `Pediste repetir ${n} ${n === 1 ? "vez" : "veces"}: bien hecho.`, honest: "Práctica, no una nota: el examen de verdad lo hace una persona. Loop Deck no guarda grabaciones de tu voz.", noRec: "Este navegador no puede oírte: contesta en voz alta y toca «He terminado».", pace: "Velocidad:", exam: "🐢 Examen", natural: "🗣️ Natural", topic: "Tema:", answerNow: "🎙️ Contestar ahora", type: "…o escribe tu respuesta", send: "Enviar", follow: "El examinador te pregunta algo más:", shadow: "🎙️ Dilo tú después", shadowL: "Te escucho: lee la respuesta en voz alta.", slow: "🐢 0,85×", hits: "En verde: las palabras que dijiste (la estimación del teléfono).", mic: "Escuchando" },
  en: { h: (l: string) => `🗣️ Practise the speaking part (${l})`, intro: "The examiner asks you three questions. Answer in your own words, no rush. If you don't catch it, ask them to repeat: that's good speaking too.", start: "▶ Start", repeat: (n: number) => `🔁 Repeat (${n} left)`, done: "✓ I've finished", listening: "Listening… take your time.", heard: "Heard:", nothing: "Nothing came through. If you did speak, watch the mic bars next time: they move when it hears you. You can ask for a repeat, or answer now.", again: "🎙️ Answer again", next: "Next question →", end: "See the summary", words: (n: number) => `About ${n} words (the phone's estimate).`, enough: "✓ You kept going", short: "Try to say a bit more: two or three sentences.", why: "✓ You said why", noWhy: "Add why: «…porque…»", when: "✓ You said when", noWhen: "Add when: «normalmente…», «el fin de semana pasado…»", join: "✓ You joined your ideas", noJoin: "Join ideas: «…y…», «…pero…»", one: "One way to say it", hear: "🔊 Hear it", rescue: "If you don't catch it, say:", summary: "Summary", sum: (a: number, n: number) => `You answered ${a} of ${n} questions.`, asked: (n: number) => `You asked for a repeat ${n === 1 ? "once" : `${n} times`}: well done.`, honest: "Practice, not a grade: the real test is with a person. Loop Deck keeps no recordings of your voice.", noRec: "This browser can't hear you: answer out loud, then tap «I've finished».", pace: "Speed:", exam: "🐢 Exam", natural: "🗣️ Natural", topic: "Topic:", answerNow: "🎙️ Answer now", type: "…or type your answer", send: "Send", follow: "The examiner asks you a little more:", shadow: "🎙️ Say it after me", shadowL: "Listening: read the answer out loud.", slow: "🐢 0.85×", hits: "In green: the words you said (the phone's estimate).", mic: "Listening" },
};

export default function ExamTalk({ c }: { c: "en" | "es" }) {
  const ui = c === "en" ? "es" : "en";
  const t = T[ui];
  const set = TALK[c];
  const caller = callerFor(`exam-${c}`, c);
  const lang = recLang(c);
  const [topic, setTopic] = useState(set.topics[0]!.id);
  const tp = set.topics.find((x) => x.id === topic)!;
  const [i, setI] = useState(-1);
  const [state, setState] = useState<CallState>("");
  const [heard, setHeard] = useState("");
  const [check, setCheck] = useState<TalkCheck | null>(null);
  const [reps, setReps] = useState(2);
  const [asked, setAsked] = useState(0);
  const [answered, setAnswered] = useState(0);
  const [showOne, setShowOne] = useState(false);
  const [fast, setFast] = useState(false);
  const [rec, setRec] = useState(true);
  const [err, setErr] = useState("");
  const [typed, setTyped] = useState("");
  const [cap, setCap] = useState("");
  const [said, setSaid] = useState("");
  const followed = useRef(false);
  const ctl = useRef<AbortController | null>(null);
  const done = useRef<AbortController | null>(null);
  const repsRef = useRef(2);
  useEffect(() => setRec(canRecognise()), []);
  useEffect(() => () => ctl.current?.abort(), []);

  const say = (text: string, s: AbortSignal, rate = fast ? 1.05 : 0.85) => speak(text, { lang: c, voice: "b", flavour: "spain", rate, signal: s }).catch(() => {});

  // A real examiner's follow-up (19 Dec, the owner's review: "actual follow-up feedback"): once per question, if the
  // answer didn't say why (or when), they ask for it and listen again.
  const FOLLOW = c === "es" ? { why: "¿Y por qué?", when: "¿Y eso cuándo suele ser?" } : { why: "Why's that?", when: "And when do you usually do that?" };

  /** Listen for an answer (or a request to repeat). `base`: the answer so far, when this is the follow-up. */
  const hearAnswer = async (n: number, ac: AbortController, base = "") => {
    setState("listening");
    setErr("");
    if (!canRecognise()) return;
    void primeMic();
    const d = new AbortController();
    done.current = d;
    let text = "";
    try {
      const h = await listen({ ms: 45000, signal: ac.signal, lang, expect: set.words, done: d.signal, onWords: (w) => (setHeard([base, w].filter(Boolean).join(" ")), repeatAsk(w) && d.abort()) });
      if (ac.signal.aborted) return;
      if (h.error && ["not-allowed", "service-not-allowed", "audio-capture", "network"].includes(h.error)) setErr(micReason(h.error, ui));
      text = (h.text || "").trim();
    } catch {
      // Mic refused or missing: say so, and the typed answer is right there (never stuck on "Listening…").
      if (ac.signal.aborted) return;
      setErr(micReason("not-allowed", ui));
    } finally {
      releaseMic();
    }
    // "Sorry, could you repeat that?" is asking, not answering: the question again, slower, while repeats last.
    if (text && repeatAsk(text) && repsRef.current > 0) {
      repsRef.current--;
      setReps(repsRef.current);
      setAsked((x) => x + 1);
      return void ask(n, true);
    }
    await gotAnswer(n, text, ac, base);
  };

  const gotAnswer = async (n: number, text: string, ac: AbortController, base = "") => {
    setState("");
    if (!text) {
      if (base) setHeard(base);
      return;
    }
    const full = [base, text].filter(Boolean).join(" ");
    const ck = checkTalk(full, c, set.words);
    setHeard(full);
    setCheck(ck);
    if (!base) {
      setAnswered((x) => x + 1);
      chime();
    }
    const q = !base && !followed.current ? (!ck.why ? FOLLOW.why : !ck.when ? FOLLOW.when : null) : null;
    if (q && canRecognise()) {
      followed.current = true;
      setCap(q);
      setState("speaking");
      await say(q, ac.signal);
      if (ac.signal.aborted) return;
      await hearAnswer(n, ac, full);
    }
  };

  const ask = async (n: number, again = false) => {
    ctl.current?.abort();
    const ac = new AbortController();
    ctl.current = ac;
    if (!again) {
      repsRef.current = 2;
      setReps(2);
    }
    followed.current = false;
    setI(n);
    setCap(tp.asks[n]!);
    setHeard("");
    setSaid("");
    setCheck(null);
    setShowOne(false);
    setErr("");
    setState("speaking");
    await say(tp.asks[n]!, ac.signal, again ? 0.75 : undefined);
    if (ac.signal.aborted) return;
    await hearAnswer(n, ac);
  };
  /** Answer now: listen again for this question, without the examiner repeating it. */
  const answerNow = () => {
    ctl.current?.abort();
    const ac = new AbortController();
    ctl.current = ac;
    setHeard("");
    void hearAnswer(i, ac);
  };
  const sendTyped = () => {
    const text = typed.trim();
    if (!text || i < 0) return;
    ctl.current?.abort();
    const ac = new AbortController();
    ctl.current = ac;
    followed.current = true; // typed answers get the written feedback, not a spoken follow-up
    setTyped("");
    void gotAnswer(i, text, ac);
  };
  /** Say the model answer after the examiner: which of its words the phone heard. */
  const shadow = async () => {
    ctl.current?.abort();
    const ac = new AbortController();
    ctl.current = ac;
    setState("listening");
    setCap(tp.one[i]!);
    void primeMic();
    try {
      const h = await listen({ ms: 20000, signal: ac.signal, lang, expect: tp.one[i]!.split(" ").length, onWords: (w) => setSaid(w) });
      if (!ac.signal.aborted) setSaid((h.text || "").trim());
    } catch {
      setErr(micReason("not-allowed", ui));
    } finally {
      releaseMic();
      setState("");
    }
  };
  const repeat = () => {
    if (repsRef.current <= 0) return;
    repsRef.current--;
    setReps(repsRef.current);
    void ask(i, true);
  };
  const finish = () => {
    if (!rec) {
      setState("");
      setAnswered((x) => x + 1);
    }
    done.current?.abort();
  };
  const hearOneAt = (rate: number) => {
    ctl.current?.abort();
    const ac = new AbortController();
    ctl.current = ac;
    void say(tp.one[i]!, ac.signal, rate);
  };
  const reset = (id: string) => {
    ctl.current?.abort();
    setTopic(id);
    setI(-1);
    setState("");
    setAnswered(0);
    setAsked(0);
  };

  const tick = (ok: boolean, yes: string, no: string) => <li className={ok ? "ok" : "tip"}>{ok ? yes : no}</li>;
  const last = i === tp.asks.length - 1;

  return (
    <section className="exam-talk card" lang={ui}>
      <h2>{t.h(set.level)}</h2>
      <p className="note">{t.intro}</p>
      {/* Wide on a computer (20 Dec, the owner: "it needs to fill the whole screen"): the examiner on the left, the
          topic, controls and feedback on the right. One column on a phone. */}
      <div className="exam-grid">
      <div className="exam-left">
      <div className="call-stage call-video exam-stage">
        <div className="call-view">
          <CallCharacter caller={caller} state={state} heard={heard} />
          <span className="call-top">
            <span className="call-who">
              <b>{caller.name}</b>
              <small>{set.who}</small>
            </span>
            {i >= 0 && (
              <i className="call-live">
                {i + 1}/{tp.asks.length}
              </i>
            )}
          </span>
          <div className="call-caption">{i >= 0 && <p className="call-line" lang={c}>{cap || tp.asks[i]}</p>}</div>
        </div>
      </div>
      </div>
      <div className="exam-right">
      <div className="row">
        <span>{t.topic}</span>
        {set.topics.map((x) => (
          <button key={x.id} className={`rp-chip small ${topic === x.id ? "on" : ""}`} onClick={() => reset(x.id)}>
            {x.title}
          </button>
        ))}
      </div>
      <div className="row" role="radiogroup" aria-label={t.pace}>
        <span>{t.pace}</span>
        <button role="radio" aria-checked={!fast} className={`rp-chip small ${!fast ? "on" : ""}`} onClick={() => setFast(false)}>
          {t.exam}
        </button>
        <button role="radio" aria-checked={fast} className={`rp-chip small ${fast ? "on" : ""}`} onClick={() => setFast(true)}>
          {t.natural}
        </button>
      </div>
      <p className="note" lang={c}>
        {t.rescue} {set.rescue.map((r) => `«${r}»`).join(" · ")}
      </p>
      {!rec && <p className="note">{t.noRec}</p>}

      {i < 0 ? (
        <button className="btn" onClick={() => void ask(0)}>
          {t.start}
        </button>
      ) : (
        <>
          {state === "listening" && (
            <MicWave label={t.mic} words={heard} />
          )}
          {state === "listening" && (
            <p className="call-heard has" lang={c} aria-live="polite">
              {heard ? (
                <>
                  <small>{t.heard}</small> {heard}
                </>
              ) : (
                t.listening
              )}
            </p>
          )}
          <div className="row">
            <button className="btn ghost" onClick={repeat} disabled={reps <= 0 || state === "speaking"}>
              {t.repeat(reps)}
            </button>
            {state === "listening" && (
              <button className="btn" onClick={finish}>
                {t.done}
              </button>
            )}
          </div>
          {state === "" && !check && rec && heard === "" && (
            <div className="talk-nothing">
              <p className="note">{err || t.nothing}</p>
              <button className="btn" onClick={answerNow}>
                {t.answerNow}
              </button>
            </div>
          )}
          {state !== "speaking" && !check && (
            <form
              className="dg-type"
              onSubmit={(e) => {
                e.preventDefault();
                sendTyped();
              }}
            >
              <input value={typed} onChange={(e) => setTyped(e.target.value)} placeholder={t.type} lang={c} aria-label={t.type} />
              <button className="btn ghost" disabled={!typed.trim()}>
                {t.send}
              </button>
            </form>
          )}
          {check && (
            <div className="talk-check" role="status">
              <p lang={c}>
                <small>{t.heard}</small> «{heard}»
              </p>
              <p className="note">{t.words(check.words)}</p>
              <ul>
                {tick(check.enough, t.enough, t.short)}
                {tick(check.why, t.why, t.noWhy)}
                {tick(check.when, t.when, t.noWhen)}
                {tick(check.join, t.join, t.noJoin)}
              </ul>
            </div>
          )}
          {state === "" && (
            <>
              {showOne ? (
                <div className="talk-one">
                  <p lang={c}>
                    <small>{t.one}:</small>{" "}
                    {modelHits(tp.one[i]!, [heard, said].join(" ")).map((w, k) => (
                      <span key={k} className={w.hit ? "hit" : ""}>
                        {w.word}{" "}
                      </span>
                    ))}
                  </p>
                  <div className="row">
                    <button className="btn ghost small" onClick={() => hearOneAt(1)}>
                      {t.hear}
                    </button>
                    <button className="btn ghost small" onClick={() => hearOneAt(0.85)}>
                      {t.slow}
                    </button>
                    {rec && (
                      <button className="btn ghost small" onClick={() => void shadow()}>
                        {t.shadow}
                      </button>
                    )}
                  </div>
                  {said && (
                    <p className="note" lang={c}>
                      <small>{t.heard}</small> «{said}»
                    </p>
                  )}
                  {(heard || said) && <p className="note">{t.hits}</p>}
                </div>
              ) : (
                <button className="btn ghost small" onClick={() => setShowOne(true)}>
                  {t.one}
                </button>
              )}
              <div className="row">
                <button className="btn ghost" onClick={() => void ask(i, true)}>
                  {t.again}
                </button>
                {!last ? (
                  <button className="btn" onClick={() => void ask(i + 1)}>
                    {t.next}
                  </button>
                ) : null}
              </div>
              {last && (check || !rec) && (
                <div className="talk-sum">
                  <h3>{t.summary}</h3>
                  <p>{t.sum(Math.min(answered, tp.asks.length), tp.asks.length)}</p>
                  {asked > 0 && <p>👂 {t.asked(asked)}</p>}
                </div>
              )}
            </>
          )}
        </>
      )}
      </div>
      </div>
      <p className="note">{t.honest}</p>
    </section>
  );
}
