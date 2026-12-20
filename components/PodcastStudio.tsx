"use client";
/**
 * The podcast studio (19 Dec, the owner's Gemini mock-up): two drawn hosts at a desk with mics and headphones, an ON
 * AIR sign, and a waveform between them. Whoever is talking glows, their head moves and their mouth follows the voice;
 * the waveform leans to their side, in their colour. So you can tell who's speaking before you read a word. Drawn
 * characters only, no photos. Compact on phones.
 */
import { useEffect, useRef, useState } from "react";
import { onVoice } from "@/lib/audio";

type Look = { skin: string; hair: string; style: "curly" | "long" | "short" | "bun"; top: string; glasses?: boolean; colour: string };
/** Each host's look, by name; anyone new gets a default by side. */
const LOOKS: Record<string, Look> = {
  Dani: { skin: "#e8b48f", hair: "#2b1d16", style: "curly", top: "#5a4a3f", glasses: true, colour: "#8b9cff" },
  Lucía: { skin: "#f1c4a0", hair: "#6b3b22", style: "long", top: "#c8955f", colour: "#ff8fcf" },
  Priya: { skin: "#b9805a", hair: "#1c1412", style: "bun", top: "#3f6f6a", colour: "#ff8fcf" },
  Tom: { skin: "#f0c7a8", hair: "#b5562b", style: "short", top: "#38507a", colour: "#8b9cff" },
};
const BARS = 23;
const REST: number[] = Array(BARS).fill(0.08);

function Host({ x, flip, name, look, on, open, bob, nod = 0, blink = 0 }: { x: number; flip: boolean; name: string; look: Look; on: boolean; open: number; bob: number; nod?: number; blink?: number }) {
  const s = flip ? -1 : 1;
  const hy = 118 + (on ? bob : 0);
  return (
    <g opacity={on ? 1 : 0.7} style={{ transition: "opacity .3s" }} transform={`translate(${x} 262) scale(1.32) translate(${-x} -262)`}>
      {/* glow behind whoever is talking */}
      <circle cx={x} cy={124} r={70} fill={look.colour} opacity={on ? 0.3 + open * 0.15 : 0} style={{ transition: "opacity .25s" }} />
      {/* body and chair */}
      <rect x={x - 62} y={150} width={124} height={120} rx={46} fill="#1b1631" />
      <path d={`M${x - 52} 270 Q${x - 50} 176 ${x} 172 Q${x + 50} 176 ${x + 52} 270 Z`} fill={look.top} />
      {/* head */}
      <g transform={`translate(${x} ${hy}) rotate(${on ? s * (bob * 0.8) : s * -2})`}>
       {/* the listener nods when the other host starts a line (20 Dec); the key restarts the nod each time */}
       <g key={nod} className={nod && !on ? "pod-nod" : undefined}>
        {look.style === "long" && <path d="M-36 -8 Q-44 52 -30 64 L30 64 Q44 52 36 -8 Z" fill={look.hair} />}
        <rect x={-10} y={26} width={20} height={26} rx={8} fill={look.skin} />
        {on && <ellipse cx={0} cy={0} rx={44} ry={49} fill="none" stroke={look.colour} strokeWidth={3} opacity={0.85} />}
        <ellipse cx={0} cy={0} rx={32} ry={37} fill={look.skin} />
        {/* hair */}
        {look.style === "curly" && (
          <g fill={look.hair}>
            {[-26, -14, 0, 14, 26, -32, 32].map((cx, k) => (
              <circle key={k} cx={cx} cy={k > 4 ? -14 : -30 + Math.abs(cx) * 0.25} r={k > 4 ? 10 : 14} />
            ))}
          </g>
        )}
        {look.style === "long" && <path d="M-34 -6 Q-30 -42 0 -40 Q30 -42 34 -6 Q22 -26 0 -26 Q-18 -24 -34 -6 Z" fill={look.hair} />}
        {look.style === "short" && <path d="M-33 -8 Q-34 -40 0 -40 Q32 -40 33 -10 Q24 -28 4 -27 Q-20 -30 -33 -8 Z" fill={look.hair} />}
        {look.style === "bun" && (
          <g fill={look.hair}>
            <circle cx={0} cy={-44} r={13} />
            <path d="M-33 -4 Q-34 -40 0 -39 Q34 -40 33 -4 Q26 -26 0 -26 Q-26 -26 -33 -4 Z" />
          </g>
        )}
        {/* headphones */}
        <path d="M-35 -2 Q-36 -50 0 -50 Q36 -50 35 -2" fill="none" stroke="#262033" strokeWidth={6} />
        <rect x={-42} y={-10} width={12} height={24} rx={5} fill="#262033" />
        <rect x={30} y={-10} width={12} height={24} rx={5} fill="#262033" />
        {/* eyes, looking towards the other host, with a blink now and then */}
        <g className="pod-blink" style={{ animationDelay: `${blink}s` }}>
          <circle cx={-11 + s * 2} cy={-2} r={3.4} fill="#221611" />
          <circle cx={11 + s * 2} cy={-2} r={3.4} fill="#221611" />
        </g>
        {look.glasses && (
          <g fill="none" stroke="#221611" strokeWidth={2}>
            <circle cx={-11} cy={-2} r={9} />
            <circle cx={11} cy={-2} r={9} />
            <path d="M-2 -2 H2" />
          </g>
        )}
        <path d={`M-16 -13 Q-11 ${-16 - (on ? 2 : 0)} -6 -13 M6 -13 Q11 ${-16 - (on ? 2 : 0)} 16 -13`} stroke="#221611" strokeWidth={2} fill="none" />
        {/* mouth: follows the voice */}
        <ellipse cx={s * 1} cy={17} rx={7 + open * 2} ry={1.5 + open * 6} fill="#7a2f2f" />
        <circle cx={-18} cy={9} r={5} fill="#ff8f8f" opacity={0.25} />
        <circle cx={18} cy={9} r={5} fill="#ff8f8f" opacity={0.25} />
       </g>
      </g>
      {/* name */}
    </g>
  );
}

export default function PodcastStudio({ speakers, active, playing }: { speakers: string[]; active: string | null; playing: boolean }) {
  const [left, right] = [speakers[0] ?? "A", speakers[1] ?? "B"];
  const lookOf = (n: string, k: number): Look => LOOKS[n] ?? (k === 0 ? LOOKS.Lucía! : LOOKS.Dani!);
  const [level, setLevel] = useState(0);
  const [bars, setBars] = useState<number[]>(REST);
  const [bob, setBob] = useState(0);
  const lastVoice = useRef(0);
  // Whoever is listening nods when the other starts talking.
  const [nods, setNods] = useState<[number, number]>([0, 0]);
  const prevActive = useRef<string | null>(null);
  useEffect(() => {
    if (!playing || !active || active === prevActive.current) return;
    prevActive.current = active;
    setNods(([a, b]) => (active === right ? [a + 1, b] : active === left ? [a, b + 1] : [a, b]));
  }, [active, playing, left, right]);
  const live = useRef(0);

  // The device voice's own level when it reports one; a gentle stand-in while a recording plays.
  useEffect(
    () =>
      onVoice((lv) => {
        live.current = lv;
        lastVoice.current = performance.now();
      }),
    [],
  );
  // 19 Dec (Safari's spinning wheel on the owner's Mac): animate only while the episode plays, the studio is on
  // screen and the tab is visible, at ~24 fps. Paused, it settles once and stops: no loop, no redraws.
  const boxRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const el = boxRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setVisible(!!e?.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!playing || !visible) {
      setLevel(0);
      setBob(0);
      setBars(REST);
      return;
    }
    let raf = 0;
    let lv = 0;
    let last = 0;
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (document.hidden || now - last < 41) return;
      last = now;
      const fresh = now - lastVoice.current < 600;
      const want = fresh ? live.current * (0.55 + Math.random() * 0.45) : 0.35 + Math.random() * 0.4;
      lv += (want - lv) * 0.35;
      setLevel(lv);
      setBob(Math.sin(now / 260) * 2.2 * Math.min(1, lv * 1.6));
      setBars(REST.map((_, i) => Math.max(0.06, lv * (0.35 + Math.random() * 0.65) * (1 - Math.abs(i - (BARS - 1) / 2) / (BARS * 0.62)))));
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, visible]);

  const onL = playing && active === left;
  const onR = playing && active === right;
  const col = onL ? lookOf(left, 0).colour : onR ? lookOf(right, 1).colour : "#a78bfa";
  const shift = onL ? -14 : onR ? 14 : 0;

  return (
    <div className={`pod-studio ${playing && visible ? "on" : ""}`} ref={boxRef} aria-label={active ? `${active}` : undefined}>
      <svg viewBox="0 0 640 270" role="img" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="ps-wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2a2148" />
            <stop offset="1" stopColor="#171230" />
          </linearGradient>
          <radialGradient id="ps-lamp" cx="0.5" cy="0" r="0.7">
            <stop offset="0" stopColor="#ffd9a0" stopOpacity="0.45" />
            <stop offset="1" stopColor="#ffd9a0" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="640" height="270" fill="url(#ps-wall)" />
        {/* a slow camera drift while it plays (20 Dec); still when paused */}
        <g className={`pod-cam ${playing && visible ? "on" : ""}`}>
        {/* foam panels */}
        {[0, 1].map((side) => (
          <g key={side} transform={`translate(${side ? 590 : 0} 20)`}>
            {Array.from({ length: 6 }, (_, k) => (
              <rect key={k} x={6} y={k * 34} width={38} height={28} rx={3} fill="#211a3c" stroke="#2d2550" />
            ))}
          </g>
        ))}
        <rect width="640" height="270" fill="url(#ps-lamp)" />

        {/* ON AIR */}
        <g transform="translate(283 10)">
          <rect width={74} height={26} rx={5} fill="none" stroke={playing ? "#ff5d8f" : "#5b4a72"} strokeWidth={2} />
          <text x={37} y={18} textAnchor="middle" fontSize={13} fontWeight={800} fill={playing ? "#ff8fb1" : "#6c5d86"} letterSpacing="1">
            ON AIR
          </text>
          {playing && <rect width={74} height={26} rx={5} fill="#ff5d8f" opacity={0.12} />}
        </g>
        {/* waveform, leaning towards whoever is talking */}
        <g transform={`translate(${320 + shift} 104)`} style={{ transition: "transform .3s" }}>
          {bars.map((h, i) => {
            const x = (i - (BARS - 1) / 2) * 7;
            const y = Math.max(2, h * 46);
            return <rect key={i} x={x - 2} y={-y} width={4} height={y * 2} rx={2} fill={col} opacity={0.85} />;
          })}
        </g>
        <Host x={150} flip={false} name={left} look={lookOf(left, 0)} on={onL} open={onL ? level : 0} bob={bob} nod={nods[0]} blink={0} />
        <Host x={490} flip name={right} look={lookOf(right, 1)} on={onR} open={onR ? level : 0} bob={bob} nod={nods[1]} blink={1.7} />
        {/* desk, mics, mugs */}
        <path d="M60 222 H580 L600 270 H40 Z" fill="#6b4a33" />
        <path d="M60 222 H580" stroke="#8a6346" strokeWidth={3} />
        {[[200, 1], [440, -1]].map(([mx, d]) => (
          <g key={mx} stroke="#2a2438" strokeWidth={5} strokeLinecap="round" fill="none">
            <path d={`M${mx} 222 V188 L${mx! - d! * 28} 162`} />
            <rect x={mx! - d! * 28 - 9} y={144} width={18} height={28} rx={8} fill="#2a2438" transform={`rotate(${d! * 30} ${mx! - d! * 28} 158)`} />
          </g>
        ))}
        {[[150, left, onL, lookOf(left, 0)], [490, right, onR, lookOf(right, 1)]].map(([nx, nm, on, lk]) => (
          <g key={nm as string} transform={`translate(${nx} 247)`}>
            <rect x={-44} y={-13} width={88} height={26} rx={13} fill={on ? (lk as Look).colour : "#2a2240"} opacity={on ? 0.95 : 0.9} />
            <text y={5} textAnchor="middle" fontSize={15} fontWeight={800} fill={on ? "#140f26" : "#d8d0f5"}>
              {nm as string}
            </text>
          </g>
        ))}
        <g fill="#f3efe9">
          <rect x={258} y={204} width={18} height={18} rx={3} />
          <rect x={366} y={204} width={18} height={18} rx={3} />
        </g>
        </g>
      </svg>
    </div>
  );
}
