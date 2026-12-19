"use client";
/**
 * Directions, Advanced (19 Dec, the owner: "I need it to look exactly like this"): the town seen from a diagonal,
 * like Gemini's picture — an old town of terracotta roofs, a cathedral with spires, a museum, a market hall, a plaza
 * with a fountain, a river and a canal with bridges, and more town out to the edges.
 *
 * Everything here is drawn in the map's own ground coordinates inside the ISO group, so the car, the trail and the
 * routes stay exactly where they were. Height is a nudge along UP (the ground direction that ends up pointing
 * straight up on screen). Drawn once and memoised: nothing here changes while the car drives.
 */
import { memo, type ReactElement } from "react";

/** The 3D map's frame: wide and a little shorter than the flat one. */
export const ISO_H = 344;
export const X = (x: number) => 70 + x * 115;
export const Y = (y: number) => 50 + y * 110;

const TH = Math.PI / 6; // 19 Dec: 30°, so the town you can drive in fills the frame (45° left big empty corners)
const Z = 0.89;
const K = 0.6;
const CX = 300;
const CY = 215;
const A = Z * Math.cos(TH);
const B = -Z * Math.sin(TH);
const C = Z * K * Math.sin(TH);
const D = Z * K * Math.cos(TH);
const OX = 300;
const OY = 172;
const DET = A * D - B * C;
const IA = D / DET;
const IB = -B / DET;
const IC = -C / DET;
const ID = A / DET;
const f = (n: number) => +n.toFixed(4);
/** The whole map's transform (SVG matrix order a b c d e f). */
export const ISO_M = `matrix(${f(A)} ${f(C)} ${f(B)} ${f(D)} ${f(OX - A * CX - B * CY)} ${f(OY - C * CX - D * CY)})`;
/** Put inside a translate() to stand something upright again (labels, pins, lights, trees). */
export const UPRIGHT = `matrix(${f(IA)} ${f(IC)} ${f(IB)} ${f(ID)} 0 0)`;
const UX = -IB;
const UY = -ID;
const scr = (x: number, y: number) => ({ sx: A * (x - CX) + B * (y - CY) + OX, sy: C * (x - CX) + D * (y - CY) + OY });

type P3 = [number, number, number];
const pt = ([x, y, z]: P3) => `${f(x + z * UX)},${f(y + z * UY)}`;
const poly = (ps: P3[]) => ps.map(pt).join(" ");

const ROOFS = ["#c8553d", "#b5482f", "#d9734e", "#a94a33", "#e08e5a", "#c96442", "#bd5a3c"];
const WALLS = ["#e2cca4", "#d8bf95", "#e6d3b0", "#d6bb8e", "#dec6a2", "#d3bd99"]; // 19 Dec: a shade deeper, so pins and labels stand out
const shade = (hex: string, k: number) => {
  const n = parseInt(hex.slice(1), 16);
  const c = (v: number) => Math.max(0, Math.min(255, Math.round(v * k)));
  return `rgb(${c(n >> 16)},${c((n >> 8) & 255)},${c(n & 255)})`;
};

type Item = { depth: number; el: ReactElement };
/** How near the viewer a ground point is (bigger = nearer, drawn later). */
const dep = (x: number, y: number) => Math.sin(TH) * x + Math.cos(TH) * y;

/** A house or hall: walls (the two sides that face you), a pitched roof, rows of windows. */
function house(key: string, x0: number, y0: number, x1: number, y1: number, h: number, wall: string, roof: string, r = 8, win = true): Item {
  const alongX = x1 - x0 >= y1 - y0;
  const xc = (x0 + x1) / 2;
  const yc = (y0 + y1) / 2;
  const top = h + r;
  const el = (
    <g key={key}>
      <polygon points={poly([[x0, y1, 0], [x1, y1, 0], [x1, y1, h], [x0, y1, h]])} fill={wall} />
      <polygon points={poly([[x1, y0, 0], [x1, y1, 0], [x1, y1, h], [x1, y0, h]])} fill={shade(wall, 0.8)} />
      {win &&
        [0.35, 0.7].filter((k) => h * k > 6).map((k) => (
          <g key={k}>
            <polyline points={poly([[x0 + 3, y1, h * k], [x1 - 3, y1, h * k]])} stroke="#5d7894" strokeWidth="3" strokeDasharray="2.5 4" fill="none" />
            <polyline points={poly([[x1, y0 + 3, h * k], [x1, y1 - 3, h * k]])} stroke="#4a6077" strokeWidth="3" strokeDasharray="2.5 4" fill="none" />
          </g>
        ))}
      {alongX ? (
        <>
          <polygon points={poly([[x0, y0, h], [x1, y0, h], [x1, yc, top], [x0, yc, top]])} fill={shade(roof, 0.78)} />
          <polygon points={poly([[x0, y1, h], [x1, y1, h], [x1, yc, top], [x0, yc, top]])} fill={roof} />
          <polygon points={poly([[x1, y0, h], [x1, y1, h], [x1, yc, top]])} fill={shade(wall, 0.72)} />
          <polyline points={poly([[x0, yc, top], [x1, yc, top]])} stroke={shade(roof, 0.6)} strokeWidth="1.2" />
        </>
      ) : (
        <>
          <polygon points={poly([[x0, y0, h], [x0, y1, h], [xc, y1, top], [xc, y0, top]])} fill={shade(roof, 0.78)} />
          <polygon points={poly([[x1, y0, h], [x1, y1, h], [xc, y1, top], [xc, y0, top]])} fill={roof} />
          <polygon points={poly([[x0, y1, h], [x1, y1, h], [xc, y1, top]])} fill={shade(wall, 0.9)} />
          <polyline points={poly([[xc, y0, top], [xc, y1, top]])} stroke={shade(roof, 0.6)} strokeWidth="1.2" />
        </>
      )}
    </g>
  );
  return { depth: dep(x1, y1), el };
}

/** A spire: a square tower and a pointed roof. */
function tower(key: string, x: number, y: number, s: number, h: number, spire: number, stone: string): Item {
  const x0 = x - s / 2, x1 = x + s / 2, y0 = y - s / 2, y1 = y + s / 2;
  const apex: P3 = [x, y, h + spire];
  return {
    depth: dep(x1, y1) + 0.5,
    el: (
      <g key={key}>
        <polygon points={poly([[x0, y1, 0], [x1, y1, 0], [x1, y1, h], [x0, y1, h]])} fill={stone} />
        <polygon points={poly([[x1, y0, 0], [x1, y1, 0], [x1, y1, h], [x1, y0, h]])} fill={shade(stone, 0.8)} />
        <polyline points={poly([[x, y1, h * 0.55], [x, y1, h * 0.8]])} stroke="#5b4a35" strokeWidth="3" />
        <polygon points={poly([[x0, y0, h], [x1, y0, h], apex])} fill="#6f8296" />
        <polygon points={poly([[x0, y1, h], [x1, y1, h], apex])} fill="#a9bccd" stroke="#e8eef4" strokeWidth=".6" />
        <polygon points={poly([[x1, y0, h], [x1, y1, h], apex])} fill="#8599ad" stroke="#e8eef4" strokeWidth=".6" />
        <polyline points={poly([[x, y, h + spire], [x, y, h + spire + 7]])} stroke="#e9c46a" strokeWidth="2" />
        <g transform={`translate(${pt([x, y, h + spire + 5]).replace(",", " ")}) ${UPRIGHT}`}><rect x="-3" y="-1" width="6" height="1.8" fill="#e9c46a" /></g>
      </g>
    ),
  };
}

function tree(key: string, x: number, y: number, s = 1): Item {
  return {
    depth: dep(x, y),
    el: (
      <g key={key} transform={`translate(${f(x)} ${f(y)}) ${UPRIGHT}`}>
        <ellipse cx="2" cy="1" rx={6 * s} ry={2.5 * s} fill="#000" opacity=".18" />
        <rect x="-1" y={-7 * s} width="2" height={7 * s} fill="#6b4f35" />
        <circle cy={-11 * s} r={6.5 * s} fill="#3f8f3a" />
        <circle cx={-2 * s} cy={-13 * s} r={3 * s} fill="#6fbf5a" />
      </g>
    ),
  };
}

export type Theme = "old" | "modern";
const MOD = ["#f28482", "#7fb3d5", "#84c69b", "#f6bd60", "#b39ddb", "#f4a261", "#e5989b", "#6fa8dc", "#9ccc65"];

/** A modern block of flats or offices: flat roof, rows of windows, a shop awning on the ground floor. */
function tower3d(key: string, x0: number, y0: number, x1: number, y1: number, h: number, col: string, awning: string): Item {
  const rows: number[] = [];
  for (let z = 11; z < h - 3; z += 7) rows.push(z);
  const u1 = x0 + (x1 - x0) * 0.25, u2 = y0 + (y1 - y0) * 0.3;
  return {
    depth: dep(x1, y1),
    el: (
      <g key={key}>
        <polygon points={poly([[x0, y1, 0], [x1, y1, 0], [x1, y1, h], [x0, y1, h]])} fill={col} />
        <polygon points={poly([[x1, y0, 0], [x1, y1, 0], [x1, y1, h], [x1, y0, h]])} fill={shade(col, 0.78)} />
        {rows.map((z) => (
          <g key={z}>
            <polyline points={poly([[x0 + 3, y1, z], [x1 - 3, y1, z]])} stroke="#e8f4fb" strokeWidth="3.4" strokeDasharray="3.5 3" fill="none" />
            <polyline points={poly([[x1, y0 + 3, z], [x1, y1 - 3, z]])} stroke="#c9dde8" strokeWidth="3.4" strokeDasharray="3.5 3" fill="none" />
          </g>
        ))}
        <polygon points={poly([[x0, y1, 4], [x1, y1, 4], [x1, y1 + 4, 7], [x0, y1 + 4, 7]])} fill={awning} />
        <polygon points={poly([[x0, y0, h], [x1, y0, h], [x1, y1, h], [x0, y1, h]])} fill={shade(col, 1.12)} stroke={shade(col, 0.7)} strokeWidth="1.5" />
        <polygon points={poly([[u1, u2, h], [u1 + 8, u2, h], [u1 + 8, u2 + 6, h + 4], [u1, u2 + 6, h + 4]])} fill="#cbd5e1" />
      </g>
    ),
  };
}

function lamp(key: string, x: number, y: number): Item {
  return {
    depth: dep(x, y),
    el: (
      <g key={key} transform={`translate(${f(x)} ${f(y)}) ${UPRIGHT}`}>
        <rect x="-.8" y="-14" width="1.6" height="14" fill="#475569" />
        <circle cy="-15" r="2.2" fill="#fde68a" />
      </g>
    ),
  };
}

const SPECIALS: Record<Theme, Record<string, string>> = {
  old: { "2,2": "cathedral", "4,1": "museum", "1,2": "market", "3,1": "plaza", "2,3": "park" },
  // Intermediate (19 Dec, the owner's second picture): a modern town — a park with a fountain, a bank, a station.
  modern: { "3,1": "plaza", "2,3": "park", "4,1": "museum", "3,-1": "station", "-1,1": "park", "6,3": "park" },
};
let SPECIAL = SPECIALS.old;
const RIVER_ROW = 4; // the band below avenida del Mar / Park Lane
const CANAL_COL = 6; // a canal down the east side
const isPark = (i: number, j: number) => SPECIAL === SPECIALS.modern ? SPECIAL[`${i},${j}`] === "park" : SPECIAL[`${i},${j}`] === "park" || (i < 0 && j < 0 && (i + j) % 3 === 0) || (i === 0 && j === 0);

function blockBox(i: number, j: number) {
  return { x0: X(i - 1) + 18, x1: X(i) - 18, y0: Y(j - 1) + 18, y1: Y(j) - 18 };
}

/** Which blocks are worth drawing: the ones that land on screen. */
function visible(i: number, j: number) {
  const b = blockBox(i, j);
  const { sx, sy } = scr((b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2);
  return sx > -70 && sx < 670 && sy > -60 && sy < 520;
}

/** Ground: road surface everywhere, pavements, parks, the plaza, the river and the canal with bridges. Drawn before the roads. */
export const IsoGround = memo(function IsoGround({ theme }: { theme: Theme }) {
  SPECIAL = SPECIALS[theme];
  if (theme === "modern") return <ModernGround />;
  const out: ReactElement[] = [<rect key="bg" x="-700" y="-700" width="2000" height="1800" fill="#8a8f99" />];
  for (let i = -4; i <= 10; i++)
    for (let j = -4; j <= 9; j++) {
      if (!visible(i, j)) continue;
      const b = blockBox(i, j);
      if (j === RIVER_ROW || i === CANAL_COL) continue;
      const kind = SPECIAL[`${i},${j}`];
      const fill = kind === "plaza" ? "#e6dcc6" : isPark(i, j) ? "#7cb867" : "#cfc2a4";
      out.push(<rect key={`g${i},${j}`} x={b.x0 - 4} y={b.y0 - 4} width={b.x1 - b.x0 + 8} height={b.y1 - b.y0 + 8} rx="5" fill="#d8ccb2" />);
      out.push(<rect key={`p${i},${j}`} x={b.x0} y={b.y0} width={b.x1 - b.x0} height={b.y1 - b.y0} rx="4" fill={fill} />);
      if (kind === "plaza") {
        const cx = (b.x0 + b.x1) / 2, cy = (b.y0 + b.y1) / 2;
        out.push(<circle key="pl1" cx={cx} cy={cy} r="20" fill="#b7a98a" />, <circle key="pl2" cx={cx} cy={cy} r="16" fill="#7cc4e4" />, <circle key="pl3" cx={cx} cy={cy} r="5" fill="#cfc2a4" />);
      }
    }
  // The river, with stone banks, and bridges where the streets carry on.
  const ry0 = Y(RIVER_ROW - 1) + 14, ry1 = Y(RIVER_ROW) - 14;
  out.push(<rect key="rbank" x="-700" y={ry0 - 5} width="2000" height={ry1 - ry0 + 10} fill="#b8aa8c" />, <rect key="river" x="-700" y={ry0} width="2000" height={ry1 - ry0} fill="#5aa9cf" />);
  for (let k = 0; k < 9; k++) out.push(<path key={`w${k}`} d={`M${-200 + k * 110} ${ry0 + 12 + (k % 3) * 14} q12 -4 24 0 t24 0`} stroke="#d7eef8" strokeWidth="2" fill="none" opacity=".8" />);
  // The canal down the east side.
  const cx0 = X(CANAL_COL - 1) + 14, cx1 = X(CANAL_COL) - 14;
  out.push(<rect key="cbank" x={cx0 - 5} y="-700" width={cx1 - cx0 + 10} height="2000" fill="#b8aa8c" />, <rect key="canal" x={cx0} y="-700" width={cx1 - cx0} height="2000" fill="#5aa9cf" />);
  // Bridges: each street that crosses the water.
  for (let c = -3; c <= 8; c++) out.push(<g key={`rb${c}`}><rect x={X(c) - 15} y={ry0 - 6} width="30" height={ry1 - ry0 + 12} fill="#9b8e74" /><rect x={X(c) - 12} y={ry0 - 6} width="24" height={ry1 - ry0 + 12} fill="#a7a9ad" /></g>);
  for (let r = -3; r <= 8; r++) out.push(<g key={`cb${r}`}><rect x={cx0 - 6} y={Y(r) - 15} width={cx1 - cx0 + 12} height="30" fill="#9b8e74" /><rect x={cx0 - 6} y={Y(r) - 12} width={cx1 - cx0 + 12} height="24" fill="#a7a9ad" /></g>);
  // Boats.
  out.push(
    <g key="b1" transform={`translate(${X(1) + 50} ${ry0 + 26})`}><ellipse rx="16" ry="6" fill="#fff" stroke="#334155" strokeWidth="1.2" /><rect x="-6" y="-4" width="10" height="6" fill="#e76f51" /></g>,
    <g key="b2" transform={`translate(${cx0 + 20} ${Y(1) + 50})`}><ellipse rx="6" ry="15" fill="#fff" stroke="#334155" strokeWidth="1.2" /><rect x="-3" y="-5" width="6" height="9" fill="#2a9d8f" /></g>,
  );
  return <g>{out}</g>;
});

/** Everything that stands up, nearest drawn last. Drawn after the roads, before the labels and the car. */
export const IsoCity = memo(function IsoCity({ theme }: { theme: Theme }) {
  SPECIAL = SPECIALS[theme];
  if (theme === "modern") return <ModernCity />;
  const items: Item[] = [];
  for (let i = -4; i <= 10; i++)
    for (let j = -4; j <= 9; j++) {
      if (!visible(i, j) || j === RIVER_ROW || i === CANAL_COL) continue;
      const { x0, x1, y0, y1 } = blockBox(i, j);
      const kind = SPECIAL[`${i},${j}`];
      const seed = Math.abs(i * 7 + j * 13 + 50);
      const w = x1 - x0, d = y1 - y0;
      if (kind === "plaza" || isPark(i, j)) {
        const spots = kind === "plaza" ? [[0.12, 0.15], [0.88, 0.15], [0.12, 0.85], [0.88, 0.85]] : [[0.2, 0.25], [0.7, 0.2], [0.45, 0.55], [0.85, 0.6], [0.25, 0.8], [0.65, 0.85]];
        spots.forEach(([fx, fy], k) => items.push(tree(`t${i},${j},${k}`, x0 + w * fx!, y0 + d * fy!, kind === "plaza" ? 0.8 : 1)));
        if (kind === "plaza")
          items.push({ depth: dep(x0 + w / 2, y0 + d / 2), el: <g key="spray" transform={`translate(${x0 + w / 2} ${y0 + d / 2}) ${UPRIGHT}`}><rect x="-2" y="-14" width="4" height="14" fill="#cfc2a4" /><circle cy="-16" r="4" fill="#bfe3f4" className="dg-fountain" /></g> });
        continue;
      }
      if (kind === "cathedral") {
        const stone = "#d8c7a3";
        items.push(house("nave", x0 + 2, y0 + 20, x1 - 14, y1 - 20, 34, stone, "#5b6b7a", 18, false));
        items.push(house("transept", x0 + w / 2 - 16, y0 + 2, x0 + w / 2 + 4, y1 - 2, 30, stone, "#56677a", 14, false));
        items.push(tower("crossing", x0 + w / 2 - 6, y0 + d / 2, 10, 50, 26, "#cdb88f"));
        items.push(tower("tw1", x1 - 9, y0 + 15, 16, 60, 40, "#d4bf95"));
        items.push(tower("tw2", x1 - 9, y1 - 15, 16, 60, 40, "#d4bf95"));
        items.push({ depth: dep(x1, y1) + 2, el: <circle key="rose" cx={f(x1 - 1 + 44 * UX)} cy={f(y0 + d / 2 + 44 * UY)} r="5" fill="#9cc3e6" stroke="#7a6a50" strokeWidth="1.5" /> });
        continue;
      }
      if (kind === "museum") {
        items.push(house("mus", x0 + 6, y0 + 6, x1 - 6, y1 - 10, 22, "#efe6d2", "#6d8f7e", 7, false));
        items.push({
          depth: dep(x1, y1) + 1,
          el: (
            <g key="cols">
              {Array.from({ length: 8 }, (_, k) => {
                const cx = x0 + 9 + k * ((w - 18) / 7);
                return <polyline key={k} points={poly([[cx, y1 - 5, 0], [cx, y1 - 5, 18]])} stroke="#fbf6ea" strokeWidth="3.5" />;
              })}
              <polygon points={poly([[x0 + 5, y1 - 5, 18], [x1 - 5, y1 - 5, 18], [x1 - 5, y1 - 5, 22], [x0 + 5, y1 - 5, 22]])} fill="#f3ecdc" />
              <polygon points={poly([[x0 + w * 0.25, y1 - 5, 22], [x0 + w * 0.75, y1 - 5, 22], [x0 + w / 2, y1 - 5, 32]])} fill="#e9dfc8" stroke="#b7a98a" strokeWidth=".8" />
            </g>
          ),
        });
        continue;
      }
      if (kind === "market") {
        items.push(house("mk", x0 + 4, y0 + 8, x1 - 4, y1 - 8, 14, "#a3543b", "#a9cbdc", 12));
        continue;
      }
      // Ordinary block: a row of houses along the north side and one along the south, a courtyard between.
      const n = Math.max(2, Math.round(w / 22));
      const hw = w / n;
      const depth = d * 0.42;
      for (const side of [0, 1])
        for (let k = 0; k < n; k++) {
          const s = seed + k * 3 + side * 11;
          const hx0 = x0 + k * hw + 0.5, hx1 = x0 + (k + 1) * hw - 0.5;
          const hy0 = side ? y1 - depth : y0, hy1 = side ? y1 : y0 + depth;
          const hgt = 15 + (s % 5) * 4 + (i >= 0 && i <= 5 && j >= 0 && j <= 4 ? 0 : 2);
          items.push(house(`h${i},${j},${side},${k}`, hx0, hy0, hx1, hy1, hgt, WALLS[s % WALLS.length]!, ROOFS[(s * 5) % ROOFS.length]!, 7));
        }
      if (seed % 3 === 0) items.push(tree(`ct${i},${j}`, x0 + w / 2, y0 + d / 2, 0.8));
    }
  items.sort((a, b) => a.depth - b.depth);
  return <g>{items.map((it) => it.el)}</g>;
});

const RAIL_ROW = 0;
const SEA_ROW = 4;

function ModernGround() {
  const out: ReactElement[] = [<rect key="bg" x="-700" y="-700" width="2000" height="1800" fill="#7d8492" />];
  for (let i = -4; i <= 10; i++)
    for (let j = -4; j <= 9; j++) {
      if (!visible(i, j) || j >= SEA_ROW || j === RAIL_ROW) continue;
      const b = blockBox(i, j);
      const kind = SPECIAL[`${i},${j}`];
      out.push(<rect key={`g${i},${j}`} x={b.x0 - 4} y={b.y0 - 4} width={b.x1 - b.x0 + 8} height={b.y1 - b.y0 + 8} rx="5" fill="#d9dde3" />);
      out.push(<rect key={`p${i},${j}`} x={b.x0} y={b.y0} width={b.x1 - b.x0} height={b.y1 - b.y0} rx="4" fill={kind === "plaza" || kind === "park" ? "#86c96a" : "#c9ced6"} />);
      if (kind === "plaza") {
        const cx = (b.x0 + b.x1) / 2, cy = (b.y0 + b.y1) / 2;
        out.push(
          <path key="pp1" d={`M${b.x0} ${cy} H${b.x1} M${cx} ${b.y0} V${b.y1}`} stroke="#e9dcc2" strokeWidth="7" />,
          <circle key="pp2" cx={cx} cy={cy} r="17" fill="#e9dcc2" />,
          <circle key="pp3" cx={cx} cy={cy} r="12" fill="#7cc4e4" stroke="#b9c2cc" strokeWidth="2" />,
        );
      }
      if (kind === "park") out.push(<path key={`pk${i},${j}`} d={`M${b.x0 + 6} ${b.y1 - 8} Q${(b.x0 + b.x1) / 2} ${(b.y0 + b.y1) / 2} ${b.x1 - 6} ${b.y0 + 8}`} stroke="#e9dcc2" strokeWidth="5" fill="none" />);
    }
  // The railway: two tracks on gravel, sleepers.
  const r0 = Y(RAIL_ROW - 1) + 22, r1 = Y(RAIL_ROW) - 22;
  out.push(<rect key="ballast" x="-700" y={r0} width="2000" height={r1 - r0} fill="#a39e93" />);
  for (const ty of [r0 + 12, r1 - 12]) {
    out.push(<path key={`sl${ty}`} d={`M-700 ${ty} H1300`} stroke="#6b5b4b" strokeWidth="9" strokeDasharray="2 5" />);
    out.push(<path key={`ra${ty}a`} d={`M-700 ${ty - 3} H1300 M-700 ${ty + 3} H1300`} stroke="#4b5563" strokeWidth="1.4" />);
  }
  // The beach and the sea.
  const sy = Y(SEA_ROW - 1) + 16;
  out.push(<rect key="sand" x="-700" y={sy} width="2000" height="40" fill="#f1dca7" />, <rect key="sea" x="-700" y={sy + 34} width="2000" height="1000" fill="#5fb3d9" />);
  for (let k = 0; k < 10; k++) out.push(<path key={`wv${k}`} d={`M${-250 + k * 105} ${sy + 48 + (k % 3) * 16} q12 -4 24 0 t24 0`} stroke="#e0f2fe" strokeWidth="2" fill="none" opacity=".85" />);
  out.push(<rect key="hedge" x={X(0) - 50} y={sy + 6} width="60" height="7" rx="3" fill="#4d9a3a" />);
  return <g>{out}</g>;
}

function ModernCity() {
  const items: Item[] = [];
  for (let i = -4; i <= 10; i++)
    for (let j = -4; j <= 9; j++) {
      if (!visible(i, j) || j >= SEA_ROW) continue;
      const { x0, x1, y0, y1 } = blockBox(i, j);
      const kind = SPECIAL[`${i},${j}`];
      const seed = Math.abs(i * 7 + j * 13 + 50);
      const w = x1 - x0, d = y1 - y0;
      if (j === RAIL_ROW) continue;
      // lamps on the pavement corners
      items.push(lamp(`l${i},${j}`, x1 + 2, y1 + 2));
      if (kind === "plaza" || kind === "park") {
        const spots = [[0.15, 0.18], [0.85, 0.18], [0.15, 0.82], [0.85, 0.82], [0.32, 0.5], [0.68, 0.5], [0.5, 0.2]];
        spots.forEach(([fx, fy], k) => items.push(tree(`t${i},${j},${k}`, x0 + w * fx!, y0 + d * fy!, 0.9)));
        if (kind === "plaza") items.push({ depth: dep(x0 + w / 2, y0 + d / 2), el: <g key={`sp${i}${j}`} transform={`translate(${x0 + w / 2} ${y0 + d / 2}) ${UPRIGHT}`}><rect x="-2" y="-12" width="4" height="12" fill="#e2e8f0" /><circle cy="-14" r="4" fill="#bfe3f4" className="dg-fountain" /></g> });
        continue;
      }
      if (kind === "museum") {
        // the bank: stone columns and a green roof
        items.push(house("bank", x0 + 8, y0 + 8, x1 - 8, y1 - 12, 22, "#eef0f2", "#3f8f7a", 7, false));
        items.push({
          depth: dep(x1, y1) + 1,
          el: (
            <g key="bcols">
              {Array.from({ length: 6 }, (_, k) => {
                const cx = x0 + 11 + k * ((w - 22) / 5);
                return <polyline key={k} points={poly([[cx, y1 - 7, 0], [cx, y1 - 7, 17]])} stroke="#ffffff" strokeWidth="3.5" />;
              })}
              <polygon points={poly([[x0 + w * 0.2, y1 - 7, 19], [x0 + w * 0.8, y1 - 7, 19], [x0 + w / 2, y1 - 7, 28]])} fill="#f3f4f6" stroke="#a8b0ba" strokeWidth=".8" />
            </g>
          ),
        });
        continue;
      }
      if (kind === "station") {
        items.push(house("stn", x0 + 6, y0 + 10, x1 - 6, y1 - 8, 20, "#b45f45", "#475569", 12));
        items.push({ depth: dep(x1, y1) + 1, el: <g key="clock" transform={`translate(${f(x0 + w / 2 + 26 * UX)} ${f(y1 - 8 + 26 * UY)}) ${UPRIGHT}`}><circle r="5" fill="#fff" stroke="#334155" strokeWidth="1.5" /><path d="M0 -3 V0 H2.5" stroke="#334155" strokeWidth="1" fill="none" /></g> });
        continue;
      }
      // One, two or four buildings on the block.
      const layout = seed % 3;
      const parts: [number, number, number, number][] =
        layout === 0
          ? [[x0 + 4, y0 + 4, x1 - 4, y1 - 4]]
          : layout === 1
            ? [[x0 + 3, y0 + 4, x0 + w / 2 - 3, y1 - 4], [x0 + w / 2 + 3, y0 + 4, x1 - 3, y1 - 4]]
            : [[x0 + 3, y0 + 3, x0 + w / 2 - 3, y0 + d / 2 - 3], [x0 + w / 2 + 3, y0 + 3, x1 - 3, y0 + d / 2 - 3], [x0 + 3, y0 + d / 2 + 3, x0 + w / 2 - 3, y1 - 3], [x0 + w / 2 + 3, y0 + d / 2 + 3, x1 - 3, y1 - 3]];
      parts.forEach(([a, b, c, e], k) => {
        const s2 = seed + k * 5;
        items.push(tower3d(`m${i},${j},${k}`, a, b, c, e, 13 + (s2 % 4) * 5, MOD[s2 % MOD.length]!, MOD[(s2 + 4) % MOD.length]!));
      });
      items.push(tree(`mt${i},${j}`, x0 - 2, y1 + 1, 0.7));
    }
  // A train at the platform.
  const ty = Y(RAIL_ROW - 1) + 34;
  [0, 1, 2].forEach((k) => {
    const a = X(2) + 30 + k * 44;
    items.push({
      depth: dep(a + 40, ty + 6),
      el: (
        <g key={`car${k}`}>
          <polygon points={poly([[a, ty + 6, 0], [a + 40, ty + 6, 0], [a + 40, ty + 6, 10], [a, ty + 6, 10]])} fill="#f8fafc" />
          <polygon points={poly([[a + 40, ty - 6, 0], [a + 40, ty + 6, 0], [a + 40, ty + 6, 10], [a + 40, ty - 6, 10]])} fill="#cbd5e1" />
          <polyline points={poly([[a + 3, ty + 6, 6], [a + 37, ty + 6, 6]])} stroke="#3b82f6" strokeWidth="3" strokeDasharray="5 2" />
          <polygon points={poly([[a, ty - 6, 10], [a + 40, ty - 6, 10], [a + 40, ty + 6, 10], [a, ty + 6, 10]])} fill="#e2e8f0" />
        </g>
      ),
    });
  });
  items.sort((p, q) => p.depth - q.depth);
  return <g>{items.map((it) => it.el)}</g>;
}
