"use client";
/**
 * The tenth set (1 Jan 2027, late), learner side. One shared line drill (hear it, say it, the phone's estimate) under
 * most of them; a spoken line scoring 70+ marks the page done for "Can I do it?". Everything stays on this device.
 * Loop Deck keeps no recordings of your voice.
 */
import "@/styles/feat-ninth.css";
import { useEffect, useRef, useState } from "react";
import { speak, speakOther, otherPlaceVoice, audioCtx } from "@/lib/audio";
import { SayCheck } from "@/components/MakePlay";
import { markLab, readLabs, labKey } from "@/lib/lab-progress";
import { readCoach, readSayLog } from "@/lib/practice-log";
import { BRANCHES } from "@/content/eighth";
import { MORE_BRANCHES } from "@/content/conversations-more";
import { SLIPS } from "@/content/ninth";
import { ACCENT_LINES, ANNOUNCEMENTS, ASK_BACK, CAN_DO, COMPLAINTS, EMAILS, MY_DAY, NOISY_NUMBERS, OVERHEARD, PICTURE_STORIES, SPEED_LINES, SPEEDS, type L, type LineSet, type Listen } from "@/content/tenth";

type C = "en" | "es";
const ui = (c: C): C => (c === "es" ? "en" : "es");
const t2 = (c: C, en: string, es: string) => (c === "es" ? en : es);

function useVoice(course: C) {
  const ctl = useRef<AbortController | null>(null);
  useEffect(() => () => ctl.current?.abort(), []);
  const fresh = () => {
    ctl.current?.abort();
    ctl.current = new AbortController();
    return ctl.current.signal;
  };
  return {
    say: (t: string, o: { rate?: number; voice?: "a" | "b"; sex?: "f" | "m" } = {}) =>
      speak(t, { lang: course, voice: o.voice ?? "a", sex: o.sex ?? "f", flavour: course === "es" ? "spain" : "neutral", rate: o.rate ?? 0.92, signal: fresh() }).catch(() => {}),
    other: (t: string) => speakOther(t, course, 0.92, fresh()).catch(() => {}),
    stop: () => ctl.current?.abort(),
  };
}

/** Hear it, say it. Marks the page done once a line is said well. */
function Line({ course, say, means, cue }: { course: C; say: string; means?: string; cue?: string }) {
  const v = useVoice(course);
  return (
    <div className="big-line card">
      {cue && <p className="small muted">{cue}</p>}
      <p className="say-big">{say}</p>
      {means && <p className="small muted">{means}</p>}
      <button className="btn ghost small" onClick={() => void v.say(say)}>
        🔊 {t2(course, "Hear it", "Escúchalo")}
      </button>
      <SayCheck key={say} target={say} lang={course} ui={ui(course)} onScore={(n) => n >= 70 && markLab()} />
    </div>
  );
}

export function LineSets({ course, sets }: { course: C; sets: LineSet[] }) {
  const [k, setK] = useState(0);
  const s = sets[k]!;
  return (
    <>
      <div className="chips">
        {sets.map((x, i) => (
          <button key={x.id} className={`rp-chip small ${i === k ? "on" : ""}`} aria-pressed={i === k} onClick={() => setK(i)}>
            {x.title}
          </button>
        ))}
      </div>
      {s.note && <p className="note">{s.note}</p>}
      {s.lines.map(([say, means]) => (
        <Line key={say} course={course} say={say} means={means} />
      ))}
    </>
  );
}

export function Lines({ course, lines }: { course: C; lines: L[] }) {
  return (
    <>
      {lines.map(([say, means]) => (
        <Line key={say} course={course} say={say} means={means} />
      ))}
    </>
  );
}

/* #1 Shadow a whole conversation: hear both sides, then take one part */
export function ShadowTalk({ course }: { course: C }) {
  const list = [...BRANCHES[course], ...MORE_BRANCHES[course]];
  const [b, setB] = useState(0);
  const [role, setRole] = useState<"them" | "you" | null>(null);
  const [rate, setRate] = useState(0.95);
  const v = useVoice(course);
  const br = list[b]!;
  // The main path: the first choice at every turn.
  const script: { who: "them" | "you"; t: string }[] = [];
  for (let at = br.start, n = 0; n < 12; n++) {
    const node = br.nodes[at]!;
    script.push({ who: "them", t: node.them });
    if (node.end || !node.choices[0]) break;
    script.push({ who: "you", t: node.choices[0].model });
    at = node.choices[0].next;
  }
  const playAll = async () => {
    for (const l of script) await v.say(l.t, { rate, voice: l.who === "them" ? "b" : "a", sex: l.who === "them" ? "m" : "f" });
  };
  return (
    <>
      <div className="chips">
        {list.map((x, i) => (
          <button key={x.id} className={`rp-chip small ${i === b ? "on" : ""}`} aria-pressed={i === b} onClick={() => (setB(i), setRole(null))}>
            {x.title}
          </button>
        ))}
      </div>
      <div className="row">
        <button className="btn" onClick={() => void playAll()}>
          ▶️ {t2(course, "1. Hear the whole conversation", "1. Escucha la conversación entera")}
        </button>
        <button className="btn ghost" onClick={() => v.stop()}>
          ⏹
        </button>
        <label>
          {t2(course, "Speed", "Velocidad")}{" "}
          <select value={rate} onChange={(e) => setRate(Number(e.target.value))}>
            <option value={0.8}>{t2(course, "Slower", "Más lento")}</option>
            <option value={0.95}>{t2(course, "Normal", "Normal")}</option>
            <option value={1.15}>{t2(course, "Full speed", "A toda velocidad")}</option>
          </select>
        </label>
      </div>
      <p>
        {t2(course, "2. Now take a part:", "2. Ahora haz tú un papel:")}{" "}
        <button className={`btn small ${role === "you" ? "" : "ghost"}`} onClick={() => setRole("you")}>
          {t2(course, "The customer", "El cliente")}
        </button>{" "}
        <button className={`btn small ${role === "them" ? "" : "ghost"}`} onClick={() => setRole("them")}>
          {t2(course, "The other person", "La otra persona")}
        </button>
      </p>
      <ol className="plain">
        {script.map((l, i) => (
          <li key={i}>
            {role === l.who ? (
              <Line course={course} say={l.t} />
            ) : (
              <p>
                <button className="linklike" onClick={() => void v.say(l.t, { rate, voice: l.who === "them" ? "b" : "a", sex: l.who === "them" ? "m" : "f" })}>
                  🔊
                </button>{" "}
                {l.t}
              </p>
            )}
          </li>
        ))}
      </ol>
    </>
  );
}

/* #4 A story from four pictures */
export function PictureStory({ course }: { course: C }) {
  const stories = PICTURE_STORIES[course];
  const [k, setK] = useState(0);
  const [show, setShow] = useState(false);
  const s = stories[k]!;
  return (
    <>
      <div className="chips">
        {stories.map((x, i) => (
          <button key={x.id} className={`rp-chip small ${i === k ? "on" : ""}`} aria-pressed={i === k} onClick={() => (setK(i), setShow(false))}>
            {x.title}
          </button>
        ))}
      </div>
      <p>{t2(course, "Tell the story out loud, one picture at a time. Then check the model.", "Cuenta la historia en voz alta, dibujo a dibujo. Luego mira el modelo.")}</p>
      <div className="panels">
        {s.panels.map((p, i) => (
          <figure key={i} className="panel">
            <div className="panel-pic" role="img" aria-label={t2(course, `Picture ${i + 1}`, `Dibujo ${i + 1}`)}>
              {p.pic}
            </div>
            <figcaption>{i + 1}</figcaption>
          </figure>
        ))}
      </div>
      <button className="btn ghost" onClick={() => setShow(!show)} aria-expanded={show}>
        {show ? t2(course, "Hide the model story", "Ocultar el modelo") : t2(course, "Show the model story", "Ver el modelo")}
      </button>
      {show && s.panels.map((p, i) => <Line key={i} course={course} say={p.model} means={p.means} cue={`${i + 1}`} />)}
    </>
  );
}

/* #5 Your day */
export function MyDay({ course }: { course: C }) {
  return (
    <>
      {MY_DAY[course].map((h) => (
        <Line key={h.time} course={course} cue={`🕒 ${h.time} · ${h.cue}`} say={h.model} />
      ))}
      <p className="small muted">{t2(course, "Change the details to your own day as you say it.", "Cambia los detalles a tu propio día al decirlo.")}</p>
    </>
  );
}

/* #6 Questions back */
export function AskBack({ course }: { course: C }) {
  const v = useVoice(course);
  return (
    <>
      <p>{t2(course, "They tell you something. Don't just answer: ask one back.", "Te cuentan algo. No contestes sin más: pregunta tú también.")}</p>
      {ASK_BACK[course].map((x) => (
        <div key={x.they}>
          <p>
            <button className="linklike" onClick={() => void v.say(x.they, { voice: "b", sex: "m" })}>
              🔊
            </button>{" "}
            <em>{x.they}</em>
          </p>
          <Line course={course} say={x.back} means={x.means} />
        </div>
      ))}
    </>
  );
}

/* #7 Speed ladder */
export function SpeedLadder({ course }: { course: C }) {
  const lines = SPEED_LINES[course];
  const [k, setK] = useState(0);
  const v = useVoice(course);
  const line = lines[k]!;
  return (
    <>
      <div className="chips">
        {lines.map((l, i) => (
          <button key={l} className={`rp-chip small ${i === k ? "on" : ""}`} aria-pressed={i === k} onClick={() => setK(i)}>
            {i + 1}
          </button>
        ))}
      </div>
      <p className="say-big">{line}</p>
      <ol className="track">
        {SPEEDS.map((s) => (
          <li key={s.rate}>
            <button className="btn ghost small" onClick={() => void v.say(line, { rate: s.rate })}>
              🔊 {t2(course, s.en, s.es)}
            </button>
          </li>
        ))}
      </ol>
      <SayCheck key={line} target={line} lang={course} ui={ui(course)} onScore={(n) => n >= 70 && markLab()} />
      <p className="small muted">{t2(course, "Climb one rung at a time: say it after each speed.", "Sube un peldaño cada vez: dilo después de cada velocidad.")}</p>
    </>
  );
}

/* #8 Accent switch */
export function AccentSwitch({ course }: { course: C }) {
  const v = useVoice(course);
  const [other, setOther] = useState<boolean | null>(null);
  useEffect(() => {
    const f = () => setOther(!!otherPlaceVoice(course));
    f();
    if (typeof speechSynthesis !== "undefined") speechSynthesis.addEventListener?.("voiceschanged", f);
    return () => {
      if (typeof speechSynthesis !== "undefined") speechSynthesis.removeEventListener?.("voiceschanged", f);
    };
  }, [course]);
  const home = t2(course, "Spain", "Londres");
  const away = t2(course, "Latin America", "Estados Unidos");
  return (
    <>
      {other === false && <p className="note">{t2(course, `This phone has no ${away} voice, so both buttons use the Spain voice. Adding a Spanish (Latin America) voice in your settings fixes that.`, `Este móvil no tiene voz de ${away}, así que los dos botones usan la voz británica. Añade una voz de inglés (EE. UU.) en los ajustes.`)}</p>}
      {ACCENT_LINES[course].map(([say, means]) => (
        <div key={say} className="card big-line">
          <p className="say-big">{say}</p>
          <p className="small muted">{means}</p>
          <div className="row">
            <button className="btn ghost small" onClick={() => void v.say(say)}>
              🔊 {home}
            </button>
            <button className="btn ghost small" onClick={() => void v.other(say)}>
              🔊 {away}
            </button>
          </div>
          <SayCheck target={say} lang={course} ui={ui(course)} onScore={(n) => n >= 70 && markLab()} />
        </div>
      ))}
      <p className="small muted">{t2(course, "Device voices, not recordings: they give the feel of each accent, not every detail.", "Voces del móvil, no grabaciones: dan una idea de cada acento, no todos los detalles.")}</p>
    </>
  );
}

/* #15 Email to speech */
export function EmailReply({ course }: { course: C }) {
  const v = useVoice(course);
  return (
    <>
      {EMAILS[course].map((e) => (
        <section key={e.id} className="card">
          <p className="small muted">✉️ {e.from}</p>
          <p className="say-big">{e.body}</p>
          <p className="small muted">{e.means}</p>
          <button className="btn ghost small" onClick={() => void v.say(e.body, { voice: "b", sex: "m" })}>
            🔊 {t2(course, "Read it to me", "Léemelo")}
          </button>
          <p>{t2(course, "Now reply out loud:", "Ahora contesta en voz alta:")}</p>
          <Line course={course} say={e.reply} means={e.replyMeans} />
        </section>
      ))}
    </>
  );
}

/* #17 Complaint ladder */
export function ComplaintLadder({ course }: { course: C }) {
  const RUNG = [t2(course, "1 · Polite", "1 · Educado"), t2(course, "2 · Clear", "2 · Claro"), t2(course, "3 · Firm", "3 · Firme")];
  return (
    <>
      {COMPLAINTS[course].map((c) => (
        <section key={c.id}>
          <h2>{c.title}</h2>
          {c.rungs.map(([say, means], i) => (
            <Line key={say} course={course} cue={RUNG[i]} say={say} means={means} />
          ))}
        </section>
      ))}
      <p className="small muted">{t2(course, "Start polite. Only climb if it isn't sorted. Firm is still calm.", "Empieza educado. Sube solo si no se arregla. Firme sigue siendo tranquilo.")}</p>
    </>
  );
}

/* #18–19 Listen, then pick the gist */
export function ListenQuiz({ course, items }: { course: C; items: Listen[] }) {
  const v = useVoice(course);
  const [picked, setPicked] = useState<Record<string, number>>({});
  const play = async (x: Listen) => {
    for (const l of x.lines) await v.say(l.t, { rate: 1.02, voice: l.who, sex: l.who === "a" ? "f" : "m" });
  };
  return (
    <>
      {items.map((x) => {
        const p = picked[x.id];
        return (
          <section key={x.id} className="card">
            <button className="btn" onClick={() => void play(x)}>
              ▶️ {t2(course, "Listen", "Escucha")}
            </button>
            <p>
              <strong>{x.q}</strong>
            </p>
            <div className="row" role="group" aria-label={x.q}>
              {x.options.map((o, i) => (
                <button key={o} className={`btn small ${p === i ? "" : "ghost"}`} aria-pressed={p === i} onClick={() => (setPicked({ ...picked, [x.id]: i }), i === x.answer && markLab())}>
                  {o}
                </button>
              ))}
            </div>
            {p !== undefined && (
              <p className="note">
                {p === x.answer ? "✅" : t2(course, "Not quite — listen again.", "No exactamente: escúchalo otra vez.")}{" "}
                {p !== x.answer ? null : <span className="muted">{x.lines.map((l) => l.t).join(" ")}</span>}
              </p>
            )}
          </section>
        );
      })}
    </>
  );
}
export const Overheard = ({ course }: { course: C }) => <ListenQuiz course={course} items={OVERHEARD[course]} />;
export const Announcements = ({ course }: { course: C }) => <ListenQuiz course={course} items={ANNOUNCEMENTS[course]} />;

/* #20 Numbers in noise: a crowd-like hiss under the voice, made in the browser */
export function NumbersNoise({ course }: { course: C }) {
  const v = useVoice(course);
  const [k, setK] = useState(0);
  const [level, setLevel] = useState(0.15);
  const [show, setShow] = useState(false);
  const noise = useRef<{ stop: () => void } | null>(null);
  useEffect(() => () => noise.current?.stop(), []);
  const item = NOISY_NUMBERS[course][k]!;
  const play = async () => {
    noise.current?.stop();
    try {
      const ctx = audioCtx();
      const buf = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate);
      const d = buf.getChannelData(0);
      let last = 0;
      for (let i = 0; i < d.length; i++) {
        last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02; // brown-ish: a murmur, not a hiss
        d[i] = last * 3.5;
      }
      const src = ctx.createBufferSource();
      const g = ctx.createGain();
      g.gain.value = level;
      src.buffer = buf;
      src.loop = true;
      src.connect(g).connect(ctx.destination);
      src.start();
      noise.current = { stop: () => src.stop() };
    } catch {
      /* no Web Audio: the voice alone */
    }
    await v.say(item, { rate: 1.05 });
    setTimeout(() => noise.current?.stop(), 600);
  };
  return (
    <>
      <div className="row">
        <button className="btn" onClick={() => void play()}>
          ▶️ {t2(course, "Play it in the noise", "Ponlo con ruido")}
        </button>
        <label>
          {t2(course, "Noise", "Ruido")}{" "}
          <select value={level} onChange={(e) => setLevel(Number(e.target.value))}>
            <option value={0.08}>{t2(course, "Quiet café", "Cafetería tranquila")}</option>
            <option value={0.15}>{t2(course, "Busy station", "Estación llena")}</option>
            <option value={0.28}>{t2(course, "Rush hour", "Hora punta")}</option>
          </select>
        </label>
      </div>
      <p>{t2(course, "Say what you heard:", "Di lo que has oído:")}</p>
      <SayCheck key={item} target={item} lang={course} ui={ui(course)} onScore={(n) => (setShow(true), n >= 70 && markLab())} />
      <button className="btn ghost small" onClick={() => setShow(true)}>
        {t2(course, "Show me", "Enséñamelo")}
      </button>
      {show && <p className="say-big">{item}</p>}
      <p className="row">
        <button className="btn" onClick={() => (setK((k + 1) % NOISY_NUMBERS[course].length), setShow(false))}>
          {t2(course, "Next", "Siguiente")} →
        </button>
      </p>
    </>
  );
}

/* #21 Monthly speaking snapshot */
export function monthStats(log: { c: C; t: string; s: number; at: string }[], course: C, month: string) {
  const xs = log.filter((e) => e.c === course && e.at.slice(0, 7) === month);
  const lines = new Set(xs.map((e) => e.t)).size;
  const avg = xs.length ? Math.round(xs.reduce((a, e) => a + e.s, 0) / xs.length) : null;
  return { tries: xs.length, lines, avg, clean: xs.filter((e) => e.s >= 70).length };
}
export function Snapshot({ course }: { course: C }) {
  const [rows, setRows] = useState<{ label: string; m: ReturnType<typeof monthStats> }[]>([]);
  useEffect(() => {
    const log = readSayLog();
    const now = new Date();
    const prev = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const key = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    setRows([
      { label: t2(course, "This month", "Este mes"), m: monthStats(log, course, key(now)) },
      { label: t2(course, "Last month", "El mes pasado"), m: monthStats(log, course, key(prev)) },
    ]);
  }, [course]);
  return (
    <>
      <table className="log">
        <thead>
          <tr>
            <th scope="col"></th>
            <th scope="col">{t2(course, "Lines said", "Frases dichas")}</th>
            <th scope="col">{t2(course, "Different lines", "Frases distintas")}</th>
            <th scope="col">{t2(course, "Clean (70+)", "Limpias (70+)")}</th>
            <th scope="col">{t2(course, "Average", "Media")}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label}>
              <th scope="row">{r.label}</th>
              <td>{r.m.tries}</td>
              <td>{r.m.lines}</td>
              <td>{r.m.clean}</td>
              <td>{r.m.avg === null ? "—" : `${r.m.avg}%`}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="small muted">{t2(course, "From this phone only. The phone's estimate, not a test.", "Solo de este móvil. Estimación del móvil, no un examen.")}</p>
    </>
  );
}

/* #22 Can I do it? */
export function CanDo({ course }: { course: C }) {
  const [done, setDone] = useState<Record<string, boolean>>({});
  useEffect(() => {
    const labs = readLabs();
    setDone(Object.fromEntries(CAN_DO[course].map((x) => [x.id, !!labs[labKey(x.href)]])));
  }, [course]);
  const n = Object.values(done).filter(Boolean).length;
  return (
    <>
      <p className="note">{t2(course, `${n} of ${CAN_DO[course].length}. Each one ticks itself when you've done it in the app.`, `${n} de ${CAN_DO[course].length}. Cada una se marca sola cuando la has hecho en la app.`)}</p>
      <ul className="plain">
        {CAN_DO[course].map((x) => (
          <li key={x.id}>
            {done[x.id] ? "✅" : "⬜"} <a href={x.href}>{x.can}</a>
          </li>
        ))}
      </ul>
    </>
  );
}

/* #23 Weak-sound playlist from the coach notes: hands-free, no microphone */
export function CoachPlaylist({ course }: { course: C }) {
  const v = useVoice(course);
  const [lines, setLines] = useState<string[]>([]);
  const [on, setOn] = useState(false);
  const stop = useRef(false);
  useEffect(() => {
    const counts = readCoach(course);
    const slips = [...SLIPS[course]].sort((a, b) => (counts[b.id] ?? 0) - (counts[a.id] ?? 0));
    setLines(slips.flatMap((s) => s.drill));
  }, [course]);
  const play = async () => {
    setOn(true);
    stop.current = false;
    for (const l of lines) {
      if (stop.current) break;
      await v.say(l, { rate: 0.85 });
      await new Promise((r) => setTimeout(r, 3500));
      if (stop.current) break;
      await v.say(l, { rate: 0.95 });
      await new Promise((r) => setTimeout(r, 2500));
    }
    setOn(false);
  };
  return (
    <>
      <p>{t2(course, "Your most-heard slips first. Each line twice, with a gap to say it yourself.", "Primero tus despistes más frecuentes. Cada frase dos veces, con un hueco para decirla tú.")}</p>
      {on ? (
        <button className="btn" onClick={() => ((stop.current = true), v.stop(), setOn(false))}>
          ⏹ {t2(course, "Stop", "Parar")}
        </button>
      ) : (
        <button className="btn" onClick={() => void play()} disabled={!lines.length}>
          🎧 {t2(course, "Play hands-free", "Poner manos libres")}
        </button>
      )}
      <ol className="plain">
        {lines.map((l) => (
          <li key={l}>{l}</li>
        ))}
      </ol>
    </>
  );
}
