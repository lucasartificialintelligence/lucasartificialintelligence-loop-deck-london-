"use client";
/**
 * The person on the call (18 Dec, the owner: "next to a real video call this looks like an emoji placeholder").
 * A drawn, layered character in a softly blurred room: it breathes, blinks, glances about, tilts its head, raises its
 * brows when you start to speak, nods along while you talk, frowns kindly when you need help and lights up when you get
 * it. The mouth follows the voice's word shapes (lib/visemes via onVoice). No camera, no photo, nothing recorded:
 * everything is drawn and moved on the phone.
 */
import { memo, useEffect, useRef, useState } from "react";
import { onMic, onVoice } from "@/lib/audio";
import type { Viseme } from "@/lib/visemes";
import type { Caller } from "@/lib/callers";

export type CallState = "" | "calling" | "speaking" | "listening" | "ok" | "help";
const INK = "#2a1a12";

export default function CallCharacter({ caller, state, heard = "" }: { caller: Caller; state: CallState; heard?: string }) {
  const [open, setOpen] = useState(0);
  const [vis, setVis] = useState<Viseme>("rest");
  const [blink, setBlink] = useState(0);
  const [look, setLook] = useState({ x: 0, y: 0 });
  const [mic, setMic] = useState(0);
  const [t, setT] = useState(0);
  const target = useRef(0);
  const queue = useRef<Viseme[]>([]);
  const tiltNow = useRef(0);
  const [tilt, setTilt] = useState(0);
  const stateRef = useRef<CallState>(state);
  const svgRef = useRef<SVGSVGElement | null>(null);
  stateRef.current = state;
  // Nods are single, and only for something real (18 Dec, "it bounces"): new words heard, a loud real mic level, or
  // the moment you get it right. Never a constant bob while you're meant to be talking.
  const nodAt = useRef(-1e9);
  const nod1 = () => {
    const now = performance.now();
    if (now - nodAt.current > 1600) nodAt.current = now;
  };
  const words = heard.trim() ? heard.trim().split(/\s+/).length : 0;
  const lastWords = useRef(0);
  useEffect(() => {
    if (words > lastWords.current && words - lastWords.current >= 1) nod1();
    lastWords.current = words;
  }, [words]);
  useEffect(() => {
    if (state === "ok") nodAt.current = performance.now();
  }, [state]);

  useEffect(() => {
    const offV = onVoice((lv, _who, shapes) => {
      target.current = lv;
      if (shapes) queue.current = [...shapes];
      if (lv === 0) queue.current = [];
    });
    // The words-only listener sends a soft fake pulse (< 0.08) to show it's open; only a real voice level counts.
    const offM = onMic((lv) => {
      setMic((m) => (Math.abs(m - lv) > 0.01 ? lv : m));
      if (lv > 0.12 && stateRef.current === "listening") nod1();
    });
    let raf = 0;
    let cur = 0;
    let lastVis = 0;
    let nextBlink = performance.now() + 2000 + Math.random() * 2500;
    let nextLook = performance.now() + 1500;
    let lastFrame = 0;
    const reduce = typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
    // 19 Dec, the owner's Mac (Safari's spinning wheel): only draw while the character is on screen and the tab is
    // visible, and at ~12 fps when nothing is happening (just breathing), ~24 fps while someone is talking.
    let onScreen = true;
    const io =
      typeof IntersectionObserver !== "undefined" && svgRef.current
        ? new IntersectionObserver(([e]) => {
            onScreen = !!e?.isIntersecting;
          })
        : null;
    if (io && svgRef.current) io.observe(svgRef.current);
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (!onScreen || (typeof document !== "undefined" && document.hidden)) return;
      const busy = target.current > 0.02 || queue.current.length > 0 || stateRef.current === "listening";
      if (now - lastFrame < (busy ? 41 : 83)) return;
      lastFrame = now;
      cur += (target.current - cur) * (target.current > cur ? 0.5 : 0.2);
      target.current *= 0.9;
      setOpen((o) => (Math.abs(o - cur) > 0.01 ? cur : o));
      if (now - lastVis > 80) {
        lastVis = now;
        setVis(queue.current.shift() ?? (cur > 0.15 ? "open" : "rest"));
      }
      if (reduce) return;
      // Blink every few seconds, a quick close and open.
      if (now > nextBlink) {
        const p = (now - nextBlink) / 160;
        setBlink(p < 1 ? Math.sin(p * Math.PI) : 0);
        if (p >= 1) nextBlink = now + 2200 + Math.random() * 3200;
      }
      // Small glances: mostly at you, now and then away (more while it's "thinking" during your turn).
      if (now > nextLook) {
        const s = stateRef.current;
        const away = s === "listening" ? 0.15 : 0.35;
        setLook(Math.random() < away ? { x: (Math.random() - 0.5) * 6, y: (Math.random() - 0.6) * 3 } : { x: 0, y: 0 });
        nextLook = now + 1200 + Math.random() * 2200;
      }
      // Head tilt on a spring: a little lean while listening, a level head while talking.
      const s = stateRef.current;
      const want = s === "listening" ? -5 : s === "help" ? 4 : s === "ok" ? -2 : 0;
      tiltNow.current += (want - tiltNow.current) * 0.08;
      setTilt((x) => (Math.abs(x - tiltNow.current) > 0.05 ? tiltNow.current : x));
      setT(now / 1000);
    };
    raf = requestAnimationFrame(tick);
    return () => (offV(), offM(), cancelAnimationFrame(raf), io?.disconnect());
  }, []);

  const c = caller;
  const speakingIn = state === "listening" && (mic > 0.12 || words > 0);
  // Listening: still and attentive (slower, smaller breath). Talking: a touch of sway.
  const breathe = Math.sin(t * (state === "listening" ? 1.1 : 1.6)) * (state === "listening" ? 0.8 : 1.6);
  const since = (t * 1000 - nodAt.current) / 450;
  const nod = since >= 0 && since < 1 ? Math.sin(since * Math.PI) * 5 : 0;
  const talking = state === "speaking" ? Math.sin(t * 3.1) * 1.2 : 0;
  const brow = state === "listening" ? (speakingIn ? -6 : -4) : state === "ok" ? -8 : state === "help" ? -2 : 0;
  const worried = state === "help";
  const happy = state === "ok" && open < 0.1;
  const eyeOpen = Math.max(0.08, 1 - blink) * (state === "ok" ? 0.8 : speakingIn ? 1.1 : 1);
  const jaw = vis === "open" ? 0.5 + open * 0.5 : vis === "wide" ? 0.3 : vis === "round" ? 0.45 : vis === "rest" ? open * 0.4 : 0.2;

  return (
    <>
      {/* The room is its own layer, drawn once: its blur is never redone while the person moves (Safari froze). */}
      <Room />
      <svg ref={svgRef} viewBox="-80 0 640 400" className={`callchar callchar-fg is-${state || "idle"}`} preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="cc-rim" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0.6" stopColor="#ffe3b5" stopOpacity="0" />
          <stop offset="1" stopColor="#ffe3b5" stopOpacity="0.55" />
        </linearGradient>
      </defs>
      {[
        [60, 300, 16, 0],
        [140, 60, 10, 1.5],
        [420, 260, 14, 0.8],
        [380, 330, 9, 2.2],
        [30, 210, 8, 3],
      ].map(([x, y, r, d], i) => (
        <circle key={i} className="cc-bokeh" style={{ animationDelay: `${d}s` }} cx={x} cy={y} r={r} fill="#ffd9a0" opacity=".25" />
      ))}

      {/* The person. */}
      <g transform={`translate(240 ${262 + breathe * 0.3}) scale(1.38)`}>
        {/* Shoulders and top, breathing. */}
        <g transform={`translate(0 ${breathe})`}>
          <path d="M-150 175 q0 -88 90 -100 q60 -6 60 -6 q0 0 60 6 q90 12 90 100 z" fill={c.top} stroke={INK} strokeWidth="3" />
          <path d="M-34 70 q34 34 68 0" fill="none" stroke={INK} strokeWidth="3" opacity=".35" />
        </g>
        <path d="M-22 40 v40 q22 14 44 0 v-40 z" fill={c.shade} stroke={INK} strokeWidth="3" />
        {/* The head: tilts on a spring, nods while you talk. */}
        <g transform={`rotate(${tilt + talking} 0 40) translate(0 ${nod - 18})`}>
          {c.style === "bob" && <path d="M-76 -40 q-6 70 10 96 h132 q16 -26 10 -96 q-30 -58 -76 -58 q-46 0 -76 58 z" fill={c.hair} stroke={INK} strokeWidth="3" />}
          {c.style === "bun" && <circle cx="0" cy="-108" r="26" fill={c.hair} stroke={INK} strokeWidth="3" />}
          {/* Ears. */}
          <ellipse cx="-62" cy="-4" rx="11" ry="16" fill={c.shade} stroke={INK} strokeWidth="3" />
          <ellipse cx="62" cy="-4" rx="11" ry="16" fill={c.shade} stroke={INK} strokeWidth="3" />
          {c.earrings && (
            <>
              <circle cx="-62" cy="16" r="5" fill="#f5c451" stroke={INK} strokeWidth="2" />
              <circle cx="62" cy="16" r="5" fill="#f5c451" stroke={INK} strokeWidth="2" />
            </>
          )}
          {/* Face. */}
          <path d="M-60 -20 q0 -62 60 -62 q60 0 60 62 q0 48 -22 70 q-16 16 -38 16 q-22 0 -38 -16 q-22 -22 -22 -70 z" fill={c.skin} stroke={INK} strokeWidth="3" />
          <path d="M-60 -20 q0 -62 60 -62 q60 0 60 62 q0 48 -22 70 q-16 16 -38 16 q-22 0 -38 -16 q-22 -22 -22 -70 z" fill="url(#cc-rim)" />
          {c.beard && <path d="M-46 28 q8 34 46 40 q38 -6 46 -40 q-10 18 -46 20 q-36 -2 -46 -20 z" fill={c.hair} opacity=".85" />}
          {/* Hair on top. */}
          {c.style === "curly" &&
            [-48, -30, -12, 6, 24, 42, -56, 52, -38, 34].map((x, i) => <circle key={i} cx={x} cy={i < 6 ? -78 - (i % 2) * 8 : -60 + (i % 3) * 6} r={i < 6 ? 20 : 15} fill={c.hair} stroke={INK} strokeWidth="2.5" />)}
          {c.style === "short" && <path d="M-60 -26 q-2 -60 60 -62 q62 2 60 62 q-14 -30 -60 -32 q-46 2 -60 32 z" fill={c.hair} stroke={INK} strokeWidth="3" />}
          {(c.style === "bob" || c.style === "bun") && <path d="M-62 -22 q4 -62 62 -62 q58 0 62 62 q-28 -36 -62 -38 q-34 2 -62 38 z" fill={c.hair} stroke={INK} strokeWidth="3" />}
          {/* Cheeks. */}
          <circle cx="-34" cy="18" r="10" fill="#e07a5f" opacity={state === "ok" ? 0.4 : 0.18} />
          <circle cx="34" cy="18" r="10" fill="#e07a5f" opacity={state === "ok" ? 0.4 : 0.18} />
          {/* Brows: up when interested or pleased; inner ends up when worried for you. */}
          {[-1, 1].map((s) => (
            <path
              key={s}
              d={`M${s * 12} ${-28 + brow + (worried ? -4 : 0)} q${s * 12} ${worried ? 2 : -6} ${s * 26} ${worried ? 4 : 0}`}
              fill="none"
              stroke={c.hair === "#e3b860" ? "#8a6a3a" : INK}
              strokeWidth="5"
              strokeLinecap="round"
              style={{ transition: "d .2s" }}
            />
          ))}
          {/* Eyes: white, iris, pupil, a highlight; they glance and blink. */}
          {[-1, 1].map((s) => (
            <g key={s} transform={`translate(${s * 24} -8) scale(1 ${eyeOpen})`}>
              <ellipse rx="12" ry="9" fill="#fff" stroke={INK} strokeWidth="2.5" />
              <circle cx={look.x} cy={look.y} r="6.5" fill={c.iris} />
              <circle cx={look.x} cy={look.y} r="3.2" fill={INK} />
              <circle cx={look.x + 2} cy={look.y - 2} r="1.6" fill="#fff" />
            </g>
          ))}
          {c.glasses && (
            <g fill="none" stroke="#3a2a20" strokeWidth="3">
              <rect x="-42" y="-22" width="34" height="28" rx="10" />
              <rect x="8" y="-22" width="34" height="28" rx="10" />
              <path d="M-8 -10 q8 -4 16 0 M-42 -10 l-18 -4 M42 -10 l18 -4" />
            </g>
          )}
          {/* Nose. */}
          <path d="M-2 4 q-8 16 2 20 q6 1 8 -2" fill="none" stroke={c.shade} strokeWidth="3.5" strokeLinecap="round" />
          <Mouth v={vis} jaw={jaw} happy={happy} worried={worried && open < 0.1} skin={c.shade} />
        </g>
      </g>
    </svg>
    </>
  );
}

function Mouth({ v, jaw, happy, worried, skin }: { v: Viseme; jaw: number; happy: boolean; worried: boolean; skin: string }) {
  const y = 40;
  const lip = "#b4534a";
  if (happy)
    return (
      <g>
        <path d={`M-24 ${y - 4} q24 26 48 0 z`} fill="#fff" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
        <path d={`M-24 ${y - 4} q24 10 48 0`} fill="none" stroke={INK} strokeWidth="2" />
      </g>
    );
  if (worried) return <path d={`M-14 ${y + 2} q14 -6 28 0`} fill="none" stroke={lip} strokeWidth="4" strokeLinecap="round" />;
  if (v === "closed" || (v === "rest" && jaw < 0.08)) return <path d={`M-16 ${y} q16 6 32 0`} fill="none" stroke={lip} strokeWidth="4" strokeLinecap="round" />;
  if (v === "fv")
    return (
      <g>
        <rect x="-12" y={y - 5} width="24" height="6" rx="2" fill="#fff" stroke={INK} strokeWidth="1.5" />
        <path d={`M-16 ${y + 3} q16 6 32 0`} fill="none" stroke={lip} strokeWidth="4" strokeLinecap="round" />
      </g>
    );
  if (v === "th")
    return (
      <g>
        <ellipse cx="0" cy={y} rx="16" ry="7" fill="#4a1414" stroke={lip} strokeWidth="3" />
        <ellipse cx="0" cy={y + 1} rx="9" ry="4" fill="#e57373" />
        <rect x="-12" y={y - 7} width="24" height="4" rx="2" fill="#fff" />
      </g>
    );
  const rx = v === "round" ? 9 : v === "wide" ? 20 : 15;
  const ry = v === "round" ? 6 + jaw * 9 : v === "wide" ? 3 + jaw * 6 : 2 + jaw * 12;
  return (
    <g>
      <ellipse cx="0" cy={y + ry / 3} rx={rx} ry={ry} fill="#4a1414" stroke={lip} strokeWidth="3" />
      {ry > 4 && <rect x={-rx * 0.7} y={y + ry / 3 - ry} width={rx * 1.4} height="4" rx="2" fill="#fff" />}
      {ry > 7 && <ellipse cx="0" cy={y + ry / 3 + ry * 0.55} rx={rx * 0.55} ry={ry * 0.3} fill="#e57373" />}
      <path d={`M${-rx - 2} ${y + ry / 3} q0 0 0 0`} stroke={skin} />
    </g>
  );
}

/** The out-of-focus room behind the person: it never changes, so React never redraws it (and Safari never redoes its blur). */
const Room = memo(function Room() {
  return (
    <svg viewBox="-80 0 640 400" className="callchar callchar-room" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <radialGradient id="cc-lamp" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffd9a0" stopOpacity="0.95" />
          <stop offset="1" stopColor="#ffd9a0" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="cc-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5a3d2b" />
          <stop offset="1" stopColor="#2a1c16" />
        </linearGradient>
        <filter id="cc-blur" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>
      {/* The room, out of focus: a warm wall, a window, a lamp, shelves, a plant, drifting bokeh. */}
      <rect x="-80" width="640" height="400" fill="#3d2a1f" />
      <g filter="url(#cc-blur)">
        <rect x="-100" y="-20" width="680" height="440" fill="url(#cc-wall)" />
        <rect x="330" y="40" width="120" height="150" rx="6" fill="#7aa6c9" opacity=".45" />
        <path d="M330 115 h120 M390 40 v150" stroke="#2a1c16" strokeWidth="6" opacity=".5" />
        <rect x="20" y="150" width="120" height="10" fill="#3b2619" />
        <rect x="30" y="118" width="18" height="32" fill="#c2410c" opacity=".7" />
        <rect x="52" y="124" width="14" height="26" fill="#0e7490" opacity=".7" />
        <rect x="70" y="112" width="20" height="38" fill="#a16207" opacity=".7" />
        <path d="M410 400 q-10 -80 20 -120 q20 50 -5 120 z M395 400 q-30 -60 -10 -110 q25 40 15 110 z" fill="#2f5d3a" opacity=".8" />
        <circle cx="96" cy="58" r="70" fill="url(#cc-lamp)" />
        <path d="M96 0 v30 M70 30 h52 l-10 22 h-32 z" fill="#3b2619" stroke="#3b2619" strokeWidth="3" />
      </g>
    </svg>
  );
});
