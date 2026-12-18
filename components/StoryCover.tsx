/**
 * Story covers (18 Dec, the owner: "pictures in the boxes… make it look like a reading activity"): one flat drawing per
 * story, like the cover of a picture book. Our own shapes only: no photos, no borrowed artwork. Works on the server.
 */
import type { Cover } from "@/content/readings";

const INK = "#3b2a1f";
const S = { stroke: INK, strokeWidth: 3, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/** Sky / wall colours per cover. */
const BG: Record<Cover, [string, string]> = {
  cup: ["#fde7c8", "#f5c48f"],
  house: ["#d7ecfb", "#a9d4ee"],
  tree: ["#d9f2d0", "#a7dc94"],
  train: ["#e2e8f8", "#b6c4ee"],
  candle: ["#3b3561", "#5b4f8f"],
  door: ["#f6dcc6", "#e8b894"],
  suitcase: ["#cde9f6", "#93cbe8"],
  briefcase: ["#e7e5f4", "#c7c2ea"],
  balloons: ["#fbe0f1", "#e9b4dc"],
  market: ["#fff1c9", "#fbd27a"],
  cake: ["#fde2e4", "#f6b6c0"],
  music: ["#e7dcfb", "#c3a9f2"],
  rain: ["#cfd8e3", "#9fb0c4"],
  bike: ["#d8f0ea", "#9fd8c8"],
  beach: ["#c9ecfb", "#7fd0f0"],
  key: ["#fbe9c4", "#f0c977"],
  pot: ["#fde3cf", "#f4b38a"],
  plane: ["#d5e6fb", "#9ec2f3"],
  letter: ["#f8ecd8", "#ead1a6"],
  laptop: ["#dde7ee", "#b3c7d6"],
  garden: ["#dff3cf", "#b3df8f"],
};

function Motif({ cover }: { cover: Cover }) {
  switch (cover) {
    case "cup":
      return (
        <g>
          <ellipse cx="160" cy="168" rx="70" ry="12" fill="#fff" {...S} />
          <path d="M115 100 h80 v40 a30 30 0 0 1 -30 30 h-20 a30 30 0 0 1 -30 -30 z" fill="#fff" {...S} />
          <path d="M195 110 q26 0 22 22 q-4 16 -24 14" fill="none" {...S} strokeWidth={6} />
          <ellipse cx="155" cy="100" rx="40" ry="8" fill="#8b5a2b" {...S} />
          {[135, 155, 175].map((x) => (
            <path key={x} d={`M${x} 82 q-8 -12 0 -24 q8 -12 0 -24`} fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".9" />
          ))}
        </g>
      );
    case "house":
      return (
        <g>
          <rect x="105" y="95" width="110" height="80" fill="#fff6e8" {...S} />
          <path d="M92 100 L160 45 L228 100 z" fill="#ef8a6b" {...S} />
          <rect x="148" y="130" width="26" height="45" rx="3" fill="#c98b4a" {...S} />
          <rect x="118" y="110" width="22" height="22" fill="#bfe3f5" {...S} />
          <rect x="182" y="110" width="22" height="22" fill="#bfe3f5" {...S} />
          <rect x="190" y="55" width="14" height="26" fill="#a8693a" {...S} />
        </g>
      );
    case "tree":
      return (
        <g>
          <rect x="150" y="110" width="20" height="65" rx="5" fill="#8b5e34" {...S} />
          <circle cx="160" cy="85" r="48" fill="#6cbf6a" {...S} />
          <circle cx="125" cy="105" r="28" fill="#5aae5a" {...S} />
          <circle cx="198" cy="102" r="26" fill="#5aae5a" {...S} />
          {[[140, 70], [180, 80], [160, 100]].map(([x, y]) => (
            <circle key={`${x}${y}`} cx={x} cy={y} r="6" fill="#ef4444" stroke={INK} strokeWidth="2" />
          ))}
          <path d="M60 175 h50 M220 175 h45" {...S} />
        </g>
      );
    case "train":
      return (
        <g>
          <path d="M40 168 h240" {...S} strokeWidth={4} />
          <rect x="70" y="80" width="170" height="78" rx="16" fill="#ef4444" {...S} />
          {[90, 135, 180].map((x) => (
            <rect key={x} x={x} y="96" width="34" height="28" rx="5" fill="#dbeafe" {...S} />
          ))}
          <rect x="70" y="136" width="170" height="8" fill="#fbbf24" />
          {[100, 150, 200].map((x) => (
            <circle key={x} cx={x} cy="162" r="10" fill="#475569" {...S} />
          ))}
          <circle cx="270" cy="50" r="14" fill="#fff" opacity=".7" />
          <circle cx="250" cy="66" r="9" fill="#fff" opacity=".7" />
        </g>
      );
    case "candle":
      return (
        <g>
          {[[50, 40], [270, 30], [240, 80], [80, 90], [130, 30]].map(([x, y]) => (
            <path key={`${x}${y}`} d={`M${x} ${y - 6} l2 5 l5 1 l-5 1 l-2 5 l-2 -5 l-5 -1 l5 -1 z`} fill="#fde68a" />
          ))}
          <rect x="70" y="150" width="180" height="14" rx="4" fill="#fff" {...S} />
          <rect x="120" y="95" width="18" height="55" rx="3" fill="#fef3c7" {...S} />
          <rect x="182" y="105" width="18" height="45" rx="3" fill="#fef3c7" {...S} />
          <path d="M129 92 q-10 -14 0 -26 q10 12 0 26" fill="#f59e0b" {...S} strokeWidth={2} />
          <path d="M191 102 q-10 -14 0 -26 q10 12 0 26" fill="#f59e0b" {...S} strokeWidth={2} />
          <circle cx="160" cy="135" r="10" fill="#f472b6" {...S} strokeWidth={2} />
        </g>
      );
    case "door":
      return (
        <g>
          <rect x="115" y="45" width="90" height="135" rx="6" fill="#a8693a" {...S} />
          <rect x="128" y="60" width="64" height="44" rx="4" fill="#c98b4a" {...S} />
          <rect x="128" y="114" width="64" height="50" rx="4" fill="#c98b4a" {...S} />
          <circle cx="190" cy="115" r="5" fill="#fbbf24" {...S} strokeWidth={2} />
          <rect x="143" y="30" width="34" height="18" rx="4" fill="#fff" {...S} />
          <text x="160" y="44" textAnchor="middle" fontSize="13" fontWeight="800" fill={INK}>
            4º
          </text>
          <path d="M215 120 q30 -10 40 18" fill="none" {...S} />
          <path d="M60 170 h50 M210 170 h50" {...S} />
        </g>
      );
    case "suitcase":
      return (
        <g>
          <path d="M140 75 v-16 h40 v16" fill="none" {...S} strokeWidth={6} />
          <rect x="95" y="75" width="130" height="95" rx="12" fill="#f59e0b" {...S} />
          <path d="M125 75 v95 M195 75 v95" {...S} />
          <rect x="105" y="95" width="26" height="18" rx="4" fill="#fff" transform="rotate(-12 118 104)" {...S} strokeWidth={2} />
          <circle cx="205" cy="140" r="10" fill="#60a5fa" {...S} strokeWidth={2} />
          <path d="M40 60 q20 -14 40 0 M235 45 q20 -14 40 0" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
        </g>
      );
    case "briefcase":
      return (
        <g>
          <path d="M138 80 v-14 a6 6 0 0 1 6 -6 h32 a6 6 0 0 1 6 6 v14" fill="none" {...S} strokeWidth={5} />
          <rect x="90" y="80" width="140" height="90" rx="10" fill="#7c4a12" {...S} />
          <path d="M90 115 h140" {...S} />
          <rect x="150" y="108" width="20" height="16" rx="3" fill="#fbbf24" {...S} strokeWidth={2} />
          <path d="M245 60 l12 -12 M252 75 h16 M245 90 l12 12" {...S} stroke="#7c3aed" />
        </g>
      );
    case "balloons":
      return (
        <g>
          {[[115, 80, "#f472b6"], [160, 60, "#60a5fa"], [205, 85, "#fbbf24"]].map(([x, y, c]) => (
            <g key={String(c)}>
              <path d={`M${x} ${Number(y) + 34} q-6 30 ${160 - Number(x)} ${150 - Number(y)}`} fill="none" stroke={INK} strokeWidth="2" />
              <ellipse cx={x} cy={y} rx="26" ry="32" fill={String(c)} {...S} />
              <path d={`M${Number(x) - 8} ${Number(y) - 14} q6 -8 14 -6`} stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" />
            </g>
          ))}
          <path d="M20 30 Q90 60 160 30 T300 30" fill="none" stroke="#7c3aed" strokeWidth="2" />
          {Array.from({ length: 7 }, (_, i) => (
            <path key={i} d={`M${30 + i * 40} ${36 + (i % 2) * 6} l12 0 l-6 14 z`} fill={["#34d399", "#f472b6", "#fbbf24"][i % 3]} />
          ))}
        </g>
      );
    case "market":
      return (
        <g>
          <path d="M70 70 h180 l-10 28 h-160 z" fill="#ef4444" {...S} />
          <path d="M100 70 l-6 28 M130 70 l-2 28 M160 70 v28 M190 70 l2 28 M220 70 l6 28" stroke="#fff" strokeWidth="6" />
          <rect x="85" y="98" width="150" height="10" fill="#c98b4a" {...S} />
          <path d="M90 108 v62 M230 108 v62" {...S} strokeWidth={5} />
          <rect x="95" y="135" width="130" height="35" rx="4" fill="#c98b4a" {...S} />
          {[110, 135, 160].map((x) => (
            <circle key={x} cx={x} cy="130" r="11" fill="#fb923c" {...S} strokeWidth={2} />
          ))}
          {[190, 212].map((x) => (
            <circle key={x} cx={x} cy="130" r="11" fill="#ef4444" {...S} strokeWidth={2} />
          ))}
        </g>
      );
    case "cake":
      return (
        <g>
          <ellipse cx="160" cy="168" rx="80" ry="10" fill="#fff" {...S} />
          <rect x="100" y="115" width="120" height="50" rx="8" fill="#f9a8d4" {...S} />
          <rect x="112" y="85" width="96" height="32" rx="8" fill="#fde68a" {...S} />
          <path d="M100 125 q10 10 20 0 q10 10 20 0 q10 10 20 0 q10 10 20 0 q10 10 20 0 q10 10 20 0" fill="none" stroke="#fff" strokeWidth="4" />
          {[130, 160, 190].map((x) => (
            <g key={x}>
              <rect x={x - 4} y="60" width="8" height="25" fill="#60a5fa" {...S} strokeWidth={2} />
              <path d={`M${x} 56 q-6 -8 0 -16 q6 8 0 16`} fill="#f59e0b" />
            </g>
          ))}
        </g>
      );
    case "music":
      return (
        <g>
          <path d="M130 140 v-80 l70 -16 v80" fill="none" {...S} strokeWidth={6} />
          <ellipse cx="118" cy="142" rx="18" ry="13" fill="#7c3aed" {...S} />
          <ellipse cx="188" cy="126" rx="18" ry="13" fill="#7c3aed" {...S} />
          <path d="M130 70 l70 -16" {...S} strokeWidth={10} />
          <path d="M70 170 q20 -20 40 0 q20 20 40 0 q20 -20 40 0 q20 20 40 0 q20 -20 40 0" fill="none" stroke="#f472b6" strokeWidth="4" strokeLinecap="round" />
          <path d="M245 60 l6 -10 M255 74 h12 M60 70 l-8 -8" {...S} stroke="#fbbf24" strokeWidth={4} />
        </g>
      );
    case "rain":
      return (
        <g>
          <path d="M70 80 a30 30 0 0 1 50 -26 a38 38 0 0 1 72 6 a26 26 0 0 1 20 46 h-130 a24 24 0 0 1 -12 -26" fill="#f1f5f9" {...S} />
          {[[90, 125], [130, 135], [170, 125], [210, 135], [110, 160], [190, 160]].map(([x, y]) => (
            <path key={`${x}${y}`} d={`M${x} ${y} q-5 8 0 12 q5 -4 0 -12`} fill="#3b82f6" />
          ))}
          <g transform="translate(240 120)">
            <path d="M-34 0 a34 34 0 0 1 68 0 q-8 -6 -17 0 q-8 -6 -17 0 q-8 -6 -17 0 q-8 -6 -17 0" fill="#ef4444" {...S} />
            <path d="M0 0 v36 q0 8 -8 8" fill="none" {...S} />
          </g>
        </g>
      );
    case "bike":
      return (
        <g>
          <circle cx="105" cy="140" r="32" fill="none" {...S} strokeWidth={5} />
          <circle cx="215" cy="140" r="32" fill="none" {...S} strokeWidth={5} />
          <path d="M105 140 l40 -50 h50 l20 50 M145 90 l25 50 l25 -50 M140 80 h20 M195 90 l-6 -16 h18" fill="none" stroke="#0d9488" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" />
          <circle cx="170" cy="140" r="6" fill={INK} />
          <path d="M40 175 h240" {...S} />
        </g>
      );
    case "beach":
      return (
        <g>
          <circle cx="250" cy="50" r="24" fill="#fde047" {...S} />
          <path d="M0 125 q40 -12 80 0 t80 0 t80 0 t80 0 v20 h-320 z" fill="#38bdf8" />
          <path d="M0 145 h320 v55 h-320 z" fill="#fde68a" />
          <path d="M110 170 L135 60" {...S} strokeWidth={4} />
          <path d="M80 85 q55 -60 110 -10 z" fill="#f472b6" {...S} />
          <path d="M215 160 q20 -18 40 0 z" fill="#fb923c" {...S} strokeWidth={2} />
        </g>
      );
    case "key":
      return (
        <g>
          <circle cx="115" cy="105" r="34" fill="#fbbf24" {...S} />
          <circle cx="115" cy="105" r="12" fill={BG.key[0]} {...S} />
          <path d="M149 105 h100 v22 M225 105 v16 M205 105 v12" fill="none" {...S} strokeWidth={9} stroke="#b45309" />
          <path d="M149 105 h100 v22 M225 105 v16 M205 105 v12" fill="none" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" />
          <path d="M60 50 q10 -8 20 0 M240 60 q10 -8 20 0" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
        </g>
      );
    case "pot":
      return (
        <g>
          <path d="M95 100 h130 v50 a20 20 0 0 1 -20 20 h-90 a20 20 0 0 1 -20 -20 z" fill="#64748b" {...S} />
          <rect x="88" y="92" width="144" height="12" rx="6" fill="#94a3b8" {...S} />
          <path d="M95 112 h-18 M225 112 h18" {...S} strokeWidth={7} />
          {[130, 160, 190].map((x) => (
            <path key={x} d={`M${x} 82 q-10 -14 0 -28 q10 -14 0 -26`} fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
          ))}
          <path d="M235 70 l20 -30" {...S} strokeWidth={6} stroke="#a8693a" />
          <ellipse cx="236" cy="74" rx="8" ry="5" fill="#a8693a" />
        </g>
      );
    case "plane":
      return (
        <g>
          <path d="M60 60 a16 16 0 0 1 30 -8 a14 14 0 0 1 22 14 h-52 z M220 150 a16 16 0 0 1 30 -8 a14 14 0 0 1 22 14 h-52 z" fill="#fff" opacity=".9" />
          <g transform="rotate(-14 160 105)">
            <path d="M80 105 q0 -14 20 -14 h120 q30 0 40 14 q-10 14 -40 14 h-120 q-20 0 -20 -14 z" fill="#fff" {...S} />
            <path d="M150 92 l-30 -45 h20 l45 45 z M150 118 l-30 45 h20 l45 -45 z M95 92 l-12 -24 h12 l20 24 z" fill="#3b82f6" {...S} />
            {[180, 198, 216].map((x) => (
              <circle key={x} cx={x} cy="103" r="4" fill="#93c5fd" />
            ))}
          </g>
        </g>
      );
    case "letter":
      return (
        <g>
          <rect x="85" y="65" width="150" height="100" rx="6" fill="#fff" {...S} />
          <path d="M85 70 l75 55 l75 -55" fill="none" {...S} />
          <rect x="200" y="75" width="24" height="28" rx="2" fill="#f472b6" {...S} strokeWidth={2} />
          <path d="M160 140 q-14 -12 -7 -20 q7 -6 7 3 q0 -9 7 -3 q7 8 -7 20" fill="#ef4444" />
          <path d="M240 160 l30 -40 l8 6 l-30 40 l-10 4 z" fill="#fbbf24" {...S} strokeWidth={2} />
        </g>
      );
    case "laptop":
      return (
        <g>
          <rect x="95" y="60" width="130" height="85" rx="8" fill="#334155" {...S} />
          <rect x="105" y="70" width="110" height="65" rx="3" fill="#bae6fd" />
          <path d="M115 85 h60 M115 97 h80 M115 109 h45" stroke="#0369a1" strokeWidth="5" strokeLinecap="round" />
          <path d="M75 145 h170 l-12 16 h-146 z" fill="#94a3b8" {...S} />
          <path d="M250 150 v-22 a10 10 0 0 1 20 0 v22 z" fill="#fff" {...S} strokeWidth={2} />
          <path d="M255 118 q-4 -8 2 -14 M264 118 q-4 -8 2 -14" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
      );
    case "garden":
      return (
        <g>
          <path d="M0 150 h320 v50 h-320 z" fill="#8b5e34" />
          {[60, 110, 160, 210, 260].map((x, i) => (
            <g key={x}>
              <path d={`M${x} 150 v-30`} {...S} stroke="#15803d" strokeWidth={4} />
              <ellipse cx={x - 10} cy={128} rx="12" ry="7" fill="#4ade80" {...S} strokeWidth={2} transform={`rotate(-30 ${x - 10} 128)`} />
              <ellipse cx={x + 10} cy={124} rx="12" ry="7" fill="#4ade80" {...S} strokeWidth={2} transform={`rotate(30 ${x + 10} 124)`} />
              {i % 2 === 0 && <circle cx={x} cy={112} r="9" fill="#ef4444" {...S} strokeWidth={2} />}
            </g>
          ))}
          <path d="M230 70 h40 l-6 30 h-28 z" fill="#38bdf8" {...S} />
          <path d="M270 76 q24 6 30 26" fill="none" {...S} />
          <path d="M226 72 l-22 -10" {...S} strokeWidth={5} />
        </g>
      );
  }
}

export default function StoryCover({ cover, id }: { cover: Cover; id: string }) {
  const [a, b] = BG[cover];
  return (
    <svg viewBox="0 0 320 200" className="story-cover" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={`cv-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={a} />
          <stop offset="1" stopColor={b} />
        </linearGradient>
      </defs>
      <rect width="320" height="200" fill={`url(#cv-${id})`} />
      <circle cx="40" cy="170" r="60" fill="#fff" opacity=".18" />
      <circle cx="290" cy="20" r="50" fill="#fff" opacity=".18" />
      <Motif cover={cover} />
    </svg>
  );
}
