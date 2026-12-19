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
  | { k: "mark"; m: number; d: Dir | "S" }
  | { k: "street"; s: string; d: Dir }
  | { k: "arrive"; side: Dir }
  | { k: "cross"; b: Shortcut };

/** Walking only (19 Dec): the two blocks a pedestrian can cut straight across, corner to opposite corner. */
export type Shortcut = "plaza" | "park";
export const SHORTCUTS: Record<Shortcut, { x0: number; y0: number; es: string; en: string }> = {
  plaza: { x0: 2, y0: 0, es: "la plaza", en: "the square" }, // the block between corners (2,0) and (3,1)
  park: { x0: 1, y0: 2, es: "el parque", en: "the park" }, // between (1,2) and (2,3)
};
/** On foot, a street market closes this block of calle del Prado / Queen Street (cars aren't stopped by it). */
export const MARKET = { a: "1,1", b: "1,2" };
const marketBlocked = (x1: number, y1: number, x2: number, y2: number) => {
  const a = `${x1},${y1}`;
  const b = `${x2},${y2}`;
  return (a === MARKET.a && b === MARKET.b) || (a === MARKET.b && b === MARKET.a);
};
/** Facing after a diagonal: keep the way you were going if it's one of the two, else the other one. */
export function diagH(prevH: number, dx: number, dy: number): number {
  const hx = dx > 0 ? 1 : 3;
  const hy = dy > 0 ? 2 : 0;
  if (prevH === hx || prevH === hy) return prevH;
  return prevH === (hx + 2) % 4 ? hy : hx;
}
/** The opposite corner of a shortcut block, if (x, y) is one of its corners. */
export function acrossFrom(b: Shortcut, x: number, y: number): { x: number; y: number } | null {
  const { x0, y0 } = SHORTCUTS[b];
  if ((x !== x0 && x !== x0 + 1) || (y !== y0 && y !== y0 + 1)) return null;
  return { x: x === x0 ? x0 + 1 : x0, y: y === y0 ? y0 + 1 : y0 };
}

export const COLS = 5;
export const ROWS = 4;
export const START = { x: 2, y: 3, h: 0 };
/** Junctions with traffic lights, and the one roundabout. */
export const LIGHTS = new Set(["2,2", "1,1", "3,1", "0,2", "4,2", "3,3", "1,3"]);
export const ROUNDABOUT = "2,1";
/** Roadworks (18 Dec, the review: "roadworks… avoid_roadworks"): this block of calle Alcalá / Bridge Street is closed
 * from Intermediate up. Routes go round it; driving into it stops the car. */
export const WORKS = { a: "3,1", b: "3,2" };
export const blocked = (x1: number, y1: number, x2: number, y2: number) => {
  const a = `${x1},${y1}`;
  const b = `${x2},${y2}`;
  return (a === WORKS.a && b === WORKS.b) || (a === WORKS.b && b === WORKS.a);
};

/** Landmarks on corners (18 Dec, the review: "landmark kit + street labels"): "when you get to the church, turn right". */
export type Landmark = { at: string; icon: string; es: string; en: string; adv?: boolean; tag?: [number, number] };
export const LANDMARKS: Landmark[] = [
  { at: "1,2", icon: "⛪", es: "la iglesia", en: "the church" },
  { at: "3,2", icon: "⛽", es: "la gasolinera", en: "the petrol station" },
  { at: "1,0", icon: "🏫", es: "el colegio", en: "the school" },
  { at: "3,0", icon: "📮", es: "correos", en: "the post office" },
  { at: "0,1", icon: "⛲", es: "la fuente", en: "the fountain" },
  { at: "4,1", icon: "🛍️", es: "el supermercado", en: "the supermarket" },
  // Advanced only (19 Dec, the review: "the big city has only six names"): the old town's big buildings are corners
  // you can steer by too. Names kept apart from PLACES, so a tag never shares a name with the place you're going to.
  { at: "2,2", icon: "⛪", es: "la catedral", en: "the cathedral", adv: true },
  { at: "4,0", icon: "🏛", es: "el ayuntamiento", en: "the town hall", adv: true },
  { at: "2,0", icon: "🌳", es: "la plaza", en: "the square", adv: true },
  { at: "0,2", icon: "🏊", es: "la piscina", en: "the swimming pool", adv: true },
  { at: "4,3", icon: "🌉", es: "el puente", en: "the bridge", adv: true },
  // 19 Dec (the owner's spec: "16+ destinations, no unmarked dead zones"): every free corner has a name now.
  { at: "0,0", icon: "🚓", es: "la comisaría", en: "the police station", adv: true },
  { at: "1,1", icon: "🎭", es: "el teatro", en: "the theatre", adv: true },
  { at: "3,1", icon: "☕", es: "la cafetería", en: "the café", adv: true },
  { at: "4,2", icon: "🏟️", es: "el polideportivo", en: "the sports centre", adv: true },
  { at: "0,3", icon: "🌁", es: "el puente viejo", en: "the old bridge", adv: true, tag: [18, 34] },
  { at: "1,3", icon: "🕰️", es: "la torre del reloj", en: "the clock tower", adv: true },
  { at: "3,3", icon: "🍦", es: "la heladería", en: "the ice-cream shop", adv: true },
  // 19 Dec (the owner: "the right side has nothing"): across the road from each corner on the edge of town.
  { at: "4,0", icon: "🏰", es: "el castillo", en: "the castle", adv: true, tag: [30, 30] },
  { at: "4,1", icon: "🏟", es: "el estadio", en: "the stadium", adv: true, tag: [34, 28] },
  { at: "4,2", icon: "🎓", es: "la universidad", en: "the university", adv: true, tag: [34, 26] },
  { at: "1,3", icon: "🐠", es: "el acuario", en: "the aquarium", adv: true, tag: [40, 98] },
  { at: "0,0", icon: "🔭", es: "el mirador", en: "the viewpoint", adv: true, tag: [50, -36] },
  { at: "1,0", icon: "🎻", es: "el auditorio", en: "the concert hall", adv: true, tag: [40, -52] },
  { at: "2,0", icon: "👑", es: "el palacio", en: "the palace", adv: true, tag: [40, -52] },
  { at: "3,0", icon: "🔔", es: "el convento", en: "the convent", adv: true, tag: [40, -52] },
];
/** How many landmarks a level steers by: the first six everywhere, all of them in Advanced. */
export const marksFor = (level: DLevel) => (level === "advanced" ? LANDMARKS.length : LANDMARKS.filter((l) => !l.adv).length);
/** An errand (Advanced): the route has to go past this landmark on the way. */
export const passes = (path: { x: number; y: number }[], via?: number) => via === undefined || path.some((p) => `${p.x},${p.y}` === LANDMARKS[via]?.at);
/** Street names: r0–r3 run across, c0–c4 run up and down. */
export const STREETS: Record<Lang, Record<string, string>> = {
  es: { r0: "la calle Mayor", r1: "la calle del Sol", r2: "la calle Real", r3: "la avenida del Mar", c0: "la calle Goya", c1: "la calle del Prado", c2: "la calle Toledo", c3: "la calle Alcalá", c4: "la calle Atocha" },
  en: { r0: "High Street", r1: "Church Road", r2: "Station Road", r3: "Park Lane", c0: "King Street", c1: "Queen Street", c2: "Mill Lane", c3: "Bridge Street", c4: "Green Lane" },
};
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
export function drive(cmds: Cmd[], lang: Lang, works = false, o: { from?: Pos; errand?: boolean; here?: boolean; walk?: boolean } = {}): Run {
  let p: Pos = { ...(o.from ?? START) };
  const path: Pos[] = [{ ...p }];
  let last: Edge | undefined;
  const step = (): string | null => {
    const nx = p.x + DX[p.h]!;
    const ny = p.y + DY[p.h]!;
    if (!inGrid(nx, ny)) return "off";
    if (works && !o.walk && blocked(p.x, p.y, nx, ny)) return "works";
    if (works && o.walk && marketBlocked(p.x, p.y, nx, ny)) return "market";
    last = { x: p.x, y: p.y, h: p.h };
    p = { x: nx, y: ny, h: p.h };
    path.push({ ...p });
    return null;
  };
  const fail = (why: string): Run => ({ ok: false, path, why });
  let side: Dir | undefined;
  let arrived = false;
  // Stopped at a junction (an errand leg's start, or just across a shortcut), "turn right" turns right here.
  let here = !!o.here;
  for (const c of cmds) {
    if (arrived) break;
    const wasHere = here;
    here = false;
    if (c.k === "cross") {
      if (!o.walk) return fail("walk-only");
      let to = acrossFrom(c.b, p.x, p.y);
      // "Cruza la plaza" from along the street: walk on to the square's corner first.
      for (let k = 0; !to && k < 4; k++) {
        const w = step();
        if (w) return fail(w);
        to = acrossFrom(c.b, p.x, p.y);
      }
      if (!to) return fail("no-shortcut");
      p = { x: to.x, y: to.y, h: diagH(p.h, to.x - p.x, to.y - p.y) };
      path.push({ ...p });
      here = true;
      continue;
    }
    if (wasHere && (o.walk || key(p.x, p.y) !== ROUNDABOUT)) {
      const hereTurn = c.k === "turn" && c.n === 1;
      const hereStreet = c.k === "street" && (c.s.startsWith("r") ? p.y === Number(c.s.slice(1)) && (p.h === 0 || p.h === 2) : p.x === Number(c.s.slice(1)) && (p.h === 1 || p.h === 3));
      if ((hereTurn || hereStreet) && "d" in c) {
        p.h = turnH(p.h, c.d);
        path[path.length - 1] = { ...p };
        continue;
      }
    }
    // Only "take the nth exit" turns at the roundabout; any other direction that would turn there doesn't fit it.
    const atRound = () => !o.walk && key(p.x, p.y) === ROUNDABOUT;
    if (c.k === "turn") {
      for (let i = 0; i < c.n; i++) {
        { const w = step(); if (w) return fail(w); }
        if (!o.walk && key(p.x, p.y) === ROUNDABOUT && i < c.n - 1) return fail("roundabout");
      }
      if (atRound()) return fail("roundabout");
      p.h = turnH(p.h, c.d);
      path[path.length - 1] = { ...p };
    } else if (c.k === "lights") {
      let seen = 0;
      while (seen < c.n) {
        { const w = step(); if (w) return fail(w); }
        if (LIGHTS.has(key(p.x, p.y))) seen++;
      }
      if (atRound()) return fail("roundabout");
      p.h = turnH(p.h, c.d);
      path[path.length - 1] = { ...p };
    } else if (c.k === "end") {
      while (inGrid(p.x + DX[p.h]!, p.y + DY[p.h]!)) {
        const w = step();
        if (w) return fail(w);
      }
      if (atRound()) return fail("roundabout");
      p.h = turnH(p.h, c.d);
      path[path.length - 1] = { ...p };
    } else if (c.k === "mark") {
      const at = LANDMARKS[c.m]?.at;
      if (!at) return fail("no-mark");
      do {
        const w = step();
        if (w) return fail(w === "works" || w === "market" ? w : "no-mark");
      }
      while (key(p.x, p.y) !== at);
      p.h = turnH(p.h, c.d);
      path[path.length - 1] = { ...p };
    } else if (c.k === "street") {
      // The cross street you turn into: a row when you're heading up or down, a column when you're heading across.
      const isRow = c.s.startsWith("r");
      const n = Number(c.s.slice(1));
      if (isRow === (p.h === 1 || p.h === 3)) return fail("not-a-cross-street");
      do {
        const w = step();
        if (w) return fail(w === "works" || w === "market" ? w : "no-street");
      }
      while ((isRow ? p.y : p.x) !== n);
      if (atRound()) return fail("roundabout");
      p.h = turnH(p.h, c.d);
      path[path.length - 1] = { ...p };
    } else if (c.k === "round") {
      while (key(p.x, p.y) !== ROUNDABOUT) if (step()) return fail("no-roundabout");
      const order: (Dir | "S")[] = lang === "es" ? ["R", "S", "L"] : ["L", "S", "R"];
      p.h = turnH(p.h, order[Math.min(2, Math.max(0, c.exit - 1))]!);
      path[path.length - 1] = { ...p };
    } else {
      { const w = step(); if (w) return fail(w); }
      side = c.side;
      arrived = true;
    }
  }
  if (!arrived && !o.errand) {
    const w = step();
    if (w) return fail(w);
  }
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

export type Exercise = { id: string; cmds: Cmd[]; place: Place; target: Edge; side: Dir; path: Pos[]; works: boolean; via?: number };

export const PER_LEVEL = 8;

/** Exercise i of a level: 1–2 turns for beginners, 2–3 with lights and road ends, 3–4 with the roundabout. */
export function exercise(level: DLevel, i: number, lang: Lang): Exercise {
  const r = rng(i * 7 + (level === "beginner" ? 1 : level === "intermediate" ? 101 : 211) + (lang === "en" ? 5000 : 0));
  const pick = <T,>(xs: T[]) => xs[Math.floor(r() * xs.length)]!;
  for (let tries = 0; tries < 500; tries++) {
    const steps = level === "beginner" ? 1 + Math.floor(r() * 2) : level === "intermediate" ? 2 + Math.floor(r() * 2) : 3 + Math.floor(r() * 2);
    const kinds: Cmd["k"][] = level === "beginner" ? ["turn"] : level === "intermediate" ? ["turn", "lights", "end", "mark", "mark"] : ["turn", "lights", "round", "mark", "street", "street"];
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
      else if (k === "mark") cmds.push({ k, m: Math.floor(r() * marksFor(level)), d });
      else if (k === "street") cmds.push({ k, s: pick(Object.keys(STREETS.es)), d });
      else cmds.push({ k: "round", exit: 1 + Math.floor(r() * 3) });
    }
    const side: Dir = r() < 0.5 ? "L" : "R";
    cmds.push({ k: "arrive", side });
    const works = level !== "beginner";
    const run = drive(cmds, lang, works);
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
    // Advanced errands: "go past the cathedral on the way" — a landmark the route really passes, not one it turns at.
    let via: number | undefined;
    if (level === "advanced") {
      const inner = run.path.slice(1, -1).map((p) => key(p.x, p.y));
      const said = new Set(cmds.flatMap((c) => (c.k === "mark" ? [c.m] : [])));
      const cand = LANDMARKS.map((l, m) => ({ l, m })).filter(({ l, m }) => inner.includes(l.at) && !said.has(m));
      if (cand.length) via = cand[Math.floor(r() * cand.length)]!.m;
    }
    return { via, id: `${level}-${i}`, cmds, place: PLACES[(i + (level === "beginner" ? 0 : level === "intermediate" ? 3 : 6)) % PLACES.length]!, target: t, side, path: run.path, works };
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
/** "a" + the place, joined the Spanish way: al colegio, a la iglesia, a correos. */
const aEs = (place: string) => (place.startsWith("el ") ? `al ${place.slice(3)}` : `a ${place}`);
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
      if (c.k === "cross") return `Cruza ${SHORTCUTS[c.b].es}.`;
      if (c.k === "mark") return c.d === "S" ? `Sigue recto hasta ${LANDMARKS[c.m]!.es}.` : `Al llegar ${aEs(LANDMARKS[c.m]!.es)}, gira a la ${d(c.d)}.`;
      if (c.k === "street") return `Gira a la ${d(c.d)} en ${STREETS.es[c.s]}.`;
      return `${cap(ex.place.es)} está a la ${d(c.side)}.`;
    }
    const d = (x: Dir) => (x === "R" ? "right" : "left");
    if (c.k === "turn") return [`Take the ${ORD_EN[c.n]} ${d(c.d)}.`, `Take the ${ORD_EN[c.n]} turning on the ${d(c.d)}.`, `Turn ${d(c.d)} at the ${ORD_EN[c.n]} junction.`][i % 3]!;
    if (c.k === "lights") return `At the ${ORD_EN[c.n]} set of traffic lights, turn ${d(c.d)}.`;
    if (c.k === "end") return `Go straight on to the end of the road and turn ${d(c.d)}.`;
    if (c.k === "round") return `Go straight on to the roundabout and take the ${ORD_EN[c.exit]} exit.`;
    if (c.k === "cross") return `Cut across ${SHORTCUTS[c.b].en}.`;
    if (c.k === "mark") return c.d === "S" ? `Go straight on to ${LANDMARKS[c.m]!.en}.` : `When you get to ${LANDMARKS[c.m]!.en}, turn ${d(c.d)}.`;
    if (c.k === "street") return `Turn ${d(c.d)} into ${STREETS.en[c.s]}.`;
    return `${cap(ex.place.en)}${ex.place.en.endsWith("'s") ? " is" : "'s"} on your ${d(c.side)}.`; // not "the chemist's's"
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
  let pendingMark = -1;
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
    // Walking shortcuts: "cruza la plaza", "atraviesa el parque" ("pasa por la plaza" is still the landmark).
    const crossVerb = lang === "es" ? /\b(cruza|cruzar|atraviesa|atravesar|corta por)\b/.test(p) : /\b(cross|go through|walk through|cut through|cut across)\b/.test(p);
    const crossWhat: Shortcut | null = lang === "es" ? (/\bplaza\b/.test(p) ? "plaza" : /\bparque\b/.test(p) ? "park" : null) : /\bsquare\b/.test(p) ? "plaza" : /\bpark\b/.test(p) && !/park lane/.test(p) ? "park" : null;
    if (crossVerb && crossWhat) {
      out.push({ k: "cross", b: crossWhat });
      continue;
    }
    // The longest name that fits: "el puente viejo" is not "el puente".
    let mark = -1;
    let markLen = 0;
    LANDMARKS.forEach((l, m) => {
      const nm = norm(lang === "es" ? l.es : l.en).replace(/^(el|la|the) /, "");
      if (p.includes(nm) && nm.length > markLen) {
        mark = m;
        markLen = nm.length;
      }
    });
    const street = Object.entries(STREETS[lang]).find(([, nm]) => p.includes(norm(nm).replace(/^(la|the) /, "").replace(/^(calle|avenida) (del |de la |de )?/, "")))?.[0];
    // A street name first: "Church Road" is a street, not the church.
    if (street && d && !isArrive) {
      out.push({ k: "street", s: street, d });
      continue;
    }
    if (mark >= 0) {
      // "When you get to the church, turn right": the landmark, then the turn after the comma.
      if (d) out.push({ k: "mark", m: mark, d });
      else pendingMark = mark;
      continue;
    }
    if (isLights) {
      if (d) out.push({ k: "lights", n: n ?? 1, d });
      else pendingLights = n ?? 1;
      continue;
    }
    if (!d) continue;
    if (pendingMark >= 0) {
      out.push({ k: "mark", m: pendingMark, d });
      pendingMark = -1;
      continue;
    }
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
  // "Sigue recto hasta correos" / "Pasa por la catedral": a landmark with no turn after it means drive there.
  if (pendingMark >= 0) out.push({ k: "mark", m: pendingMark, d: "S" });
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
  if (c.k === "cross") return es ? `cruza ${SHORTCUTS[c.b].es}` : `across ${SHORTCUTS[c.b].en}`;
  if (c.k === "mark") return `${LANDMARKS[c.m]?.icon ?? ""} ${c.d === "S" ? (es ? "recto" : "straight on") : d(c.d)}`;
  if (c.k === "street") return es ? `${STREETS.es[c.s]?.replace(/^la /, "")}, ${d(c.d)}` : `${STREETS.en[c.s]}, ${d(c.d)}`;
  return es ? `a la ${d(c.side)}` : `on your ${d(c.side)}`;
}

/** One move while driving by hand: straight on, or turn and drive a block. Null if the road ends there. */
export function move(p: Pos, m: "S" | Dir, works = false): { to: Pos; edge: Edge } | "works" | null {
  const h = turnH(p.h, m);
  const nx = p.x + DX[h]!;
  const ny = p.y + DY[h]!;
  if (!inGrid(nx, ny)) return null;
  if (works && blocked(p.x, p.y, nx, ny)) return "works";
  return { to: { x: nx, y: ny, h }, edge: { x: p.x, y: p.y, h } };
}
export const sameEdge = (a: Edge, b: Edge) => a.x === b.x && a.y === b.y && a.h === b.h;

/**
 * Spot the mistake (18 Dec, the review: "detour/error-spotting… genuinely harder tasks"): the same directions with one
 * line changed so the route no longer arrives. Returns which line is wrong, the wrong version, and a second wrong option.
 */
/** `moving`: for the live version (19 Dec), only a mistake the driver can be seen making: one that changes the route. */
export function mistake(ex: Exercise, lang: Lang, seed = 0, moving = false): { at: number; wrong: Cmd; other: Cmd } | null {
  const rightPath = moving ? drive(ex.cmds, lang, ex.works).path : [];
  const r = rng(seed + 77);
  const flip = (d: Dir): Dir => (d === "L" ? "R" : "L");
  const variants = (c: Cmd): Cmd[] => {
    if (c.k === "turn") return [{ ...c, d: flip(c.d) }, { ...c, n: c.n + 1 }, ...(c.n > 1 ? [{ ...c, n: c.n - 1 }] : [])];
    if (c.k === "lights") return [{ ...c, d: flip(c.d) }, { ...c, n: c.n === 1 ? 2 : 1 }];
    if (c.k === "mark" && c.d === "S") return [c];
    if (c.k === "end" || c.k === "mark" || c.k === "street") return [{ ...c, d: flip(c.d as Dir) } as Cmd];
    if (c.k === "round") return [1, 2, 3].filter((e) => e !== c.exit).map((e) => ({ k: "round", exit: e }) as Cmd);
    if (c.k === "cross") return [c];
    return [{ k: "arrive", side: flip(c.side) }];
  };
  const order = ex.cmds.map((_, i) => i).sort(() => r() - 0.5);
  for (const at of order) {
    const vs = variants(ex.cmds[at]!).filter((v) => {
      const cmds = ex.cmds.map((c, i) => (i === at ? v : c));
      const run = drive(cmds, lang, ex.works);
      return !reached(run, ex) && (!moving || divergeAt(rightPath, run.path) > 0);
    });
    if (vs.length >= 1) {
      const wrong = vs[Math.floor(r() * vs.length)]!;
      const other = vs.find((v) => JSON.stringify(v) !== JSON.stringify(wrong)) ?? variants(ex.cmds[at]!).find((v) => JSON.stringify(v) !== JSON.stringify(wrong) && JSON.stringify(v) !== JSON.stringify(ex.cmds[at])) ?? wrong;
      return { at, wrong, other };
    }
  }
  return null;
}

/** Say a whole list of directions (for the spot-the-mistake lines). */
export function describeCmds(cmds: Cmd[], ex: Exercise, lang: Lang): string[] {
  return describe({ ...ex, cmds }, lang);
}

/** Where a learner's directions first part from the right ones (for "Ah, I said primera, not segunda"). */
export function firstDiff(said: Cmd[], right: Cmd[]): number {
  const n = Math.max(said.length, right.length);
  for (let i = 0; i < n; i++) if (JSON.stringify(said[i]) !== JSON.stringify(right[i])) return i;
  return -1;
}

/*
 * Talking to the driver one direction at a time (19 Dec, the owner's Gemini spec): plain word checks, no AI.
 */
const plainWords = (s: string) => ` ${s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z\s]/g, " ").replace(/\s+/g, " ").trim()} `;
/** One block by voice in Follow: "recto", "derecha", "izquierda" (or the English). Both sides heard = ask again. */
export function oneMove(text: string, lang: Lang): "S" | "L" | "R" | null {
  const t = plainWords(text);
  const r = lang === "es" ? / derecha /.test(t) : / right /.test(t);
  const l = lang === "es" ? / izquierda /.test(t) : / left /.test(t);
  const s = lang === "es" ? / (recto|derecho|adelante|sigue|todo recto) /.test(t) : / (straight|ahead|on|forward|keep going) /.test(t);
  if (r && l) return null;
  if (r) return "R";
  if (l) return "L";
  if (s) return "S";
  return null;
}
/** "Back" / undo, and "again" / repeat. */
export const isUndo = (text: string, lang: Lang) => (lang === "es" ? / (atras|deshacer|deshaz|vuelve|marcha atras) / : / (undo|go back|back up|reverse) /).test(plainWords(text));
export const isRepeat = (text: string, lang: Lang) => (lang === "es" ? / (otra vez|repite|repitelo|como|perdon) / : / (again|repeat|sorry|pardon) /).test(plainWords(text));
/** Stopping the driver: "¡No!", "para", "te has equivocado" (or the English). */
export const isStop = (text: string, lang: Lang) =>
  (lang === "es" ? / (no|para|frena|alto|detente|equivocado|equivocaste|mal) / : / (no|stop|wait|wrong|hang on) /).test(plainWords(text));
/** Both sides in one direction ("a la derecha… no, a la izquierda"): the driver asks which. */
export function bothSides(text: string, lang: Lang): boolean {
  const t = plainWords(text);
  return lang === "es" ? / derecha /.test(t) && / izquierda /.test(t) : / right /.test(t) && / left /.test(t);
}
/** Where two routes part: the first point where the wrong one leaves the right one. */
export function divergeAt(right: Pos[], wrong: Pos[]): number {
  for (let k = 0; k < wrong.length; k++) {
    const a = right[k];
    const b = wrong[k]!;
    if (!a || a.x !== b.x || a.y !== b.y) return k;
  }
  return -1;
}

/*
 * Errands (19 Dec, the owner's spec: "multi-stop errands, detours"): Advanced only. Start → 1 → 2 → 3, each stop a
 * named corner. The learner talks the driver from stop to stop; roadworks close a street, so some legs need a detour.
 * The model phrase for each leg comes from a small route planner: fewest blocks, then fewest turns, never through the
 * roundabout, never through the roadworks.
 */
export function planLeg(from: Pos, m: number, works = true, walk = false): Cmd[] | null {
  const goal = LANDMARKS[m]?.at;
  if (!goal) return null;
  // A step is a heading (0–3) or a shortcut crossing.
  type Move = { h: number } | { cross: Shortcut; h: number; x: number; y: number };
  type St = { x: number; y: number; h: number; moves: Move[]; cost: number };
  const seen = new Map<string, number>();
  const q: St[] = [{ x: from.x, y: from.y, h: from.h, moves: [], cost: 0 }];
  let best: St | null = null;
  const closed = (x1: number, y1: number, x2: number, y2: number) => works && (walk ? marketBlocked(x1, y1, x2, y2) : blocked(x1, y1, x2, y2));
  while (q.length) {
    q.sort((a, b) => a.cost - b.cost);
    const s = q.shift()!;
    if (key(s.x, s.y) === goal && s.moves.length) {
      best = s;
      break;
    }
    const sk = `${s.x},${s.y},${s.h}`;
    if ((seen.get(sk) ?? Infinity) <= s.cost) continue;
    seen.set(sk, s.cost);
    if (s.moves.length > 14) continue;
    for (const d of ["S", "L", "R"] as const) {
      if (!walk && d !== "S" && key(s.x, s.y) === ROUNDABOUT) continue;
      const nh = turnH(s.h, d);
      const nx = s.x + DX[nh]!;
      const ny = s.y + DY[nh]!;
      if (!inGrid(nx, ny) || (!walk && key(nx, ny) === ROUNDABOUT)) continue;
      if (closed(s.x, s.y, nx, ny)) continue;
      q.push({ x: nx, y: ny, h: nh, moves: [...s.moves, { h: nh }], cost: s.cost + 10 + (d === "S" ? 0 : 4) });
    }
    if (walk)
      for (const b of Object.keys(SHORTCUTS) as Shortcut[]) {
        const to = acrossFrom(b, s.x, s.y);
        if (!to) continue;
        const nh = diagH(s.h, to.x - s.x, to.y - s.y);
        q.push({ x: to.x, y: to.y, h: nh, moves: [...s.moves, { cross: b, h: nh, x: to.x, y: to.y }], cost: s.cost + 13 });
      }
  }
  if (!best) return null;
  const cmds: Cmd[] = [];
  let h = from.h;
  let x = from.x;
  let y = from.y;
  let here = true; // at the start, and just across a shortcut, a turn happens where you stand
  for (const mv of best.moves) {
    if ("cross" in mv) {
      cmds.push({ k: "cross", b: mv.cross });
      h = mv.h;
      x = mv.x;
      y = mv.y;
      here = true;
      continue;
    }
    const nh = mv.h;
    if (nh !== h) {
      const d: Dir = nh === (h + 1) % 4 ? "R" : "L";
      if (here && !cmds.length) cmds.push({ k: "turn", n: 1, d });
      else cmds.push({ k: "street", s: nh === 1 || nh === 3 ? `r${y}` : `c${x}`, d });
    }
    here = false;
    h = nh;
    x += DX[nh]!;
    y += DY[nh]!;
  }
  // A shortcut that lands right on the stop needs nothing after it.
  if (!("cross" in best.moves[best.moves.length - 1]!)) cmds.push({ k: "mark", m, d: "S" });
  return cmds;
}

/** A leg's directions in words. The first "turn" is at the junction where the car is waiting. */
export function describeLeg(cmds: Cmd[], lang: Lang): string[] {
  return cmds.map((c, i) => {
    const es = lang === "es";
    const d = (x: Dir) => (es ? (x === "R" ? "derecha" : "izquierda") : x === "R" ? "right" : "left");
    if (c.k === "turn" && i === 0 && c.n === 1) return es ? `Gira a la ${d(c.d)}.` : `Turn ${d(c.d)}.`;
    if (c.k === "cross") return es ? `${c.b === "plaza" ? "Cruza" : "Atraviesa"} ${SHORTCUTS[c.b].es}.` : `Cut across ${SHORTCUTS[c.b].en}.`;
    if (c.k === "street") return es ? `Gira a la ${d(c.d)} en ${STREETS.es[c.s]}.` : `Turn ${d(c.d)} into ${STREETS.en[c.s]}.`;
    if (c.k === "mark" && c.d === "S") return es ? `Sigue recto hasta ${LANDMARKS[c.m]!.es}.` : `Go straight on to ${LANDMARKS[c.m]!.en}.`;
    return chip(c, lang);
  });
}

/** Where the car ends after a leg. */
export const endOf = (run: Run): Pos => run.path[run.path.length - 1]!;

/** Errand i: three stops in order, each reachable from the last with the roadworks in place. */
export function errand(i: number, works = true): number[] {
  const r = rng(i * 13 + 977);
  const pool = LANDMARKS.map((l, m) => ({ l, m })).filter(({ l }) => l.at !== key(START.x, START.y) && l.at !== ROUNDABOUT);
  for (let tries = 0; tries < 300; tries++) {
    const stops: number[] = [];
    let at: Pos = { ...START };
    let ok = true;
    while (stops.length < 3) {
      const c = pool[Math.floor(r() * pool.length)]!;
      if (stops.includes(c.m) || c.l.at === key(at.x, at.y)) continue;
      const leg = planLeg(at, c.m, works);
      if (!leg || leg.length < 2) {
        ok = false;
        break;
      }
      const run = drive(leg, "es", works, { from: at, errand: true, here: true });
      if (!run.ok || key(endOf(run).x, endOf(run).y) !== c.l.at) {
        ok = false;
        break;
      }
      stops.push(c.m);
      at = endOf(run);
    }
    if (ok) return stops;
  }
  return [0, 3, 5];
}
