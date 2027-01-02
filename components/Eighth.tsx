"use client";
/**
 * The eighth set (1 Jan): branching conversations (#1), a live drawing of your voice's tune (#11, added to /tune)
 * and a countdown plan to any date (#20). No AI: conversations follow keywords in what you say, with a way on when
 * nothing matches. Loop Deck keeps no recordings of your voice.
 */
import { useEffect, useRef, useState } from "react";
import { speak } from "@/lib/audio";
import { canRecognise } from "@/lib/listen";
import { hearFree } from "@/lib/say-check";
import { trackPitch, shapeOf } from "@/lib/pitch-live";
import { markLab } from "@/lib/lab-progress";
import { MORE_BRANCHES } from "@/content/conversations-more";
import { BRANCHES, countdown, EVENT_STEPS, EVENTS, INTONATION, pickChoice, type EventKind } from "@/content/eighth";

type C = "en" | "es";
const t2 = (c: C, en: string, es: string) => (c === "es" ? en : es);
function useVoice(course: C) {
  const ctl = useRef<AbortController | null>(null);
  useEffect(() => () => ctl.current?.abort(), []);
  return (t: string, rate = 0.92) => {
    ctl.current?.abort();
    ctl.current = new AbortController();
    return speak(t, { lang: course, voice: "b", sex: "m", flavour: course === "es" ? "spain" : "neutral", rate, signal: ctl.current.signal }).catch(() => {});
  };
}

/* ---------- #1 Branching conversations ---------- */
export function BranchTalk({ course, branches }: { course: C; branches?: typeof BRANCHES.es }) {
  const list = branches ?? [...BRANCHES[course], ...MORE_BRANCHES[course]];
  const [b, setB] = useState(0);
  const br = list[b]!;
  const [at, setAt] = useState(br.start);
  const [log, setLog] = useState<{ who: "them" | "you"; t: string }[]>([]);
  const [busy, setBusy] = useState(false);
  const [miss, setMiss] = useState<string | null>(null);
  const [run, setRun] = useState(0);
  const say = useVoice(course);
  const node = br.nodes[at]!;
  const can = typeof window !== "undefined" && canRecognise();
  // 1 Jan 2027: reaching the end ticks the page for "Can I do it?".
  useEffect(() => {
    if (node.end) markLab();
  }, [node.end]);
  useEffect(() => {
    setLog((l) => [...l, { who: "them", t: node.them }]);
    void say(node.them);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [at, b, run]);
  const go = (next: string, said: string) => {
    setLog((l) => [...l, { who: "you", t: said }]);
    setMiss(null);
    setAt(next);
  };
  const answer = async () => {
    setBusy(true);
    const said = await hearFree(course, { signal: new AbortController().signal, ms: 7000 }).catch(() => "");
    setBusy(false);
    const c = pickChoice(node, said);
    if (c) go(c.next, said);
    else setMiss(said);
  };
  const restart = (k = b) => {
    setB(k);
    setLog([]);
    setMiss(null);
    setAt(list[k]!.start);
    setRun((r) => r + 1);
  };
  return (
    <>
      <div className="row">
        {list.map((x, k) => (
          <button key={x.id} className={`rp-chip small ${k === b ? "on" : ""}`} onClick={() => restart(k)}>
            {x.title}
          </button>
        ))}
      </div>
      <ol className="talk-log" aria-live="polite">
        {log.map((l, k) => (
          <li key={k} className={`talk-${l.who}`} lang={course}>
            {l.who === "them" ? "🗣️" : "🙋"} {l.t}
          </li>
        ))}
      </ol>
      {node.end ? (
        <p className="card">
          {t2(course, "🎉 End of the conversation. Try again and answer differently: it goes another way.", "🎉 Fin de la conversación. Repite y contesta otra cosa: irá por otro camino.")}{" "}
          <button className="btn small" onClick={() => restart()}>
            {t2(course, "Again", "Otra vez")}
          </button>
        </p>
      ) : (
        <div className="card">
          <p className="small muted">
            {node.gloss} ·{" "}
            <button className="linklike small" onClick={() => void say(node.them, 0.75)}>
              🐢 {t2(course, "Slower", "Más despacio")}
            </button>
          </p>
          {can && (
            <button className="btn" onClick={() => void answer()} disabled={busy}>
              🎙️ {busy ? t2(course, "Listening…", "Te escucho…") : t2(course, "Answer out loud", "Contesta en voz alta")}
            </button>
          )}
          {miss !== null && (
            <p className="small">
              {miss ? `${t2(course, "I heard", "He oído")}: «${miss}». ` : ""}
              {t2(course, "That didn't lead anywhere yet. Try one of these, or tap it:", "Eso aún no lleva a ningún sitio. Prueba una de estas, o tócala:")}
            </p>
          )}
          <p className="small muted">{can ? t2(course, "Ideas (say one, or your own version):", "Ideas (di una, o a tu manera):") : t2(course, "This phone can't listen here: say it out loud, then tap it.", "Este móvil no puede escuchar aquí: dila en voz alta y tócala.")}</p>
          <div className="row">
            {node.choices.map((c) => (
              <button key={c.model} className="rp-chip small" lang={course} title={c.gloss} onClick={() => go(c.next, c.model)}>
                {c.model}
              </button>
            ))}
          </div>
        </div>
      )}
      <p className="note">{t2(course, "No AI: the conversation follows key words in what you say. The phone listens only when you tap 🎙️; Loop Deck keeps no recordings of your voice.", "Sin IA: la conversación sigue palabras clave de lo que dices. El móvil solo escucha cuando tocas 🎙️; Loop Deck no guarda grabaciones de tu voz.")}</p>
    </>
  );
}

/* ---------- #11 Your voice's tune, drawn live ---------- */
function Curve({ pts }: { pts: (number | null)[] }) {
  const v = pts.filter((x): x is number => x !== null);
  if (v.length < 2) return <svg className="tune-svg" viewBox="0 0 300 100" aria-hidden="true" />;
  const lo = Math.min(...v) * 0.95;
  const hi = Math.max(...v) * 1.05;
  const d = pts
    .map((p, i) => (p === null ? null : `${(i / Math.max(1, pts.length - 1)) * 300},${100 - ((p - lo) / (hi - lo || 1)) * 100}`))
    .filter(Boolean)
    .join(" ");
  return (
    <svg className="tune-svg" viewBox="0 0 300 100" aria-hidden="true">
      <polyline points={d} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
export function TuneTrace({ course }: { course: C }) {
  const [i, setI] = useState(0);
  const [pts, setPts] = useState<(number | null)[]>([]);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<string>("");
  const say = useVoice(course);
  const it = INTONATION[course][i % INTONATION[course].length]!;
  const go = async () => {
    setPts([]);
    setResult("");
    setBusy(true);
    const live: (number | null)[] = [];
    const out = await trackPitch(3200, (p) => {
      live.push(p);
      setPts([...live]);
    });
    setBusy(false);
    if (!out) return setResult(t2(course, "The microphone didn't open. Allow it in the browser to see your tune.", "El micrófono no se abrió. Permítelo en el navegador para ver tu melodía."));
    const s = shapeOf(out);
    setResult(s === "none" ? t2(course, "Too quiet to draw: say it a little louder.", "Demasiado bajo para dibujarlo: dilo un poco más alto.") : s === it.shape ? t2(course, `✅ Your voice went ${s === "rise" ? "up ↗" : "down ↘"} at the end, as it should here.`, `✅ Tu voz ${s === "rise" ? "subió ↗" : "bajó ↘"} al final, como toca aquí.`) : t2(course, `Your voice went ${s === "rise" ? "up ↗" : s === "fall" ? "down ↘" : "flat →"}; here it should go ${it.shape === "rise" ? "up ↗" : "down ↘"}. Listen, then try again.`, `Tu voz ${s === "rise" ? "subió ↗" : s === "fall" ? "bajó ↘" : "se quedó plana →"}; aquí debería ${it.shape === "rise" ? "subir ↗" : "bajar ↘"}. Escucha y repite.`));
  };
  return (
    <section className="card">
      <h2>3 · {t2(course, "See your voice's tune", "Mira la melodía de tu voz")}</h2>
      <p className="mk-huge" lang={course}>
        {it.line}{" "}
        <button className="linklike small" aria-label={`${t2(course, "Hear", "Oír")}: ${it.line}`} onClick={() => void say(it.line)}>
          🔊
        </button>
      </p>
      <p className="small muted">
        {it.gloss} · {it.note} {it.shape === "rise" ? "↗" : "↘"}
      </p>
      <Curve pts={pts} />
      <button className="btn" onClick={() => void go()} disabled={busy}>
        🎙️ {busy ? t2(course, "Say it now…", "Dilo ahora…") : t2(course, "Say it and draw my tune", "Dila y dibuja mi melodía")}
      </button>
      {result && <p aria-live="polite">{result}</p>}
      <button className="linklike" onClick={() => (setI(i + 1), setPts([]), setResult(""))}>
        {t2(course, "Next line →", "Siguiente frase →")}
      </button>
      <p className="note">{t2(course, "Drawn live on this phone from the pitch of your voice. Loop Deck keeps no recordings of your voice. The phone's estimate.", "Se dibuja en directo en este móvil con el tono de tu voz. Loop Deck no guarda grabaciones de tu voz. La estimación del móvil.")}</p>
    </section>
  );
}

/* ---------- #20 Countdown to any date ---------- */
const KEY = "loopdeck.countdown";
export function Countdown({ course }: { course: C }) {
  const en = course === "es";
  const [kind, setKind] = useState<EventKind>("interview");
  const [date, setDate] = useState("");
  const [done, setDone] = useState<Record<string, boolean>>({});
  useEffect(() => {
    try {
      const s = JSON.parse(localStorage.getItem(`${KEY}.${course}`) || "{}") as { kind?: EventKind; date?: string; done?: Record<string, boolean> };
      if (s.kind) setKind(s.kind);
      if (s.date) setDate(s.date);
      setDone(s.done ?? {});
    } catch {
      /* nothing kept */
    }
  }, [course]);
  const save = (k: EventKind, d: string, dn: Record<string, boolean>) => {
    try {
      localStorage.setItem(`${KEY}.${course}`, JSON.stringify({ kind: k, date: d, done: dn }));
    } catch {
      /* not kept */
    }
  };
  const c = date ? countdown(date) : null;
  const steps = EVENT_STEPS[course][kind];
  return (
    <>
      <div className="row">
        <label>
          {en ? "What's coming up?" : "¿Qué tienes?"}{" "}
          <select value={kind} onChange={(e) => (setKind(e.target.value as EventKind), save(e.target.value as EventKind, date, done))}>
            {(Object.keys(EVENTS) as EventKind[]).map((k) => (
              <option key={k} value={k}>
                {EVENTS[k][en ? "en" : "es"]}
              </option>
            ))}
          </select>
        </label>
        <label>
          {en ? "On" : "El día"} <input type="date" value={date} onChange={(e) => (setDate(e.target.value), save(kind, e.target.value, done))} />
        </label>
      </div>
      {c && (
        <p className="card">
          {c.phase === "past"
            ? en
              ? "That date has passed. How did it go? Set a new one any time."
              : "Esa fecha ya pasó. ¿Qué tal fue? Pon otra cuando quieras."
            : c.phase === "final"
              ? en
                ? `${c.daysLeft === 0 ? "It's today" : `${c.daysLeft} day${c.daysLeft === 1 ? "" : "s"} to go`}: one step a day this week.`
                : `${c.daysLeft === 0 ? "Es hoy" : `Faltan ${c.daysLeft} día${c.daysLeft === 1 ? "" : "s"}`}: un paso al día esta semana.`
              : en
                ? `${c.daysLeft} days to go: one step a week until the last week, then one a day.`
                : `Faltan ${c.daysLeft} días: un paso a la semana hasta la última, y entonces uno al día.`}
        </p>
      )}
      <ol className="track">
        {steps.map((s, k) => (
          <li key={s.href + k} className={`card ${c && c.todayStep === k ? "on" : ""}`}>
            <input
              type="checkbox"
              aria-label={`${en ? "Done" : "Hecho"}: ${s.title}`}
              checked={!!done[k]}
              onChange={(e) => {
                const d = { ...done, [k]: e.target.checked };
                setDone(d);
                save(kind, date, d);
              }}
            />{" "}
            {c && c.todayStep === k && <b>{en ? "Now · " : "Ahora · "}</b>}
            <a href={s.href}>{s.title} →</a>
          </li>
        ))}
      </ol>
      <p className="note">{en ? "Kept on this device. The last step is always your review, so everything you missed comes back before the day." : "Se guarda en este dispositivo. El último paso es siempre tu repaso, para que todo lo que fallaste vuelva antes del día."}</p>
    </>
  );
}
