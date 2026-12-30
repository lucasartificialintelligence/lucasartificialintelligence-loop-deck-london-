"use client";
/**
 * The speaking and listening gym (30 Dec): shadowing (#1), say it three ways (#2), number and price sprints (#7),
 * real speech in noise (#13) and spot the difference by ear (#15). The voice is the device's; the 🎙️ check listens only
 * on a tap; Loop Deck keeps no recordings of your voice. The noise is made in the browser, not recorded.
 */
import { useEffect, useRef, useState } from "react";
import { speak } from "@/lib/audio";
import { SayCheck } from "@/components/MakePlay";
import { THREE_WAYS, SPOT, sceneLines } from "@/content/real-life";
import { numberEs } from "@/lib/spanish";

type C = "en" | "es";
const useSay = (course: C) => {
  const ctl = useRef<AbortController | null>(null);
  useEffect(() => () => ctl.current?.abort(), []);
  return (t: string, rate = 0.92) => {
    ctl.current?.abort();
    const c = new AbortController();
    ctl.current = c;
    return speak(t, { lang: course, voice: "a", sex: "f", flavour: "spain", rate, signal: c.signal }).catch(() => {});
  };
};
const pick = <X,>(xs: X[]) => xs[Math.floor(Math.random() * xs.length)]!;
const ui = (c: C) => (c === "es" ? "en" : "es");

/* ---------- #1 Shadowing ---------- */
export function Shadow({ course }: { course: C }) {
  const en = course === "es";
  const say = useSay(course);
  const lines = sceneLines(course);
  const [line, setLine] = useState<string | null>(null);
  const [stage, setStage] = useState("");
  const [solo, setSolo] = useState(false);
  const run = async (l: string) => {
    setSolo(false);
    for (const [r, label] of [
      [0.75, en ? "Slow: speak along with her" : "Despacio: habla a la vez que ella"],
      [0.95, en ? "Normal: speak along" : "Normal: a la vez"],
      [1.1, en ? "Fast: keep up!" : "Rápido: ¡no te quedes atrás!"],
    ] as [number, string][]) {
      setStage(label);
      await say(l, r);
      await new Promise((res) => setTimeout(res, 500));
    }
    setStage(en ? "Now alone, without her:" : "Ahora tú solo, sin ella:");
    setSolo(true);
  };
  return (
    <div className="mk-show">
      <p className="muted">{en ? "Say it at the same moment as the voice, three times, slow to fast. It trains rhythm and linking." : "Dilo a la vez que la voz, tres veces, de despacio a rápido. Entrena el ritmo y cómo se unen las palabras."}</p>
      <button
        className="btn"
        onClick={() => {
          const l = pick(lines);
          setLine(l);
          void run(l);
        }}
      >
        🎧 {line ? (en ? "Next line" : "Siguiente frase") : en ? "Start shadowing" : "Empieza"}
      </button>
      {line && (
        <>
          <p className="mk-big" lang={course}>
            {line}
          </p>
          <p aria-live="polite">{stage}</p>
          {solo && <SayCheck key={line} target={line} lang={course} ui={ui(course)} />}
        </>
      )}
    </div>
  );
}

/* ---------- #2 Say it three ways ---------- */
export function ThreeWays({ course }: { course: C }) {
  const en = course === "es";
  const say = useSay(course);
  const [k, setK] = useState(0);
  const [show, setShow] = useState<Record<string, boolean>>({});
  const it = THREE_WAYS[course][k % THREE_WAYS[course].length]!;
  const ways: ["polite" | "casual" | "brief", string][] = [
    ["polite", en ? "🎩 Polite" : "🎩 Formal"],
    ["casual", en ? "😎 Casual, with a friend" : "😎 Informal, con un amigo"],
    ["brief", en ? "⚡ Short" : "⚡ Corto"],
  ];
  return (
    <div className="mk-show">
      <p className="mk-big">{it.meaning}</p>
      <p className="muted">{en ? "Say it three ways. Try first, then check with the voice." : "Dilo de tres formas. Inténtalo primero y luego compruébalo con la voz."}</p>
      <div className="gym-ways">
        {ways.map(([w, label]) => (
          <section key={w} className="card">
            <h3>{label}</h3>
            {show[w] ? (
              <p lang={course}>
                <b>{it[w]}</b>{" "}
                <button className="linklike small" onClick={() => void say(it[w])}>
                  🔊
                </button>
              </p>
            ) : (
              <button className="linklike small" onClick={() => (setShow((s) => ({ ...s, [w]: true })), void say(it[w]))}>
                {en ? "Hear one way to say it" : "Escucha una forma de decirlo"}
              </button>
            )}
            <SayCheck key={`${k}-${w}`} target={it[w]} lang={course} ui={ui(course)} />
          </section>
        ))}
      </div>
      <button className="btn ghost" onClick={() => (setK(k + 1), setShow({}))}>
        {en ? "Next →" : "Siguiente →"}
      </button>
    </div>
  );
}

/* ---------- #7 Number and price sprints ---------- */
const EN_UNITS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
const EN_TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
export const numberEn = (n: number): string => (n < 20 ? EN_UNITS[n]! : `${EN_TENS[Math.floor(n / 10)]}${n % 10 ? ` ${EN_UNITS[n % 10]}` : ""}`);
const ORD = ["", "first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth", "tenth", "eleventh", "twelfth", "thirteenth", "fourteenth", "fifteenth", "sixteenth", "seventeenth", "eighteenth", "nineteenth", "twentieth", "twenty-first", "twenty-second", "twenty-third", "twenty-fourth", "twenty-fifth", "twenty-sixth", "twenty-seventh", "twenty-eighth"];
const MES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** One sprint item: what you see, and what you say (in words). */
export function sprintItem(course: C, kind: "price" | "time" | "date" | "phone", rnd = Math.random): { see: string; say: string } {
  const r = (n: number) => Math.floor(rnd() * n);
  if (kind === "price") {
    const e = 1 + r(49);
    const c = [0, 20, 50, 75, 95][r(5)]!;
    if (course === "es") return { see: `${e},${String(c).padStart(2, "0")} €`, say: `${e === 1 ? "un euro" : `${numberEs(e)} euros`}${c ? ` con ${numberEs(c)}` : ""}` };
    return { see: `£${e}.${String(c).padStart(2, "0")}`, say: `${e === 1 ? "one pound" : `${numberEn(e)} pounds`}${c ? ` ${numberEn(c)}` : ""}` };
  }
  if (kind === "time") {
    const h = 1 + r(12);
    const m = [0, 15, 30, 45, 10, 20][r(6)]!;
    const see = `${h}:${String(m).padStart(2, "0")}`;
    if (course === "es") {
      const hh = (x: number) => (x === 1 ? "la una" : `las ${numberEs(x)}`);
      const nx = h === 12 ? 1 : h + 1;
      const said = m === 0 ? hh(h) : m === 15 ? `${hh(h)} y cuarto` : m === 30 ? `${hh(h)} y media` : m === 45 ? `${hh(nx)} menos cuarto` : `${hh(h)} y ${numberEs(m)}`;
      return { see, say: `${h === 1 && m !== 45 ? "Es" : "Son"} ${said}` };
    }
    const nx = h === 12 ? 1 : h + 1;
    const said = m === 0 ? `${numberEn(h)} o'clock` : m === 15 ? `quarter past ${numberEn(h)}` : m === 30 ? `half past ${numberEn(h)}` : m === 45 ? `quarter to ${numberEn(nx)}` : `${numberEn(m)} past ${numberEn(h)}`;
    return { see, say: `It's ${said}` };
  }
  if (kind === "date") {
    const d = 1 + r(28);
    const mo = r(12);
    if (course === "es") return { see: `${d}/${mo + 1}`, say: `el ${d === 1 ? "uno" : numberEs(d)} de ${MES[mo]}` };
    return { see: `${d}/${mo + 1}`, say: `the ${ORD[d]} of ${MONTHS[mo]}` };
  }
  const digits = Array.from({ length: 9 }, () => r(10));
  const see = `${digits.slice(0, 3).join("")} ${digits.slice(3, 6).join("")} ${digits.slice(6).join("")}`;
  const word = (x: number) => (course === "es" ? (x === 0 ? "cero" : numberEs(x)) : x === 0 ? "oh" : numberEn(x));
  return { see, say: [digits.slice(0, 3), digits.slice(3, 6), digits.slice(6)].map((g) => g.map(word).join(" ")).join(", ") };
}

export function Sprint({ course }: { course: C }) {
  const en = course === "es";
  const say = useSay(course);
  const [kind, setKind] = useState<"price" | "time" | "date" | "phone">("price");
  const [item, setItem] = useState<{ see: string; say: string } | null>(null);
  const [left, setLeft] = useState(0);
  const [hits, setHits] = useState(0);
  const [best, setBest] = useState(0);
  const KEY = `loopdeck.sprint.${course}.${kind}`;
  useEffect(() => {
    try {
      setBest(Number(localStorage.getItem(KEY) || 0));
    } catch {
      /* private mode */
    }
  }, [KEY]);
  useEffect(() => {
    if (left <= 0) return;
    const t = setTimeout(() => setLeft((x) => x - 1), 1000);
    return () => clearTimeout(t);
  }, [left]);
  useEffect(() => {
    if (left === 0 && item && hits > best) {
      setBest(hits);
      try {
        localStorage.setItem(KEY, String(hits));
      } catch {
        /* private mode */
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [left]);
  const next = () => setItem(sprintItem(course, kind));
  const labels = en ? { price: "💶 Prices", time: "🕒 Times", date: "📅 Dates", phone: "📞 Phone numbers" } : { price: "💷 Precios", time: "🕒 Horas", date: "📅 Fechas", phone: "📞 Teléfonos" };
  return (
    <div className="mk-show">
      <div className="row mk-modes" role="radiogroup">
        {(Object.keys(labels) as (keyof typeof labels)[]).map((k) => (
          <button key={k} role="radio" aria-checked={kind === k} className={`rp-chip small ${kind === k ? "on" : ""}`} onClick={() => (setKind(k), setItem(null), setLeft(0))}>
            {labels[k]}
          </button>
        ))}
      </div>
      <p className="muted">{en ? `60 seconds. Say each one out loud, in words. Best: ${best}.` : `60 segundos. Di cada una en voz alta, con palabras. Récord: ${best}.`}</p>
      {left === 0 ? (
        <button className="btn" onClick={() => (setHits(0), setLeft(60), next())}>
          ⏱️ {item ? (en ? `Again (you got ${hits})` : `Otra vez (sacaste ${hits})`) : en ? "Start: 60 seconds" : "Empieza: 60 segundos"}
        </button>
      ) : (
        <>
          <p className="gym-timer" aria-live="off">
            ⏱️ {left}s · ✓ {hits}
          </p>
          <p className="mk-huge">{item?.see}</p>
          {item && <SayCheck key={item.see + left.toString().slice(0, 0)} target={item.say} lang={course} ui={ui(course)} onScore={(n) => n >= 85 && (setHits((h) => h + 1), next())} />}
          <p className="row">
            <button className="btn ghost small" onClick={() => (setHits((h) => h + 1), next())}>
              ✓ {en ? "I said it (no mic)" : "Lo dije (sin micro)"}
            </button>
            <button className="btn ghost small" onClick={() => item && void say(item.say)}>
              🔊 {en ? "Hear it" : "Escúchalo"}
            </button>
            <button className="btn ghost small" onClick={next}>
              {en ? "Skip" : "Saltar"}
            </button>
          </p>
        </>
      )}
    </div>
  );
}

/* ---------- #13 Real speech in noise ---------- */
type Noise = "none" | "cafe" | "street" | "train";
function startNoise(kind: Noise, volume: number): () => void {
  if (kind === "none" || typeof AudioContext === "undefined") return () => {};
  const ctx = new AudioContext();
  const len = ctx.sampleRate * 2;
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const d = buf.getChannelData(0);
  let last = 0;
  for (let i = 0; i < len; i++) {
    const w = Math.random() * 2 - 1;
    last = kind === "cafe" ? (last + 0.02 * w) / 1.02 : (last + 0.2 * w) / 1.2; // brown-ish murmur / pinker hiss
    d[i] = last * (kind === "cafe" ? 3.5 : 1.6);
  }
  const src = ctx.createBufferSource();
  src.buffer = buf;
  src.loop = true;
  const filter = ctx.createBiquadFilter();
  filter.type = kind === "train" ? "bandpass" : "lowpass";
  filter.frequency.value = kind === "cafe" ? 900 : kind === "street" ? 2500 : 400;
  const gain = ctx.createGain();
  gain.gain.value = volume;
  src.connect(filter).connect(gain).connect(ctx.destination);
  src.start();
  // A café clink now and then; a two-note chime on the train.
  const extra = setInterval(() => {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.frequency.value = kind === "train" ? 660 : 2400 + Math.random() * 800;
    g.gain.setValueAtTime(volume * (kind === "train" ? 0.25 : 0.12), ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + (kind === "train" ? 0.8 : 0.15));
    o.connect(g).connect(ctx.destination);
    o.start();
    o.stop(ctx.currentTime + 0.9);
  }, kind === "train" ? 7000 : 2300);
  return () => {
    clearInterval(extra);
    try {
      src.stop();
      void ctx.close();
    } catch {
      /* already stopped */
    }
  };
}

export function NoisyListening({ course }: { course: C }) {
  const en = course === "es";
  const say = useSay(course);
  const lines = sceneLines(course);
  const [noise, setNoise] = useState<Noise>("cafe");
  const [vol, setVol] = useState(0.35);
  const [line, setLine] = useState<string | null>(null);
  const [show, setShow] = useState(false);
  const stop = useRef<() => void>(() => {});
  useEffect(() => () => stop.current(), []);
  const play = async (l: string) => {
    stop.current();
    stop.current = startNoise(noise, vol);
    await new Promise((r) => setTimeout(r, 700));
    await say(l, 1);
    await new Promise((r) => setTimeout(r, 500));
    stop.current();
  };
  const labels: Record<Noise, string> = en ? { none: "🔇 Clean", cafe: "☕ Busy café", street: "🚦 Street", train: "🚆 Station" } : { none: "🔇 Limpio", cafe: "☕ Cafetería llena", street: "🚦 Calle", train: "🚆 Estación" };
  return (
    <div className="mk-show">
      <p className="muted">{en ? "Real places are noisy. Hear the line in the noise, then say back what you heard." : "Los sitios reales hacen ruido. Escucha la frase con ruido y repite lo que oíste."}</p>
      <div className="row mk-modes" role="radiogroup">
        {(Object.keys(labels) as Noise[]).map((k) => (
          <button key={k} role="radio" aria-checked={noise === k} className={`rp-chip small ${noise === k ? "on" : ""}`} onClick={() => setNoise(k)}>
            {labels[k]}
          </button>
        ))}
      </div>
      <label className="small">
        {en ? "Noise level" : "Nivel de ruido"} <input type="range" min={0.05} max={0.8} step={0.05} value={vol} onChange={(e) => setVol(Number(e.target.value))} />
      </label>
      <button
        className="btn"
        onClick={() => {
          const l = pick(lines);
          setLine(l);
          setShow(false);
          void play(l);
        }}
      >
        🔊 {line ? (en ? "Next line" : "Siguiente") : en ? "Play a line" : "Escucha una frase"}
      </button>
      {line && (
        <>
          <p className="row">
            <button className="btn ghost small" onClick={() => void play(line)}>
              🔁 {en ? "Again, same noise" : "Otra vez, mismo ruido"}
            </button>
            <button className="btn ghost small" onClick={() => setShow(true)}>
              👀 {en ? "Show me what she said" : "Enséñame lo que dijo"}
            </button>
          </p>
          {show && (
            <p className="mk-big" lang={course}>
              {line}
            </p>
          )}
          <SayCheck key={line} target={line} lang={course} ui={ui(course)} />
        </>
      )}
      <p className="note">{en ? "The noise is made by your browser, not recorded from anywhere." : "El ruido lo hace tu navegador; no viene de ninguna grabación."}</p>
    </div>
  );
}

/* ---------- #15 Spot the difference by ear ---------- */
export function SpotDifference({ course }: { course: C }) {
  const en = course === "es";
  const say = useSay(course);
  const [k, setK] = useState(0);
  const [reveal, setReveal] = useState(false);
  const it = SPOT[course][k % SPOT[course].length]!;
  const both = async () => {
    await say(it.a);
    await new Promise((r) => setTimeout(r, 900));
    await say(it.b);
  };
  return (
    <div className="mk-show">
      <p className="muted">{en ? "Two versions of a short story. One detail changes. Say out loud what changed." : "Dos versiones de una historia corta. Cambia un detalle. Di en voz alta qué ha cambiado."}</p>
      <button className="btn" onClick={() => void both()}>
        🔊 {en ? "Play both versions" : "Escucha las dos versiones"}
      </button>
      <p className="row">
        <button className="btn ghost small" onClick={() => void say(it.a)}>
          1️⃣ {en ? "First again" : "La primera otra vez"}
        </button>
        <button className="btn ghost small" onClick={() => void say(it.b)}>
          2️⃣ {en ? "Second again" : "La segunda otra vez"}
        </button>
        <button className="btn ghost small" onClick={() => setReveal(true)}>
          👀 {en ? "What changed?" : "¿Qué cambió?"}
        </button>
      </p>
      {reveal && (
        <div>
          <p className="mk-big">{it.change}</p>
          <p className="small" lang={course}>
            1. {it.a}
            <br />
            2. {it.b}
          </p>
        </div>
      )}
      <button className="btn ghost" onClick={() => (setK(k + 1), setReveal(false))}>
        {en ? "Next story →" : "Siguiente historia →"}
      </button>
    </div>
  );
}
