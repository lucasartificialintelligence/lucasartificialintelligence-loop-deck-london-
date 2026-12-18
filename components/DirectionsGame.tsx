"use client";
/**
 * Directions (18 Dec, the owner: "go straight ahead, the first right… the third left… on the map, you need to learn how
 * to say how to get there"). A moving town map with traffic. Two games on every level:
 *  - Follow: hear the directions, then drive there with ⬅️ ⬆️ ➡️.
 *  - Give: the place is marked; say the directions out loud (or type them) and the car drives exactly what you said.
 * Our own drawings; no recordings kept; the route logic lives in lib/directions.ts.
 */
import { useEffect, useRef, useState } from "react";
import { COLS, LIGHTS, PER_LEVEL, ROUNDABOUT, ROWS, START, chip, describe, drive, exercise, move, parse, reached, sameEdge, type DLevel, type Edge, type Lang, type Pos } from "@/lib/directions";
import { ding, speak, warmVoice } from "@/lib/audio";
import { canRecognise, listen, micReason, primeMic, releaseMic } from "@/lib/listen";

const X = (x: number) => 70 + x * 115;
const Y = (y: number) => 50 + y * 110;
const DX = [0, 1, 0, -1];
const DY = [-1, 0, 1, 0];
const INK = "#3b2a1f";

const T = {
  en: {
    levels: { beginner: "Beginner", intermediate: "Intermediate", advanced: "Advanced" },
    follow: "🚗 Follow the directions",
    give: "🗣️ Give the directions",
    hear: "🔊 Hear the directions",
    again: "🔊 Again",
    slow: "🐢 Slower",
    words: "Show the words",
    hide: "Hide the words",
    left: "Left",
    straight: "Straight on",
    right: "Right",
    restart: "↺ Back to the start",
    showWay: "🗺️ Show me the way",
    roadEnds: "The road ends there: try another way.",
    youGot: (p: string, gloss: string) => `✅ You got to «${p}» (${gloss})!`,
    close: "So close: you're at the right corner, but the place is on the next street along. Check the last turn.",
    next: "Next ➜",
    task: (icon: string, p: string) => `Tell the driver how to get to ${icon} ${p}.`,
    say: "🎤 Say the directions",
    listening: "🎤 Listening… say the whole route",
    type: "…or type them here",
    drive: "Drive ▶",
    heard: "I heard:",
    nothing: "I couldn't make out any directions. Try: «Toma la segunda a la derecha…»",
    madeIt: (p: string) => `✅ The driver got to «${p}». Perfect directions!`,
    missed: "❌ The driver ended up somewhere else. Watch where your words took them, then try again.",
    model: "💡 How a local would say it",
    followTip: "Listen, then drive: each tap goes one block. You don't see the place until you get there.",
    giveTip: "Say the whole route in one go: each turn, then which side the place is on.",
    phrases: "Key phrases for this level",
    done: (n: number) => `${n} of ${PER_LEVEL} done`,
    noMic: "This browser can't hear you, but you can type the directions.",
    of: "of",
  },
  es: {
    levels: { beginner: "Principiante", intermediate: "Intermedio", advanced: "Avanzado" },
    follow: "🚗 Sigue las indicaciones",
    give: "🗣️ Da las indicaciones",
    hear: "🔊 Escuchar las indicaciones",
    again: "🔊 Otra vez",
    slow: "🐢 Más despacio",
    words: "Ver el texto",
    hide: "Ocultar el texto",
    left: "Izquierda",
    straight: "Recto",
    right: "Derecha",
    restart: "↺ Volver al inicio",
    showWay: "🗺️ Enséñame el camino",
    roadEnds: "La calle se acaba ahí: prueba por otro lado.",
    youGot: (p: string, gloss: string) => `✅ ¡Has llegado a «${p}» (${gloss})!`,
    close: "¡Casi! Estás en la esquina buena, pero el sitio está en la calle de al lado. Revisa el último giro.",
    next: "Siguiente ➜",
    task: (icon: string, p: string) => `Explícale al conductor cómo llegar a ${icon} ${p}.`,
    say: "🎤 Di las indicaciones",
    listening: "🎤 Te escucho… di todo el camino",
    type: "…o escríbelas aquí",
    drive: "Conducir ▶",
    heard: "He entendido:",
    nothing: "No he entendido ninguna indicación. Prueba: «Take the second right…»",
    madeIt: (p: string) => `✅ El conductor ha llegado a «${p}». ¡Indicaciones perfectas!`,
    missed: "❌ El conductor ha acabado en otro sitio. Mira adónde le han llevado tus palabras y vuelve a intentarlo.",
    model: "💡 Cómo lo diría alguien de allí",
    followTip: "Escucha y conduce: cada toque avanza una manzana. No ves el sitio hasta que llegas.",
    giveTip: "Di todo el camino de una vez: cada giro y luego a qué lado está el sitio.",
    phrases: "Frases clave de este nivel",
    done: (n: number) => `${n} de ${PER_LEVEL} hechos`,
    noMic: "Este navegador no te oye, pero puedes escribir las indicaciones.",
    of: "de",
  },
};

/** What each level teaches, in the learner's own language beside the words to learn. */
const PHRASES: Record<Lang, Record<DLevel, [string, string][]>> = {
  es: {
    beginner: [
      ["todo recto", "straight on"],
      ["la primera a la derecha", "the first on the right"],
      ["la segunda a la izquierda", "the second on the left"],
      ["está a la derecha", "it's on the right"],
    ],
    intermediate: [
      ["en el primer semáforo", "at the first traffic lights"],
      ["gira a la izquierda", "turn left"],
      ["hasta el final de la calle", "to the end of the road"],
      ["coge la tercera a la derecha", "take the third right"],
    ],
    advanced: [
      ["sigue recto hasta la rotonda", "go straight on to the roundabout"],
      ["coge la segunda salida", "take the second exit"],
      ["en el segundo semáforo", "at the second set of lights"],
      ["In Spain you go round a roundabout anticlockwise, so the first exit is on your right.", ""],
    ],
  },
  en: {
    beginner: [
      ["straight on", "todo recto"],
      ["take the first right", "la primera a la derecha"],
      ["take the second left", "la segunda a la izquierda"],
      ["it's on your right", "está a la derecha"],
    ],
    intermediate: [
      ["at the first set of traffic lights", "en el primer semáforo"],
      ["turn left", "gira a la izquierda"],
      ["to the end of the road", "hasta el final de la calle"],
      ["take the third turning on the right", "la tercera a la derecha"],
    ],
    advanced: [
      ["go straight on to the roundabout", "sigue recto hasta la rotonda"],
      ["take the second exit", "coge la segunda salida"],
      ["at the second set of lights", "en el segundo semáforo"],
      ["En el Reino Unido se conduce por la izquierda: en la rotonda se gira en el sentido de las agujas del reloj y la primera salida está a la izquierda.", ""],
    ],
  },
};

const DONE_KEY = "loopdeck.dirs";
const loadDone = (): string[] => {
  try {
    return JSON.parse(localStorage.getItem(DONE_KEY) ?? "[]") as string[];
  } catch {
    return [];
  }
};

/** Where the place sits: beside the middle of its block, on the side the directions say. */
function placeSpot(e: Edge, side: "L" | "R") {
  const mx = (X(e.x) + X(e.x + DX[e.h]!)) / 2;
  const my = (Y(e.y) + Y(e.y + DY[e.h]!)) / 2;
  const rh = side === "R" ? (e.h + 1) % 4 : (e.h + 3) % 4;
  return { x: mx + DX[rh]! * 36, y: my + DY[rh]! * 36 };
}

function TownMap({ car, angle, trail, target, show, place, lost }: { car: Pos; angle: number; trail: Pos[]; target: { e: Edge; side: "L" | "R" }; show: boolean; place: { icon: string; label: string }; lost?: Pos | null }) {
  const spot = placeSpot(target.e, target.side);
  const blockColours = ["#fde68a", "#fbcfe8", "#bfdbfe", "#bbf7d0", "#fed7aa", "#ddd6fe"];
  return (
    <svg viewBox="0 0 600 430" className="dg-map" role="img" aria-label="Town map">
      <rect width="600" height="430" fill="#cde8c0" />
      {/* blocks of buildings and a park */}
      {Array.from({ length: COLS + 1 }, (_, bx) =>
        Array.from({ length: ROWS + 1 }, (_, by) => {
          const x0 = bx === 0 ? 0 : X(bx - 1) + 18;
          const x1 = bx === COLS ? 600 : X(bx) - 18;
          const y0 = by === 0 ? 0 : Y(by - 1) + 18;
          const y1 = by === ROWS ? 430 : Y(by) - 18;
          const park = (bx * 3 + by * 5) % 7 === 0;
          return (
            <g key={`${bx}-${by}`}>
              <rect x={x0} y={y0} width={Math.max(0, x1 - x0)} height={Math.max(0, y1 - y0)} rx="8" fill={park ? "#86c96a" : blockColours[(bx + by * 2) % blockColours.length]} opacity=".9" />
              {park ? (
                <g className="dg-sway">
                  <circle cx={(x0 + x1) / 2} cy={(y0 + y1) / 2} r="12" fill="#4d9a3a" />
                </g>
              ) : (
                x1 - x0 > 50 &&
                y1 - y0 > 40 &&
                [0, 1].map((k) => <rect key={k} x={x0 + 12 + k * 26} y={y0 + 12} width="14" height="12" rx="2" fill="#fffaf0" opacity=".8" />)
              )}
            </g>
          );
        }),
      )}
      {/* roads */}
      {Array.from({ length: ROWS }, (_, y) => (
        <g key={`r${y}`}>
          <line x1={X(0)} y1={Y(y)} x2={X(COLS - 1)} y2={Y(y)} stroke="#64748b" strokeWidth="30" strokeLinecap="round" />
          <line x1={X(0)} y1={Y(y)} x2={X(COLS - 1)} y2={Y(y)} stroke="#f8fafc" strokeWidth="2" strokeDasharray="8 10" />
        </g>
      ))}
      {Array.from({ length: COLS }, (_, x) => (
        <g key={`c${x}`}>
          <line x1={X(x)} y1={Y(0)} x2={X(x)} y2={Y(ROWS - 1)} stroke="#64748b" strokeWidth="30" strokeLinecap="round" />
          <line x1={X(x)} y1={Y(0)} x2={X(x)} y2={Y(ROWS - 1)} stroke="#f8fafc" strokeWidth="2" strokeDasharray="8 10" />
        </g>
      ))}
      {/* the roundabout */}
      {(() => {
        const [rx, ry] = ROUNDABOUT.split(",").map(Number) as [number, number];
        return (
          <g>
            <circle cx={X(rx)} cy={Y(ry)} r="30" fill="#64748b" />
            <circle cx={X(rx)} cy={Y(ry)} r="14" fill="#4d9a3a" stroke="#f8fafc" strokeWidth="2" />
          </g>
        );
      })()}
      {/* traffic lights, changing colour */}
      {[...LIGHTS].map((k, i) => {
        const [lx, ly] = k.split(",").map(Number) as [number, number];
        return (
          <g key={k} transform={`translate(${X(lx) + 20} ${Y(ly) - 34})`}>
            <rect x="0" y="0" width="10" height="24" rx="3" fill="#1f2937" />
            <circle className="dg-red" cx="5" cy="5" r="3" fill="#ef4444" style={{ animationDelay: `${-i * 0.7}s` }} />
            <circle className="dg-amber" cx="5" cy="12" r="3" fill="#f59e0b" style={{ animationDelay: `${-i * 0.7}s` }} />
            <circle className="dg-green" cx="5" cy="19" r="3" fill="#22c55e" style={{ animationDelay: `${-i * 0.7}s` }} />
          </g>
        );
      })}
      {/* traffic going about its day */}
      {[
        { d: `M${X(0)} ${Y(0)} H${X(COLS - 1)} V${Y(ROWS - 1)} H${X(0)} Z`, c: "#3b82f6", dur: "22s" },
        { d: `M${X(COLS - 1)} ${Y(1)} H${X(0)} V${Y(3)} H${X(COLS - 1)} Z`, c: "#f59e0b", dur: "18s" },
      ].map((t, i) => (
        <g key={i} className="dg-traffic">
          <rect x="-10" y="-6" width="20" height="12" rx="3" fill={t.c} stroke={INK} strokeWidth="1.5" />
          <animateMotion dur={t.dur} repeatCount="indefinite" rotate="auto" path={t.d} />
        </g>
      ))}
      {/* start flag */}
      <g transform={`translate(${X(START.x) - 34} ${Y(START.y) + 4})`}>
        <line x1="0" y1="0" x2="0" y2="-26" stroke={INK} strokeWidth="2" />
        <path d="M0 -26 l16 5 l-16 5 z" fill="#ef4444" />
      </g>
      {/* where you've been */}
      {trail.length > 1 && <polyline points={trail.map((p) => `${X(p.x)},${Y(p.y)}`).join(" ")} fill="none" stroke="#a78bfa" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="2 10" opacity=".9" />}
      {/* the place */}
      {show && (
        <g transform={`translate(${spot.x} ${spot.y})`} className="dg-place">
          <circle className="dg-ping" r="22" fill="none" stroke="#7c3aed" strokeWidth="3" />
          <circle r="19" fill="#fffaf0" stroke="#7c3aed" strokeWidth="3" />
          <text y="7" textAnchor="middle" fontSize="20">
            {place.icon}
          </text>
          <rect x="-42" y="22" width="84" height="18" rx="9" fill="#7c3aed" />
          <text y="35" textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff">
            {place.label}
          </text>
        </g>
      )}
      {lost && (
        <text x={X(lost.x)} y={Y(lost.y) - 22} textAnchor="middle" fontSize="22">
          📍
        </text>
      )}
      {/* your car */}
      <g className="dg-car" style={{ transform: `translate(${X(car.x)}px, ${Y(car.y)}px) rotate(${angle}deg)` }}>
        <rect x="-10" y="-16" width="20" height="32" rx="6" fill="#dc2626" stroke={INK} strokeWidth="2" />
        <rect x="-7" y="-11" width="14" height="8" rx="2" fill="#dbeafe" />
        <rect x="-7" y="4" width="14" height="6" rx="2" fill="#dbeafe" opacity=".8" />
        <circle cx="-5" cy="-16" r="2" fill="#fde047" />
        <circle cx="5" cy="-16" r="2" fill="#fde047" />
      </g>
    </svg>
  );
}

export default function DirectionsGame({ course }: { course: Lang }) {
  const ui = course === "es" ? "en" : "es";
  const t = T[ui];
  const [level, setLevel] = useState<DLevel>("beginner");
  const [mode, setMode] = useState<"follow" | "give">("follow");
  const [i, setI] = useState(0);
  const ex = exercise(level, i, course);
  const placeName = course === "es" ? ex.place.es : ex.place.en;
  const [car, setCar] = useState<Pos>({ ...START });
  const [angle, setAngle] = useState(0);
  const [trail, setTrail] = useState<Pos[]>([{ ...START }]);
  const [won, setWon] = useState(false);
  const [note, setNote] = useState("");
  const [showWords, setShowWords] = useState(false);
  const [heard, setHeard] = useState("");
  const [chips, setChips] = useState<string[]>([]);
  const [typed, setTyped] = useState("");
  const [listening, setListening] = useState(false);
  const [busy, setBusy] = useState(false);
  const [lost, setLost] = useState<Pos | null>(null);
  const [shown, setShown] = useState(false);
  const [doneIds, setDoneIds] = useState<string[]>([]);
  const [rec, setRec] = useState(true);
  const ctl = useRef<AbortController | null>(null);
  const angleRef = useRef(0);
  const hRef = useRef(0);
  const words = describe(ex, course);
  const doneKey = (m: string, id: string) => `${course}:${m}:${id}`;

  useEffect(() => {
    setDoneIds(loadDone());
    setRec(canRecognise());
    warmVoice(course, "a", course === "es" ? "spain" : "neutral");
    return () => ctl.current?.abort();
  }, [course]);

  const place = (p: Pos) => {
    const delta = (p.h - hRef.current + 4) % 4;
    angleRef.current += delta === 3 ? -90 : delta * 90;
    hRef.current = p.h;
    setAngle(angleRef.current);
    setCar(p);
  };
  const reset = () => {
    ctl.current?.abort();
    angleRef.current = 0;
    hRef.current = 0;
    setAngle(0);
    setCar({ ...START });
    setTrail([{ ...START }]);
    setWon(false);
    setNote("");
    setLost(null);
    setShown(false);
    setBusy(false);
  };
  useEffect(() => {
    reset();
    setHeard("");
    setChips([]);
    setTyped("");
    setShowWords(false);
  }, [level, mode, i]); // eslint-disable-line react-hooks/exhaustive-deps

  const markDone = () => {
    const k = doneKey(mode, ex.id);
    const next = [...new Set([...loadDone(), k])];
    try {
      localStorage.setItem(DONE_KEY, JSON.stringify(next));
    } catch {
      /* private mode */
    }
    setDoneIds(next);
  };

  const say = async (rate = level === "beginner" ? 0.85 : level === "intermediate" ? 0.95 : 1.05) => {
    ctl.current?.abort();
    const c = new AbortController();
    ctl.current = c;
    try {
      for (const w of words) await speak(w, { lang: course, voice: "a", flavour: course === "es" ? "spain" : "neutral", rate, signal: c.signal });
    } catch {
      /* stopped */
    }
  };

  const animate = async (path: Pos[], signal: AbortSignal) => {
    setBusy(true);
    const seen: Pos[] = [path[0]!];
    for (const p of path.slice(1)) {
      if (signal.aborted) return;
      await new Promise((r) => setTimeout(r, 520));
      // Turn first, then drive the block, so the car never slides sideways.
      const prev = seen[seen.length - 1]!;
      if (prev.h !== DIRH(prev, p)) place({ ...prev, h: DIRH(prev, p) });
      await new Promise((r) => setTimeout(r, 120));
      place(p);
      seen.push(p);
      setTrail([...seen]);
    }
    setBusy(false);
  };

  // Follow: one tap, one block.
  const go = (m: "S" | "L" | "R") => {
    if (won || busy) return;
    const r = move(car, m);
    if (!r) {
      setNote(t.roadEnds);
      return;
    }
    setNote("");
    place({ ...car, h: r.to.h });
    setTimeout(() => place(r.to), 140);
    setTrail((xs) => [...xs, r.to]);
    if (sameEdge(r.edge, ex.target)) {
      setWon(true);
      ding();
      markDone();
    }
  };
  useEffect(() => {
    if (mode !== "follow") return;
    const k = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === "INPUT") return;
      if (e.key === "ArrowUp") go("S");
      else if (e.key === "ArrowLeft") go("L");
      else if (e.key === "ArrowRight") go("R");
      else return;
      e.preventDefault();
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  });

  const showWay = () => {
    reset();
    const c = new AbortController();
    ctl.current = c;
    setShowWords(true);
    void animate(ex.path, c.signal).then(() => !c.signal.aborted && setShown(true));
  };

  // Give: the learner's own words become the route.
  const tryWords = async (text: string) => {
    reset();
    const cmds = parse(text, course);
    setHeard(text);
    setChips(cmds.map((c) => chip(c, course)));
    if (!cmds.length) {
      setNote(t.nothing);
      return;
    }
    const run = drive(cmds, course);
    const c = new AbortController();
    ctl.current = c;
    await animate(run.path, c.signal);
    if (c.signal.aborted) return;
    if (reached(run, ex)) {
      setWon(true);
      setNote(t.madeIt(placeName));
      ding();
      markDone();
    } else {
      const end = run.path[run.path.length - 1];
      setLost(end ?? null);
      const a = ex.target;
      const b = { x: a.x + [0, 1, 0, -1][a.h]!, y: a.y + [-1, 0, 1, 0][a.h]! };
      const near = !!end && ((end.x === a.x && end.y === a.y) || (end.x === b.x && end.y === b.y));
      setNote(near ? t.close : t.missed);
    }
  };
  const sayIt = async () => {
    if (listening) return;
    reset();
    setListening(true);
    setNote("");
    void primeMic();
    const c = new AbortController();
    ctl.current = c;
    try {
      const h = await listen({ ms: 16000, signal: c.signal, lang: course === "es" ? "es-ES" : "en-GB", expect: words.join(" ").split(/\s+/).length });
      if (h.error && ["not-allowed", "service-not-allowed", "audio-capture", "network"].includes(h.error)) setNote(micReason(h.error, ui));
      else if (h.text) await tryWords(h.text);
      else setNote(t.nothing);
    } catch {
      /* stopped */
    } finally {
      releaseMic();
      setListening(false);
    }
  };

  const doneHere = Array.from({ length: PER_LEVEL }, (_, k) => doneIds.includes(doneKey(mode, `${level}-${k}`))).filter(Boolean).length;

  return (
    <section className="dgame" lang={ui}>
      <div className="dg-bar">
        <div className="dg-chips" role="tablist">
          {(["beginner", "intermediate", "advanced"] as DLevel[]).map((lv) => (
            <button key={lv} role="tab" aria-selected={level === lv} className={level === lv ? "on" : ""} onClick={() => (setLevel(lv), setI(0))}>
              {t.levels[lv]}
            </button>
          ))}
        </div>
        <div className="dg-chips" role="tablist">
          {(["follow", "give"] as const).map((m) => (
            <button key={m} role="tab" aria-selected={mode === m} className={mode === m ? "on" : ""} onClick={() => setMode(m)}>
              {t[m]}
            </button>
          ))}
        </div>
      </div>

      <div className="dg-layout">
        <div className="dg-mapwrap">
          <TownMap car={car} angle={angle} trail={trail} target={{ e: ex.target, side: ex.side }} show={mode === "give" || won || shown} place={{ icon: ex.place.icon, label: placeName }} lost={lost} />
          <span className="dg-count">
            {i + 1} {t.of} {PER_LEVEL} · {t.done(doneHere)}
          </span>
        </div>

        <div className="dg-side">
          {mode === "follow" ? (
            <>
              <p className="note">{t.followTip}</p>
              <div className="row">
                <button className="btn" onClick={() => void say()}>
                  {t.hear}
                </button>
                <button className="btn ghost" onClick={() => void say(0.7)}>
                  {t.slow}
                </button>
                <button className="btn ghost" onClick={() => setShowWords((v) => !v)}>
                  {showWords ? t.hide : t.words}
                </button>
              </div>
              {showWords && (
                <ol className="dg-words" lang={course}>
                  {words.map((w) => (
                    <li key={w}>{w}</li>
                  ))}
                </ol>
              )}
              <div className="dg-pad">
                <button onClick={() => go("L")} disabled={won || busy} aria-label={t.left}>
                  ⬅️
                  <small>{t.left}</small>
                </button>
                <button onClick={() => go("S")} disabled={won || busy} aria-label={t.straight}>
                  ⬆️
                  <small>{t.straight}</small>
                </button>
                <button onClick={() => go("R")} disabled={won || busy} aria-label={t.right}>
                  ➡️
                  <small>{t.right}</small>
                </button>
              </div>
              <div className="row">
                <button className="btn ghost" onClick={reset}>
                  {t.restart}
                </button>
                <button className="btn ghost" onClick={showWay}>
                  {t.showWay}
                </button>
              </div>
            </>
          ) : (
            <>
              <p className="dg-task">{t.task(ex.place.icon, placeName)}</p>
              <p className="note">{t.giveTip}</p>
              <div className="row">
                <button className="btn" onClick={() => void sayIt()} disabled={!rec || busy}>
                  {listening ? t.listening : t.say}
                </button>
              </div>
              {!rec && <p className="note">{t.noMic}</p>}
              <form
                className="dg-type"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (typed.trim()) void tryWords(typed);
                }}
              >
                <input value={typed} onChange={(e) => setTyped(e.target.value)} placeholder={t.type} lang={course} aria-label={t.type} />
                <button className="btn ghost" disabled={busy}>
                  {t.drive}
                </button>
              </form>
              {heard && (
                <div className="dg-heard">
                  <small>{t.heard}</small> <em lang={course}>«{heard}»</em>
                  <div className="dg-chiprow">
                    {chips.map((c, k) => (
                      <span key={k} className="dg-chip" lang={course}>
                        {k + 1}. {c}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              <details className="dg-model">
                <summary>{t.model}</summary>
                <ol className="dg-words" lang={course}>
                  {words.map((w) => (
                    <li key={w}>{w}</li>
                  ))}
                </ol>
                <button className="btn ghost" onClick={() => void say()}>
                  {t.again}
                </button>
              </details>
            </>
          )}
          {note && <p className={`dg-note${won ? " win" : ""}`}>{note}</p>}
          {won && mode === "follow" && <p className="dg-note win">{t.youGot(placeName, ui === "es" ? ex.place.es : ex.place.en)}</p>}
          {won && (
            <button className="btn fgo" onClick={() => setI((n) => (n + 1) % PER_LEVEL)}>
              {t.next}
            </button>
          )}
          <details className="dg-phrases">
            <summary>{t.phrases}</summary>
            <ul>
              {PHRASES[course][level].map(([a, b]) => (
                <li key={a}>
                  {b ? (
                    <>
                      <strong lang={course}>{a}</strong> · {b}
                    </>
                  ) : (
                    <em>{a}</em>
                  )}
                </li>
              ))}
            </ul>
          </details>
        </div>
      </div>
    </section>
  );
}

/** The heading that takes you from one junction to the next. */
function DIRH(a: Pos, b: Pos): number {
  if (b.x > a.x) return 1;
  if (b.x < a.x) return 3;
  if (b.y > a.y) return 2;
  if (b.y < a.y) return 0;
  return b.h;
}
