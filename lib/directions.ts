/**
 * Directions (18 Dec, the owner: "go straight ahead, the first right or the first left… people will give you directions
 * to your hotel… on the map, you need to learn how to say how to get there"). A small town on a grid: junctions,
 * traffic lights, one roundabout. Routes are made from a seed, told in words, heard back from the learner's own words,
 * and driven, so the words and the map can never disagree. Pure logic: no React, no audio.
 */
export type Dir = "L" | "R";
export type Lang = "es" | "en";
export type DLevel = "beginner" | "intermediate" | "advanced";
export type Cmd =
  | { k: "turn"; n: number; d: Dir }
  | { k: "lights"; n: number; d: Dir }
  | { k: "end"; d: Dir }
  | { k: "round"; exit: number }
  | { k: "arrive"; side: Dir };

export const COLS = 5;
export const ROWS = 4;
export const START = { x: 2, y: 3, h: 0 };
/** Junctions with traffic lights, and the one roundabout. */
export const LIGHTS = new Set(["2,2", "1,1", "3,1", "0,2", "4,2", "3,3", "1,3"]);
export const ROUNDABOUT = "2,1";
const DX = [0, 1, 0, -1];
const DY = [-1, 0, 1, 0];
const key = (x: number, y: number) => `${x},${y}`;
const inGrid = (x: number, y: number) => x >= 0 && y >= 0 && x < COLS && y < ROWS;
const turnH = (h: number, d: Dir | "S") => (d === "R" ? (h + 1) % 4 : d === "L" ? (h + 3) % 4 : h);

export type Pos = { x: number; y: number; h: number };
export type Edge = { x: number; y: number; h: number };
export type Run = { ok: boolean; path: Pos[]; last?: Edge; side?: Dir; why?: string };

/**
 * Drive a list of directions. "Take the 2nd right" means drive to the 2nd junction ahead and turn right there; the last
 * direction ("it's on your right") drives one more block: the place is on that block. Spain drives on the right, so a
 * roundabout's 1st exit is the right; the UK drives on the left, so its 1st exit is the left.
 */
export function drive(cmds: Cmd[], lang: Lang): Run {
  let p: Pos = { ...START };
  const path: Pos[] = [{ ...p }];
  let last: Edge | undefined;
  const step = (): string | null => {
    const nx = p.x + DX[p.h]!;
    const ny = p.y + DY[p.h]!;
    if (!inGrid(nx, ny)) return "off";
    last = { x: p.x, y: p.y, h: p.h };
    p = { x: nx, y: ny, h: p.h };
    path.push({ ...p });
    return null;
  };
  const fail = (why: string): Run => ({ ok: false, path, why });
  let side: Dir | undefined;
  let arrived = false;
  for (const c of cmds) {
    if (arrived) break;
    if (c.k === "turn") {
      for (let i = 0; i < c.n; i++) {
        if (step()) return fail("off");
        if (key(p.x, p.y) === ROUNDABOUT && i < c.n - 1) return fail("roundabout");
      }
      p.h = turnH(p.h, c.d);
      path[path.length - 1] = { ...p };
    } else if (c.k === "lights") {
      let seen = 0;
      while (seen < c.n) {
        if (step()) return fail("off");
        if (LIGHTS.has(key(p.x, p.y))) seen++;
      }
      p.h = turnH(p.h, c.d);
      path[path.length - 1] = { ...p };
    } else if (c.k === "end") {
      while (inGrid(p.x + DX[p.h]!, p.y + DY[p.h]!)) step();
      p.h = turnH(p.h, c.d);
      path[path.length - 1] = { ...p };
    } else if (c.k === "round") {
      while (key(p.x, p.y) !== ROUNDABOUT) if (step()) return fail("no-roundabout");
      const order: (Dir | "S")[] = lang === "es" ? ["R", "S", "L"] : ["L", "S", "R"];
      p.h = turnH(p.h, order[Math.min(2, Math.max(0, c.exit - 1))]!);
      path[path.length - 1] = { ...p };
    } else {
      if (step()) return fail("off");
      side = c.side;
      arrived = true;
    }
  }
  if (!arrived && step()) return fail("off");
  return { ok: true, path, last, side };
}

/** A seeded random, so each exercise is always the same. */
function rng(seed: number) {
  let s = seed * 9301 + 49297;
  return () => ((s = (s * 9301 + 49297) % 233280), s / 233280);
}

export type Place = { icon: string; es: string; en: string };
export const PLACES: Place[] = [
  { icon: "🏨", es: "el hotel", en: "the hotel" },
  { icon: "🚉", es: "la estación", en: "the station" },
  { icon: "💊", es: "la farmacia", en: "the chemist's" },
  { icon: "🏛️", es: "el museo", en: "the museum" },
  { icon: "🛒", es: "el mercado", en: "the market" },
  { icon: "🥖", es: "la panadería", en: "the bakery" },
  { icon: "🏦", es: "el banco", en: "the bank" },
  { icon: "🎬", es: "el cine", en: "the cinema" },
  { icon: "📚", es: "la biblioteca", en: "the library" },
  { icon: "🏥", es: "el hospital", en: "the hospital" },
];

export type Exercise = { id: string; cmds: Cmd[]; place: Place; target: Edge; side: Dir; path: Pos[] };

export const PER_LEVEL = 8;

/** Exercise i of a level: 1–2 turns for beginners, 2–3 with lights and road ends, 3–4 with the roundabout. */
export function exercise(level: DLevel, i: number, lang: Lang): Exercise {
  const r = rng(i * 7 + (level === "beginner" ? 1 : level === "intermediate" ? 101 : 211) + (lang === "en" ? 5000 : 0));
  const pick = <T,>(xs: T[]) => xs[Math.floor(r() * xs.length)]!;
  for (let tries = 0; tries < 500; tries++) {
    const steps = level === "beginner" ? 1 + Math.floor(r() * 2) : level === "intermediate" ? 2 + Math.floor(r() * 2) : 3 + Math.floor(r() * 2);
    const kinds: Cmd["k"][] = level === "beginner" ? ["turn"] : level === "intermediate" ? ["turn", "turn", "lights", "end"] : ["turn", "lights", "end", "round"];
    const cmds: Cmd[] = [];
    let usedRound = false;
    for (let s = 0; s < steps; s++) {
      let k = pick(kinds);
      if (k === "round" && usedRound) k = "turn";
      if (k === "round") usedRound = true;
      const d: Dir = r() < 0.5 ? "L" : "R";
      if (k === "turn") cmds.push({ k, n: 1 + Math.floor(r() * (level === "beginner" ? 2 : 3)), d });
      else if (k === "lights") cmds.push({ k, n: 1 + Math.floor(r() * 2), d });
      else if (k === "end") cmds.push({ k, d });
      else cmds.push({ k: "round", exit: 1 + Math.floor(r() * 3) });
    }
    const side: Dir = r() < 0.5 ? "L" : "R";
    cmds.push({ k: "arrive", side });
    const run = drive(cmds, lang);
    if (!run.ok || !run.last) continue;
    // Every direction has to matter: a "turn" that leaves you where you started, or a route that ends at the start, is no good.
    if (run.path.length < 3) continue;
    const t = run.last;
    if (t.x === START.x && t.y === START.y) continue;
    // No loops: a route that passes the same corner twice (or comes back to the start) isn't one anybody would give.
    const corners = run.path.map((p) => key(p.x, p.y));
    if (new Set(corners).size !== corners.length) continue;
    // Nobody drives through the roundabout unless the directions say so.
    if (!usedRound && run.path.some((p) => key(p.x, p.y) === ROUNDABOUT)) continue;
    return { id: `${level}-${i}`, cmds, place: PLACES[(i + (level === "beginner" ? 0 : level === "intermediate" ? 3 : 6)) % PLACES.length]!, target: t, side, path: run.path };
  }
  throw new Error(`no route for ${level} ${i}`);
}

/** Did a drive end on the right block, going the right way (and, if a side was said, the right side)? */
export function reached(run: Run, ex: Exercise): boolean {
  if (!run.ok || !run.last) return false;
  const l = run.last;
  return l.x === ex.target.x && l.y === ex.target.y && l.h === ex.target.h && (!run.side || run.side === ex.side);
}

const ORD_ES_F = ["", "primera", "segunda", "tercera", "cuarta"];
const ORD_ES_M = ["", "primer", "segundo", "tercer", "cuarto"];
const ORD_EN = ["", "first", "second", "third", "fourth"];
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** The directions in words, the way a local would give them. */
export function describe(ex: Exercise, lang: Lang): string[] {
  return ex.cmds.map((c, i) => {
    if (lang === "es") {
      const d = (x: Dir) => (x === "R" ? "derecha" : "izquierda");
      if (c.k === "turn") return [`Toma la ${ORD_ES_F[c.n]} a la ${d(c.d)}.`, `Coge la ${ORD_ES_F[c.n]} a la ${d(c.d)}.`, `Gira en la ${ORD_ES_F[c.n]} a la ${d(c.d)}.`][i % 3]!;
      if (c.k === "lights") return `En el ${ORD_ES_M[c.n]} semáforo, gira a la ${d(c.d)}.`;
      if (c.k === "end") return `Sigue todo recto hasta el final de la calle y gira a la ${d(c.d)}.`;
      if (c.k === "round") return `Sigue recto hasta la rotonda y coge la ${ORD_ES_F[c.exit]} salida.`;
      return `${cap(ex.place.es)} está a la ${d(c.side)}.`;
    }
    const d = (x: Dir) => (x === "R" ? "right" : "left");
    if (c.k === "turn") return [`Take the ${ORD_EN[c.n]} ${d(c.d)}.`, `Take the ${ORD_EN[c.n]} turning on the ${d(c.d)}.`, `Turn ${d(c.d)} at the ${ORD_EN[c.n]} junction.`][i % 3]!;
    if (c.k === "lights") return `At the ${ORD_EN[c.n]} set of traffic lights, turn ${d(c.d)}.`;
    if (c.k === "end") return `Go straight on to the end of the road and turn ${d(c.d)}.`;
    if (c.k === "round") return `Go straight on to the roundabout and take the ${ORD_EN[c.exit]} exit.`;
    return `${cap(ex.place.en)}'s on your ${d(c.side)}.`;
  });
}

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/(\d)\s*(?:st|nd|rd|th|a|o|ª|º)\b/g, "$1")
    .replace(/[¿¡!?"«»]/g, " ");

function ordinal(t: string, lang: Lang): number | null {
  const m = /\b([1-4])\b/.exec(t);
  if (m) return Number(m[1]);
  const words: [RegExp, number][] =
    lang === "es"
      ? [
          [/\b(primera|primer|primero|siguiente)\b/, 1],
          [/\b(segunda|segundo)\b/, 2],
          [/\b(tercera|tercer|tercero)\b/, 3],
          [/\b(cuarta|cuarto)\b/, 4],
        ]
      : [
          [/\b(first|next)\b/, 1],
          [/\bsecond\b/, 2],
          [/\bthird\b/, 3],
          [/\bfourth\b/, 4],
        ];
  for (const [re, n] of words) if (re.test(t)) return n;
  return null;
}
function side(t: string, lang: Lang): Dir | null {
  if (lang === "es") return /\bderecha\b/.test(t) ? "R" : /\bizquierda\b/.test(t) ? "L" : null;
  return /\bright\b/.test(t) ? "R" : /\bleft\b/.test(t) ? "L" : null;
}

/** Hear the learner's directions: their own words, in any reasonable order of phrases, back into a route. */
export function parse(text: string, lang: Lang): Cmd[] {
  const t = norm(text);
  const parts = t
    .split(lang === "es" ? /[,.;]|\by luego\b|\by despues\b|\bluego\b|\bdespues\b|\bentonces\b|\by\b/ : /[,.;]|\band then\b|\bthen\b|\band\b|\bafter that\b/)
    .map((x) => x.trim())
    .filter(Boolean);
  const out: Cmd[] = [];
  let pendingEnd = false;
  let pendingRound = false;
  let pendingLights = 0;
  for (const p of parts) {
    const n = ordinal(p, lang);
    const d = side(p, lang);
    const isRound = lang === "es" ? /\brotonda\b/.test(p) : /\broundabout\b/.test(p);
    const isExit = lang === "es" ? /\bsalida\b/.test(p) : /\bexit\b/.test(p);
    const isEnd = lang === "es" ? /\b(final|fondo)\b/.test(p) : /\bend of the (road|street)\b|\bthe end\b/.test(p);
    const isLights = lang === "es" ? /\bsemaforo/.test(p) : /\blights?\b|\btraffic light/.test(p);
    const isArrive = lang === "es" ? /\b(esta|queda|tienes|veras|lo tienes|la tienes)\b/.test(p) && !/\bgira|toma|coge\b/.test(p) : /\b(on your|on the|it's|its|is on|you'll see)\b/.test(p) && !/\bturn|take\b/.test(p);
    if (isRound || (isExit && pendingRound)) {
      if (isExit && n) {
        out.push({ k: "round", exit: n });
        pendingRound = false;
      } else pendingRound = true;
      continue;
    }
    if (isExit && n) {
      out.push({ k: "round", exit: n });
      continue;
    }
    if (isEnd) {
      if (d) out.push({ k: "end", d });
      else pendingEnd = true;
      continue;
    }
    if (isLights) {
      if (d) out.push({ k: "lights", n: n ?? 1, d });
      else pendingLights = n ?? 1;
      continue;
    }
    if (!d) continue;
    if (pendingLights) {
      out.push({ k: "lights", n: pendingLights, d });
      pendingLights = 0;
      continue;
    }
    if (isArrive && !n) {
      out.push({ k: "arrive", side: d });
      continue;
    }
    if (pendingEnd) {
      out.push({ k: "end", d });
      pendingEnd = false;
      continue;
    }
    out.push({ k: "turn", n: n ?? 1, d });
  }
  return out;
}

/** One direction as a short chip: "2nd right", "2ª a la derecha". */
export function chip(c: Cmd, lang: Lang): string {
  const es = lang === "es";
  const d = (x: Dir) => (es ? (x === "R" ? "derecha" : "izquierda") : x === "R" ? "right" : "left");
  if (c.k === "turn") return es ? `${c.n}ª a la ${d(c.d)}` : `${ORD_EN[c.n] ?? c.n} ${d(c.d)}`;
  if (c.k === "lights") return es ? `${c.n}º semáforo, ${d(c.d)}` : `${ORD_EN[c.n] ?? c.n} lights, ${d(c.d)}`;
  if (c.k === "end") return es ? `final de la calle, ${d(c.d)}` : `end of the road, ${d(c.d)}`;
  if (c.k === "round") return es ? `rotonda, ${c.exit}ª salida` : `roundabout, ${ORD_EN[c.exit] ?? c.exit} exit`;
  return es ? `a la ${d(c.side)}` : `on your ${d(c.side)}`;
}

/** One move while driving by hand: straight on, or turn and drive a block. Null if the road ends there. */
export function move(p: Pos, m: "S" | Dir): { to: Pos; edge: Edge } | null {
  const h = turnH(p.h, m);
  const nx = p.x + DX[h]!;
  const ny = p.y + DY[h]!;
  if (!inGrid(nx, ny)) return null;
  return { to: { x: nx, y: ny, h }, edge: { x: p.x, y: p.y, h } };
}
export const sameEdge = (a: Edge, b: Edge) => a.x === b.x && a.y === b.y && a.h === b.h;
