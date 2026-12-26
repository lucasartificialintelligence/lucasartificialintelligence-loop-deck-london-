"use client";
import "@/styles/feat-ks.css";
/**
 * The karaoke stage (19 Dec, Gemini's mock-up): a drawn scene for each song that moves to the beat while the band
 * plays, with the singer bouncing at the mic. Everything is SVG plus CSS animation whose speed comes from the song's
 * tempo and the practice speed (--beat); it all stops when the music stops. No video files, no blur or filters
 * (Safari), and the words go in the strip under the picture, never over it.
 */
import { memo } from "react";
import type { Look, Pose } from "@/content/films";
import type { Song } from "@/content/karaoke";
import { Person } from "./FilmStage";

type Scene = "beach" | "plaza" | "night" | "park" | "station";
export const SCENE: Record<string, Scene> = {
  es_kar_vacaciones: "beach",
  es_kar_plaza: "plaza",
  es_kar_erre: "night",
  en_kar_weekend: "park",
  en_kar_station: "station",
  en_kar_think: "night",
};
const SINGER: Record<Scene, Look> = {
  beach: { name: "", skin: "#d9a066", hair: "#2a1a10", hairStyle: "curly", jacket: "#e76f51", trousers: "#f4f1de", glasses: true },
  plaza: { name: "", skin: "#e3a77c", hair: "#3b2416", hairStyle: "bob", jacket: "#9d2449", trousers: "#264653" },
  night: { name: "", skin: "#8d5a3b", hair: "#1a120d", hairStyle: "short", jacket: "#7c3aed", trousers: "#111827", beard: true },
  park: { name: "", skin: "#f2c9a6", hair: "#c4622d", hairStyle: "ponytail", jacket: "#2a9d8f", trousers: "#3d5a80" },
  station: { name: "", skin: "#b9825a", hair: "#1c1414", hairStyle: "short", jacket: "#e9c46a", trousers: "#2b2d42", glasses: true },
};
const SKY: Record<Scene, [string, string]> = {
  beach: ["#7cc6f0", "#cdeefc"],
  plaza: ["#f6b26b", "#fde7c8"],
  night: ["#0b1026", "#2a1f5c"],
  park: ["#8ecae6", "#e0f4fb"],
  station: ["#9fb3c8", "#e6edf3"],
};

const Cloud = ({ x, y, s = 1, d = 40 }: { x: number; y: number; s?: number; d?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g className="ks-drift" style={{ animationDuration: `${d}s` }}>
      <ellipse cx="0" cy="0" rx="40" ry="14" fill="#fff" opacity=".9" />
      <ellipse cx="22" cy="-10" rx="24" ry="14" fill="#fff" opacity=".9" />
      <ellipse cx="-20" cy="-6" rx="18" ry="10" fill="#fff" opacity=".9" />
    </g>
  </g>
);
const Palm = ({ x, s = 1 }: { x: number; s?: number }) => (
  <g transform={`translate(${x} 330) scale(${s})`}>
    <path d="M-6 0 q10 -90 2 -170 h10 q2 90 -2 170 z" fill="#8a5a3c" />
    <g transform="translate(4 -170)">
      <g className="ks-sway">
        {[-150, -110, -60, -20, 20].map((r) => (
          <path key={r} d="M0 0 q40 -16 86 6 q-44 -4 -86 0" fill="#2f8f46" transform={`rotate(${r + 90})`} />
        ))}
      </g>
    </g>
  </g>
);
const Note = ({ x, y, d }: { x: number; y: number; d: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <g className="ks-note" style={{ animationDelay: `${d}s` }}>
      <path d="M0 0 v-22 l14 -4 v20" stroke="#fbbf24" strokeWidth="3" fill="none" />
      <circle cx="-4" cy="0" r="5" fill="#fbbf24" />
      <circle cx="10" cy="-6" r="5" fill="#fbbf24" />
    </g>
  </g>
);

function Back({ scene }: { scene: Scene }) {
  switch (scene) {
    case "beach":
      return (
        <>
          <g transform="translate(150 90)">
            <g className="ks-spin">
              {Array.from({ length: 12 }, (_, k) => (
                <rect key={k} x="-3" y="-78" width="6" height="22" rx="3" fill="#ffd166" transform={`rotate(${k * 30})`} />
              ))}
            </g>
            <circle r="44" fill="#ffd166" />
          </g>
          <Cloud x={420} y={70} d={38} />
          <Cloud x={640} y={110} s={0.7} d={52} />
          <rect y="215" width="800" height="70" fill="#2b8fc4" />
          {[0, 1, 2].map((k) => (
            <g key={k} transform={`translate(0 ${225 + k * 20})`}>
              <path className="ks-wave" style={{ animationDelay: `${-k * 0.4}s` }} d={`M-60 0 ${Array.from({ length: 16 }, (_, i) => `q 30 -8 60 0`).join(" ")}`} stroke="#bfe6f7" strokeWidth="3" fill="none" opacity=".8" />
            </g>
          ))}
          <g transform="translate(300 222)">
            <g className="ks-bob-slow">
              <path d="M-24 0 h48 l-8 10 h-32 z" fill="#fff" />
              <path d="M0 -2 v-34 l18 30 z" fill="#ef476f" />
            </g>
          </g>
          {[[480, 60], [520, 80]].map(([x, y]) => (
            <g key={x} transform={`translate(${x} ${y})`}>
              <g className="ks-fly">
                <path d="M-12 0 q6 -8 12 0 q6 -8 12 0" stroke="#334155" strokeWidth="2.5" fill="none" />
              </g>
            </g>
          ))}
          <rect y="280" width="800" height="140" fill="#f4d58d" />
          <Palm x={60} s={1.1} />
          <Palm x={740} s={0.9} />
          <g transform="translate(300 330)">
            <path d="M0 0 v-90" stroke="#555" strokeWidth="4" />
            <path d="M-60 -80 q60 -50 120 0 z" fill="#ef476f" />
            <path d="M-20 -80 q20 -50 40 0 z" fill="#fff" />
          </g>
        </>
      );
    case "plaza":
      return (
        <>
          <Cloud x={200} y={60} s={0.8} d={60} />
          <path d="M0 140 h150 v-30 h20 v30 h120 v190 h-290 z" fill="#e9c9a1" />
          <path d="M520 330 v-170 l70 -40 l70 40 v170 z" fill="#f0d9b5" />
          <rect x="575" y="60" width="30" height="70" fill="#e2c39b" />
          <path d="M572 60 l18 -26 l18 26 z" fill="#b45309" />
          <circle cx="590" cy="190" r="18" fill="#7a5a3c" opacity=".5" />
          {[40, 120, 200].map((x) => (
            <rect key={x} x={x} y="190" width="34" height="50" rx="16" fill="#7a5a3c" opacity=".55" />
          ))}
          {/* bunting, swaying */}
          <g className="ks-sway-soft">
            <path d="M0 40 q400 70 800 0" stroke="#555" strokeWidth="2" fill="none" />
            {Array.from({ length: 15 }, (_, k) => {
              const x = 30 + k * 52;
              const y = 40 + 70 * (1 - ((x - 400) / 400) ** 2) * 0.5 + 2;
              return <path key={k} d={`M${x - 10} ${y} h20 l-10 18 z`} fill={["#e63946", "#f4a261", "#2a9d8f", "#e9c46a"][k % 4]} />;
            })}
          </g>
          <rect y="330" width="800" height="90" fill="#d9b991" />
          {/* fountain */}
          <g transform="translate(330 330)">
            <ellipse cx="0" cy="-6" rx="70" ry="14" fill="#a3a3a3" />
            <rect x="-6" y="-60" width="12" height="54" fill="#bdbdbd" />
            <g className="ks-splash">
              <path d="M0 -60 q-20 -30 -40 10 M0 -60 q20 -30 40 10" stroke="#7cc6f0" strokeWidth="4" fill="none" />
            </g>
          </g>
        </>
      );
    case "night":
      return (
        <>
          {Array.from({ length: 30 }, (_, k) => (
            <circle key={k} className={k % 3 ? "" : "ks-twinkle"} style={{ animationDelay: `${(k % 5) * 0.4}s` }} cx={(k * 97) % 800} cy={(k * 53) % 160} r={k % 4 ? 1.5 : 2.5} fill="#fff" />
          ))}
          <circle cx="680" cy="70" r="30" fill="#fef3c7" />
          {[[0, 120, 110], [110, 80, 150], [200, 150, 90], [360, 100, 130], [470, 60, 170]].map(([x, w, h]) => (
            <g key={x}>
              <rect x={x} y={330 - h!} width={w} height={h} fill="#1e1b4b" />
              {Array.from({ length: Math.floor(h! / 30) }, (_, r) => (
                <rect key={r} x={x! + 12} y={330 - h! + 14 + r * 30} width={w! - 24} height="8" fill={r % 2 ? "#fbbf24" : "#312e81"} opacity=".7" />
              ))}
            </g>
          ))}
          <rect y="330" width="800" height="90" fill="#111827" />
          {/* the stage: lights sweeping, a speaker that thumps on the beat */}
          <g transform="translate(200 0)">
            <g className="ks-light">
              <path d="M0 0 L-60 330 H60 Z" fill="#fde68a" opacity=".16" />
            </g>
          </g>
          <g transform="translate(620 0)">
            <g className="ks-light rev">
              <path d="M0 0 L-60 330 H60 Z" fill="#c4b5fd" opacity=".16" />
            </g>
          </g>
          {[90, 720].map((x) => (
            <g key={x} transform={`translate(${x} 330)`}>
              <rect x="-34" y="-110" width="68" height="110" rx="6" fill="#0f172a" stroke="#334155" strokeWidth="3" />
              <g transform="translate(0 -40)">
                <g className="ks-thump">
                  <circle r="22" fill="#334155" />
                  <circle r="9" fill="#64748b" />
                </g>
              </g>
              <circle cy="-88" r="9" fill="#334155" />
            </g>
          ))}
        </>
      );
    case "park":
      return (
        <>
          <g transform="translate(120 80)">
            <g className="ks-spin">
              {Array.from({ length: 10 }, (_, k) => (
                <rect key={k} x="-3" y="-62" width="6" height="16" rx="3" fill="#ffd166" transform={`rotate(${k * 36})`} />
              ))}
            </g>
            <circle r="34" fill="#ffd166" />
          </g>
          <Cloud x={380} y={60} d={44} />
          <Cloud x={620} y={100} s={0.8} d={58} />
          {/* terraced houses */}
          {Array.from({ length: 6 }, (_, k) => (
            <g key={k} transform={`translate(${250 + k * 90} 160)`}>
              <rect width="90" height="140" fill={["#c97b63", "#e8d8c3", "#9c6644", "#d4a373", "#b5838d", "#e5c07b"][k]} />
              <path d="M0 0 l45 -26 l45 26 z" fill="#6b4f3a" />
              <rect x="14" y="22" width="22" height="28" fill="#dbeafe" />
              <rect x="54" y="22" width="22" height="28" fill="#dbeafe" />
              <rect x="34" y="88" width="22" height="52" fill={["#1d3557", "#2a9d8f", "#e63946"][k % 3]} />
            </g>
          ))}
          <rect y="300" width="800" height="30" fill="#6b7280" />
          {/* a red bus going by on the beat */}
          <g className="ks-bus">
            <rect x="0" y="236" width="150" height="80" rx="10" fill="#d62828" />
            {[0, 1, 2, 3].map((k) => (
              <rect key={k} x={14 + k * 34} y="248" width="26" height="22" rx="3" fill="#dbeafe" />
            ))}
            <circle cx="34" cy="318" r="11" fill="#111" />
            <circle cx="118" cy="318" r="11" fill="#111" />
          </g>
          <rect y="330" width="800" height="90" fill="#7cb518" />
          {[60, 180].map((x) => (
            <g key={x} transform={`translate(${x} 330)`}>
              <rect x="-6" y="-70" width="12" height="70" fill="#6b4f3a" />
              <g transform="translate(0 -84)">
                <g className="ks-sway-soft">
                  <circle r="40" fill="#3f8f3a" />
                  <circle cx="-22" cy="12" r="26" fill="#4a9e45" />
                </g>
              </g>
            </g>
          ))}
        </>
      );
    case "station":
      return (
        <>
          {/* the station roof */}
          {Array.from({ length: 9 }, (_, k) => (
            <path key={k} d={`M${k * 100 - 50} 120 q50 -90 100 0`} stroke="#475569" strokeWidth="6" fill="none" />
          ))}
          <rect y="118" width="800" height="8" fill="#475569" />
          {/* the departures board: blocks that flip on the beat */}
          <rect x="300" y="140" width="200" height="70" rx="6" fill="#111827" />
          {[0, 1, 2].map((r) => (
            <g key={r}>
              <rect className="ks-flip" style={{ animationDelay: `${r * 0.3}s` }} x="312" y={150 + r * 18} width="110" height="10" fill="#fbbf24" />
              <rect x="432" y={150 + r * 18} width="56" height="10" fill="#fbbf24" opacity=".6" />
            </g>
          ))}
          {/* the train pulling in and out */}
          <g className="ks-train">
            <rect x="0" y="200" width="360" height="100" rx="16" fill="#1d4ed8" />
            <rect x="0" y="270" width="360" height="12" fill="#fbbf24" />
            {[0, 1, 2, 3, 4, 5].map((k) => (
              <rect key={k} x={18 + k * 56} y="218" width="40" height="34" rx="4" fill="#dbeafe" />
            ))}
          </g>
          <rect y="300" width="800" height="30" fill="#334155" />
          <rect y="326" width="800" height="6" fill="#fbbf24" />
          <rect y="332" width="800" height="88" fill="#9ca3af" />
          <g transform="translate(110 332)">
            <rect x="-4" y="-150" width="8" height="150" fill="#475569" />
            <g transform="translate(0 -150)">
              <circle r="24" fill="#fff" stroke="#475569" strokeWidth="4" />
              <g className="ks-spin fast">
                <path d="M0 0 v-16" stroke="#111" strokeWidth="3" />
              </g>
              <path d="M0 0 h10" stroke="#111" strokeWidth="3" />
            </g>
          </g>
        </>
      );
  }
}

/** The mic on its stand, in front of the singer. */
const Mic = ({ x }: { x: number }) => (
  <g transform={`translate(${x} 372)`}>
    <path d="M-22 0 h44" stroke="#1f2937" strokeWidth="6" strokeLinecap="round" />
    <path d="M0 0 v-150 l-24 -16" stroke="#1f2937" strokeWidth="5" fill="none" />
    <rect x="-36" y="-182" width="18" height="30" rx="9" fill="#111827" transform="rotate(-34 -27 -167)" />
  </g>
);

function Stage({ s, playing, pose, talking, beat }: { s: Song; playing: boolean; pose: Pose; talking: boolean; beat: number }) {
  const scene = SCENE[s.id] ?? "beach";
  const [top, bottom] = SKY[scene];
  return (
    <svg viewBox="0 0 800 420" preserveAspectRatio="xMidYMax slice" className={`ks-svg ${playing ? "on" : ""}`} style={{ ["--beat" as string]: `${beat}s` }} role="img" aria-label={s.title}>
      <defs>
        <linearGradient id={`ks-sky-${scene}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={top} />
          <stop offset="1" stopColor={bottom} />
        </linearGradient>
      </defs>
      <rect width="800" height="420" fill={`url(#ks-sky-${scene})`} />
      <Back scene={scene} />
      <g className="ks-bob">
        <Mic x={522} />
        <Person look={SINGER[scene]} a={{ x: 570, facing: -1, pose, talking, walking: false }} />
      </g>
      {playing && [0, 1, 2].map((k) => <Note key={k} x={430 + k * 40} y={170 - k * 20} d={k * 0.8} />)}
    </svg>
  );
}

export default memo(Stage);
