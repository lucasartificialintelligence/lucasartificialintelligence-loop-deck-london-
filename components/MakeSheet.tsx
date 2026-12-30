/**
 * Cut-and-make sheets (28 Dec): each printable drawn as true-size A4 SVG (millimetres), black and white friendly.
 * Dashed = cut, dotted = fold. Text never sits on a picture. Server component: no script needed to print.
 */
import { RULES, phrasesOf, type Face, type Printable } from "@/content/printables";
import { qrPath } from "@/lib/qr";
import { SITE_URL } from "@/lib/site";

const W = 210;
const H = 297;
const CUT = "2.4 1.6";
const FOLD = "0.6 1.2";
const INK = "#111";
/** The sheet's own small words, in the language the course reads. */
const WORDS = {
  en: { cut: "cut", fold: "fold", glue: "glue", slit: "slit", pull: "pull", foot: "Loop Deck · lucasdeck.com · speak first: this sheet supports the app; it isn't an assessment · free to copy for your class", under: "Fold under ↓ answers", partner: "▲ your partner sees this side", you: "▼ you see this side", lines: "Your lines", both: "Tricky ones: both work, the meaning changes", key: "Teacher's key", check: "Self-check:", c1: "I understood the question", c2: "I answered without reading", c3: "Full sentences, and I asked back", pnote: "Partner:", p1: "Clear", p2: "Mostly clear", p3: "Again, slower", can: "I can now", snd: "Sound to watch:", map: "The map", scan: "Scan: play it on screen", play: "PLAY MONEY · not real", here: "you", dice: "Dice and counters", disc: "The disc", start: "START", finish: "FINISH", draw: "draw here", hands: "Hands: cut out, pin at the centre", times: "Times to say" },
  es: { cut: "cortar", fold: "doblar", glue: "pegar", slit: "ranura", pull: "tira", foot: "Loop Deck · lucasdeck.com · primero hablar: esta hoja acompaña a la app; no es un examen · gratis para copiar en tu clase", under: "Dobla hacia atrás ↓ respuestas", partner: "▲ esta cara la ve tu compañero", you: "▼ esta cara la ves tú", lines: "Tus frases", both: "Las difíciles: valen las dos, cambia el significado", key: "Clave para el profesor", check: "Me evalúo:", c1: "Entendí la pregunta", c2: "Contesté sin leer", c3: "Frases completas, y pregunté también", pnote: "Compañero:", p1: "Claro", p2: "Casi claro", p3: "Otra vez, más despacio", can: "Ya sé", snd: "Sonido del día:", map: "El mapa", scan: "Escanea: juega en pantalla", play: "DINERO DE JUGUETE · no es real", here: "tú", dice: "Dado y fichas", disc: "El disco", start: "SALIDA", finish: "META", draw: "dibuja aquí", hands: "Agujas: recórtalas y sujétalas en el centro", times: "Horas para decir" },
};
type Ui = "en" | "es";

/** Splits text into lines of at most `max` characters, at spaces. */
export function wrap(text: string, max: number): string[] {
  const out: string[] = [];
  let line = "";
  for (const w of text.split(" ")) {
    if (line && (line + " " + w).length > max) {
      out.push(line);
      line = w;
    } else line = line ? `${line} ${w}` : w;
  }
  if (line) out.push(line);
  return out;
}

function T({ x, y, text, size = 4.6, max = 24, weight = 600, anchor = "middle", rotate }: { x: number; y: number; text: string; size?: number; max?: number; weight?: number; anchor?: "start" | "middle" | "end"; rotate?: number }) {
  const lines = wrap(text, max);
  const lh = size * 1.25;
  const top = y - ((lines.length - 1) * lh) / 2;
  return (
    <text x={x} y={top} fontSize={size} fontWeight={weight} textAnchor={anchor} dominantBaseline="middle" fill={INK} fontFamily="Arial, Helvetica, sans-serif" transform={rotate ? `rotate(${rotate} ${x} ${y})` : undefined}>
      {lines.map((l, i) => (
        <tspan key={i} x={x} dy={i ? lh : 0}>
          {l}
        </tspan>
      ))}
    </text>
  );
}

function Page({ title, part, children, label, ui, piece }: { title: string; part?: string; children: React.ReactNode; label: string; ui: Ui; piece?: Printable }) {
  const w = WORDS[ui];
  return (
    <svg className="mk-sheet" viewBox={`0 0 ${W} ${H}`} width="210mm" height="297mm" role="img" aria-label={label} xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width={W} height={H} fill="#fff" />
      <text x="12" y="13" fontSize="5" fontWeight="800" fill={INK} fontFamily="Arial, Helvetica, sans-serif">
        {title}
        {part ? ` · ${part}` : ""}
      </text>
      <g fontFamily="Arial, Helvetica, sans-serif" fontSize="3" fill="#444">
        <line x1="150" y1="11.5" x2="160" y2="11.5" stroke={INK} strokeWidth="0.4" strokeDasharray={CUT} />
        <text x="162" y="12.5">✂ {w.cut}</text>
        <line x1="176" y1="11.5" x2="186" y2="11.5" stroke={INK} strokeWidth="0.4" strokeDasharray={FOLD} />
        <text x="188" y="12.5">{w.fold}</text>
        <text x="12" y={H - 5}>{w.foot}</text>
      </g>
      {children}
      {piece && !(piece.kind === "poster" || (piece.kind === "grid" && (piece.style === "label" || piece.style === "badge"))) && <Strip p={piece} ui={ui} />}
      {piece && <Qr p={piece} ui={ui} />}
    </svg>
  );
}

/** A QR code to the piece's on-screen version, with the voice (28 Dec, #27). */
function Qr({ p, ui }: { p: Printable; ui: Ui }) {
  if (p.id.endsWith("-custom")) return null; // a teacher's own sheet has no page of its own
  const url = `${SITE_URL}/make/${p.id}${p.id.startsWith("es-") ? "?c=es" : ""}#play`;
  const { d, size } = qrPath(url);
  const box = 19;
  const x = 185;
  const y = 258;
  return (
    <g>
      <rect x={x - 1} y={y - 1} width={box + 2} height={box + 2} fill="#fff" />
      <g transform={`translate(${x} ${y}) scale(${box / size})`}>
        <path d={d} fill="#000" shapeRendering="crispEdges" />
      </g>
      <text x={x + box / 2} y={y + box + 2.6} fontSize="2" textAnchor="middle" fill="#444" fontFamily="Arial, Helvetica, sans-serif">
        {WORDS[ui].scan}
      </text>
    </g>
  );
}

/** The speaking strip at the foot of every pupil page: the rules, a self-check, a partner note, the outcome, one sound. */
function Strip({ p, ui }: { p: Printable; ui: Ui }) {
  const w = WORDS[ui];
  const box = (x: number, y: number, label: string, k: string) => (
    <g key={k}>
      <rect x={x} y={y - 2.4} width="3.2" height="3.2" fill="none" stroke={INK} strokeWidth="0.3" />
      <text x={x + 4.4} y={y} fontSize="2.8" fill={INK} fontFamily="Arial, Helvetica, sans-serif">
        {label}
      </text>
    </g>
  );
  const y = 266;
  return (
    <g>
      <rect x="10" y={y - 6} width="172" height="27" rx="2" fill="#f6f6f6" stroke="#bbb" strokeWidth="0.3" />
      <text x="14" y={y - 1.2} fontSize="2.9" fontWeight="800" fill={INK} fontFamily="Arial, Helvetica, sans-serif">
        {RULES[ui]}
      </text>
      <text x="14" y={y + 4.6} fontSize="2.8" fontWeight="800" fill={INK} fontFamily="Arial, Helvetica, sans-serif">
        {w.check}
      </text>
      {box(34, y + 4.6, w.c1, "c1")}
      {box(82, y + 4.6, w.c2, "c2")}
      {box(130, y + 4.6, w.c3, "c3")}
      <text x="14" y={y + 10} fontSize="2.8" fontWeight="800" fill={INK} fontFamily="Arial, Helvetica, sans-serif">
        {w.pnote}
      </text>
      {box(34, y + 10, w.p1, "p1")}
      {box(58, y + 10, w.p2, "p2")}
      {box(88, y + 10, w.p3, "p3")}
      {box(14, y + 15.4, `${w.can} ${p.canNow}.`, "can")}
      <text x="14" y={y + 20} fontSize="2.8" fill={INK} fontFamily="Arial, Helvetica, sans-serif">
        <tspan fontWeight="800">{w.snd}</tspan> {p.sound}
      </text>
    </g>
  );
}

const line = (x1: number, y1: number, x2: number, y2: number, dash: string, k?: string) => <line key={k} x1={x1} y1={y1} x2={x2} y2={y2} stroke={INK} strokeWidth="0.35" strokeDasharray={dash} />;

/** A glue tab outward from the edge (x1,y1)→(x2,y2). */
function tab(x1: number, y1: number, x2: number, y2: number, k: string, glue: string) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  const ux = dx / len;
  const uy = dy / len;
  // Outward normal: faces are walked clockwise on screen (y down), so the outside is on the right.
  const nx = -uy;
  const ny = ux;
  const d = 7;
  const inset = 6;
  const p = [
    [x1, y1],
    [x1 + ux * inset + nx * d, y1 + uy * inset + ny * d],
    [x2 - ux * inset + nx * d, y2 - uy * inset + ny * d],
    [x2, y2],
  ];
  return (
    <g key={k}>
      <polyline points={p.map((q) => q.join(",")).join(" ")} fill="#f2f2f2" stroke={INK} strokeWidth="0.35" strokeDasharray={CUT} />
      <text x={(p[1]![0] + p[2]![0]) / 2 - nx * 3} y={(p[1]![1] + p[2]![1]) / 2 - ny * 3} fontSize="2.6" textAnchor="middle" dominantBaseline="middle" fill="#666" fontFamily="Arial, Helvetica, sans-serif">
        {glue}
      </text>
    </g>
  );
}

function Cube({ p, title, ui }: { p: Extract<Printable, { kind: "cube" }>; title: string; ui: Ui }) {
  const w = WORDS[ui];
  const s = 57;
  const cx = 105 - 57 / 2;
  const y0 = 22;
  const F: Record<string, [number, number]> = { F0: [cx, y0], F1: [cx, y0 + s], F2: [cx, y0 + 2 * s], F3: [cx, y0 + 3 * s], L: [cx - s, y0 + s], R: [cx + s, y0 + s] };
  const order = ["F0", "F1", "F2", "F3", "L", "R"];
  const inner = new Set(["F0.b", "F1.t", "F1.b", "F2.t", "F2.b", "F3.t", "L.r", "F1.l", "R.l", "F1.r"]);
  const tabs = new Set(["L.t", "L.b", "L.l", "R.t", "R.b", "R.r", "F3.b"]);
  const parts: React.ReactNode[] = [];
  for (const f of order) {
    const [x, y] = F[f]!;
    // Edges clockwise on screen.
    const edges: [string, number, number, number, number][] = [
      ["t", x + s, y, x, y],
      ["r", x + s, y + s, x + s, y],
      ["b", x, y + s, x + s, y + s],
      ["l", x, y, x, y + s],
    ];
    for (const [e, a, b, c, d] of edges) {
      const id = `${f}.${e}`;
      if (inner.has(id)) parts.push(line(a, b, c, d, FOLD, id));
      else if (tabs.has(id)) {
        parts.push(line(a, b, c, d, FOLD, id));
        parts.push(tab(a, b, c, d, `${id}.tab`, w.glue));
      } else parts.push(line(a, b, c, d, CUT, id));
    }
  }
  return (
    <Page title={title} label={title} ui={ui} piece={p}>
      {parts}
      {order.map((f, i) => {
        const [x, y] = F[f]!;
        return (
          <g key={f}>
            <T x={x + s / 2} y={y + s / 2 - 6} text={p.faces[i]![0]} size={4.8} max={14} />
            <T x={x + s / 2} y={y + s - 10} text={`→ ${p.faces[i]![1]}`} size={3.4} max={22} weight={500} />
          </g>
        );
      })}
    </Page>
  );
}

function Spinner({ p, title, ui }: { p: Extract<Printable, { kind: "spinner" }>; title: string; ui: Ui }) {
  const w = WORDS[ui];
  const cx = 105;
  const cy = 182;
  const r = 70;
  const n = p.items.length;
  return (
    <Page title={title} label={title} ui={ui} piece={p}>
      <rect x="20" y="30" width="170" height="22" rx="4" fill="none" stroke={INK} strokeWidth="0.5" />
      <T x={105} y={41} text={p.frame} size={6.5} max={40} weight={800} />
      {p.script && <rect x="20" y="56" width="170" height="38" rx="3" fill="none" stroke="#999" strokeWidth="0.3" />}
      {(p.script ?? []).map(([who, l], i) => (
        <text key={i} x="25" y={63 + i * 6.5} fontSize="3.8" fill={INK} fontFamily="Arial, Helvetica, sans-serif">
          <tspan fontWeight="800">{who}:</tspan> {l}
        </text>
      ))}
      {p.script && p.problem && (
        <text x="25" y={63 + p.script.length * 6.5 + 2} fontSize="3.4" fill={INK} fontFamily="Arial, Helvetica, sans-serif">
          <tspan fontWeight="800">⚠ {p.script[0]![0]}:</tspan> {p.problem[0]} <tspan fontWeight="800">→</tspan> {p.problem[1]}
        </text>
      )}
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={INK} strokeWidth="0.4" strokeDasharray={CUT} />
      {p.items.map((it, i) => {
        const a = (i / n) * 2 * Math.PI - Math.PI / 2;
        const mid = a + Math.PI / n;
        return (
          <g key={it}>
            <line x1={cx} y1={cy} x2={cx + r * Math.cos(a)} y2={cy + r * Math.sin(a)} stroke={INK} strokeWidth="0.35" />
            <T x={cx + 46 * Math.cos(mid)} y={cy + 46 * Math.sin(mid)} text={it} size={4.2} max={12} />
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r="2.2" fill={INK} />
    </Page>
  );
}

function Slider({ p, title, ui }: { p: Extract<Printable, { kind: "slider" }>; title: string; ui: Ui }) {
  const w = WORDS[ui];
  const bw = 66; // blank width
  const bx = 105 - bw / 2;
  const by = 62;
  const cell = 18;
  const sx = 105 - (bw - 4) / 2;
  const sy = 112;
  return (
    <Page title={title} label={title} ui={ui} piece={p}>
      {/* The frame. */}
      <rect x="15" y="26" width="180" height="70" rx="5" fill="none" stroke={INK} strokeWidth="0.4" strokeDasharray={CUT} />
      <T x={105} y={42} text={p.before} size={6.5} max={34} weight={800} />
      <rect x={bx} y={by} width={bw} height={cell} fill="none" stroke="#999" strokeWidth="0.3" />
      <T x={bx + bw + 3} y={by + cell / 2} text={p.after} size={6.5} max={20} weight={800} anchor="start" />
      {/* The two slits: an adult cuts these with a craft knife. */}
      <line x1={bx} y1={by - 3} x2={bx + bw} y2={by - 3} stroke={INK} strokeWidth="0.8" />
      <line x1={bx} y1={by + cell + 3} x2={bx + bw} y2={by + cell + 3} stroke={INK} strokeWidth="0.8" />
      <text x={bx - 2} y={by - 2.2} fontSize="2.6" textAnchor="end" fill="#555" fontFamily="Arial, Helvetica, sans-serif">
        {w.slit} ✂
      </text>
      <text x={bx - 2} y={by + cell + 3.8} fontSize="2.6" textAnchor="end" fill="#555" fontFamily="Arial, Helvetica, sans-serif">
        {w.slit} ✂
      </text>
      {/* The strip. */}
      <rect x={sx} y={sy} width={bw - 4} height={cell * p.items.length + 24} fill="none" stroke={INK} strokeWidth="0.4" strokeDasharray={CUT} />
      <T x={105} y={sy + 6} text={`↑ ${w.pull} ↑`} size={3.2} weight={400} />
      {p.items.map((it, i) => (
        <g key={it}>
          {line(sx, sy + 12 + i * cell, sx + bw - 4, sy + 12 + i * cell, "0.3 0.8", `l${i}`)}
          <T x={105} y={sy + 12 + i * cell + cell / 2} text={it} size={5.2} max={22} />
        </g>
      ))}
      <T x={105} y={sy + 12 + p.items.length * cell + 6} text={`↓ ${w.pull} ↓`} size={3.2} weight={400} />
    </Page>
  );
}

function SliderMap({ p, title, ui }: { p: Extract<Printable, { kind: "slider" }>; title: string; ui: Ui }) {
  const w = WORDS[ui];
  const map = p.map!;
  // A small town: a cross of streets, six places, and where you are.
  const spots: [number, number][] = [
    [62, 58],
    [148, 58],
    [62, 118],
    [148, 118],
    [62, 178],
    [148, 178],
  ];
  return (
    <Page title={title} part={w.map} label={`${title}: ${w.map}`} ui={ui} piece={p}>
      <rect x="15" y="24" width="180" height="186" rx="3" fill="none" stroke={INK} strokeWidth="0.4" />
      {[88, 148].map((y) => (
        <rect key={y} x="15" y={y} width="180" height="12" fill="#e6e6e6" />
      ))}
      <rect x="99" y="24" width="12" height="186" fill="#e6e6e6" />
      {map.places.map((pl, i) => {
        const [x, y] = spots[i]!;
        return (
          <g key={pl}>
            <rect x={x - 26} y={y - 12} width="52" height="24" rx="2" fill="#fff" stroke={INK} strokeWidth="0.4" />
            <T x={x} y={y} text={pl} size={4.4} max={14} />
          </g>
        );
      })}
      <circle cx="105" cy="205" r="3" fill={INK} />
      <T x={105} y={199} text={`★ ${map.here}`} size={3.6} max={30} />
      <rect x="15" y="216" width="180" height="42" rx="3" fill="none" stroke="#999" strokeWidth="0.3" />
      {map.phrases.map((ph, i) => (
        <text key={ph} x={i < 4 ? 20 : 108} y={224 + (i % 4) * 9} fontSize="4" fill={INK} fontFamily="Arial, Helvetica, sans-serif">
          {ph}
        </text>
      ))}
    </Page>
  );
}

function Dominoes({ p, title, ui }: { p: Extract<Printable, { kind: "dominoes" }>; title: string; ui: Ui }) {
  const w = WORDS[ui];
  const cw = 90;
  const ch = 54;
  const x0 = 13;
  const y0 = 22;
  const n = p.pairs.length;
  return (
    <Page title={title} label={title} ui={ui} piece={p}>
      {p.pairs.map((pair, i) => {
        const x = x0 + (i % 2) * (cw + 4);
        const y = y0 + Math.floor(i / 2) * (ch + 5);
        const answer = p.pairs[(i + n - 1) % n]![1];
        return (
          <g key={i}>
            <rect x={x} y={y} width={cw} height={ch} rx="3" fill="none" stroke={INK} strokeWidth="0.4" strokeDasharray={CUT} />
            <line x1={x + cw / 2} y1={y + 4} x2={x + cw / 2} y2={y + ch - 4} stroke="#999" strokeWidth="0.3" />
            <text x={x + 3} y={y + 5} fontSize="2.8" fill="#555" fontFamily="Arial, Helvetica, sans-serif">
              ✔
            </text>
            <T x={x + cw / 4} y={y + ch / 2} text={answer} size={4.2} max={14} weight={500} />
            <text x={x + cw - 3} y={y + 5} fontSize="2.8" textAnchor="end" fill="#555" fontFamily="Arial, Helvetica, sans-serif">
              ?
            </text>
            <T x={x + (3 * cw) / 4} y={y + ch / 2} text={pair[0]} size={4.6} max={14} weight={800} />
          </g>
        );
      })}
    </Page>
  );
}

function Tents({ p, title, ui }: { p: Extract<Printable, { kind: "tents" }>; title: string; ui: Ui }) {
  const w = WORDS[ui];
  const cw = 90;
  const ch = 115;
  return (
    <Page title={title} label={title} ui={ui} piece={p}>
      {p.cards.map((c, i) => {
        const x = 13 + (i % 2) * (cw + 4);
        const y = 20 + Math.floor(i / 2) * (ch + 4);
        const mid = y + ch / 2;
        return (
          <g key={i}>
            <rect x={x} y={y} width={cw} height={ch} rx="3" fill="none" stroke={INK} strokeWidth="0.4" strokeDasharray={CUT} />
            <line x1={x} y1={mid} x2={x + cw} y2={mid} stroke={INK} strokeWidth="0.6" strokeDasharray={FOLD} />
            <rect x={x + cw / 2 - 9} y={mid - 2.6} width="18" height="5.2" rx="2.6" fill="#fff" stroke={INK} strokeWidth="0.3" />
            <text x={x + cw / 2} y={mid + 0.1} fontSize="3" fontWeight="800" textAnchor="middle" dominantBaseline="middle" fill={INK} fontFamily="Arial, Helvetica, sans-serif">
              {w.fold.toUpperCase()}
            </text>
            {/* Upside down: stands the right way up for your partner once folded. */}
            <T x={x + cw / 2} y={y + ch / 4} text={c.role} size={11} max={14} weight={800} rotate={180} />
            <T x={x + cw / 2} y={mid - 7} text={w.partner} size={2.6} max={60} weight={400} rotate={180} />
            <T x={x + cw / 2} y={mid + 6} text={w.you} size={2.6} max={60} weight={400} />
            <T x={x + cw / 2} y={mid + 11.5} text={`${c.role}: ${c.situation}`} size={3.4} max={44} weight={500} />
            {c.lines.map((l, k) => (
              <T key={k} x={x + 5} y={mid + 22 + k * 8.2} text={`${k + 1}. ${l}`} size={3.8} max={40} anchor="start" />
            ))}
            <T x={x + cw / 2} y={mid + 51.5} text={`✓ ${c.goal}`} size={2.6} max={62} weight={600} />
          </g>
        );
      })}
    </Page>
  );
}

function SortMat({ p, title, part, ui }: { p: Extract<Printable, { kind: "sort" }>; title: string; part: string; ui: Ui }) {
  const w = WORDS[ui];
  const colW = 88;
  return (
    <Page title={title} part={part} label={`${title}: ${part}`} ui={ui} piece={p}>
      {p.heads.map((h, k) => {
        const x = 13 + k * (colW + 8);
        return (
          <g key={h}>
            <rect x={x} y="24" width={colW} height="22" rx="3" fill="#eee" stroke={INK} strokeWidth="0.5" />
            <T x={x + colW / 2} y={32} text={h} size={8} weight={800} />
            <T x={x + colW / 2} y={41} text={p.frames[k]} size={4} weight={500} />
            {Array.from({ length: 6 }, (_, j) => (
              <rect key={j} x={x + 14} y={50 + j * 30} width="60" height="26" rx="2" fill="none" stroke="#aaa" strokeWidth="0.3" />
            ))}
          </g>
        );
      })}
      {line(10, 233, 200, 233, FOLD, "under")}
      <T x={105} y={236.5} text={w.under} size={3} weight={400} />
      {p.heads.map((h, k) => (
        <T key={h} x={13 + k * (colW + 8) + colW / 2} y={249} text={`${h}: ${p.cards.filter((c) => c[1] === k).map((c) => c[0]).join(", ")}`} size={3.2} max={60} weight={500} rotate={180} />
      ))}
    </Page>
  );
}

function SortCards({ p, title, part, ui }: { p: Extract<Printable, { kind: "sort" }>; title: string; part: string; ui: Ui }) {
  const w = WORDS[ui];
  const cw = 58;
  const ch = 26;
  return (
    <Page title={title} part={part} label={`${title}: ${part}`} ui={ui} piece={p}>
      {p.cards.map((c, i) => {
        const x = 15 + (i % 3) * (cw + 4);
        const y = 26 + Math.floor(i / 3) * (ch + 5);
        return (
          <g key={c[0]}>
            <rect x={x} y={y} width={cw} height={ch} rx="2" fill="none" stroke={INK} strokeWidth="0.4" strokeDasharray={CUT} />
            <T x={x + cw / 2} y={y + ch / 2} text={c[0]} size={4.8} max={16} />
          </g>
        );
      })}
      {p.both && (
        <g>
          <T x={105} y={162} text={w.both} size={4.4} max={70} weight={800} />
          {p.both.map((b, i) => {
            const x = 15 + i * (cw + 4);
            const y = 170;
            return (
              <g key={b.word}>
                <rect x={x} y={y} width={cw} height={44} rx="2" fill="none" stroke={INK} strokeWidth="0.4" strokeDasharray={CUT} />
                <T x={x + cw / 2} y={y + 9} text={b.word} size={5.2} max={16} />
                <T x={x + cw / 2} y={y + 22} text={b.a} size={3.4} max={26} weight={500} />
                <T x={x + cw / 2} y={y + 34} text={b.b} size={3.4} max={26} weight={500} />
              </g>
            );
          })}
        </g>
      )}
    </Page>
  );
}


/* ---------- 28 Dec: the new kinds ---------- */

type Pp<K extends Printable["kind"]> = { p: Extract<Printable, { kind: K }>; title: string; ui: Ui };
const TONES = ["#ffffff", "#ececec", "#d6d6d6", "#bdbdbd"];

/** A drawn, invented face. */
function FaceArt({ f, cx, cy, r }: { f: Face; cx: number; cy: number; r: number }) {
  const ink = { stroke: INK, strokeWidth: 0.4 };
  return (
    <g>
      {f.hair === "long" && <rect x={cx - r * 1.05} y={cy - r * 0.3} width={r * 2.1} height={r * 1.5} rx={r * 0.4} fill="#555" className="mk-hair" />}
      <circle cx={cx} cy={cy} r={r} fill={TONES[f.tone]} className={`mk-skin${f.tone}`} {...ink} />
      {f.hair === "short" && <path d={`M${cx - r} ${cy - r * 0.15} Q${cx} ${cy - r * 1.6} ${cx + r} ${cy - r * 0.15} Q${cx} ${cy - r * 0.75} ${cx - r} ${cy - r * 0.15}Z`} fill="#555" className="mk-hair" />}
      {f.hair === "long" && <path d={`M${cx - r} ${cy} Q${cx} ${cy - r * 1.7} ${cx + r} ${cy} Q${cx} ${cy - r * 0.8} ${cx - r} ${cy}Z`} fill="#555" className="mk-hair" />}
      {f.hair === "curly" &&
        Array.from({ length: 7 }, (_, i) => {
          const a = Math.PI + (i / 6) * Math.PI;
          return <circle key={i} cx={cx + Math.cos(a) * r * 0.85} cy={cy + Math.sin(a) * r * 0.85} r={r * 0.32} fill="#555" className="mk-hair" />;
        })}
      {f.hat && (
        <g>
          <rect x={cx - r * 1.2} y={cy - r * 0.95} width={r * 2.4} height={r * 0.22} fill="#333" />
          <rect x={cx - r * 0.7} y={cy - r * 1.6} width={r * 1.4} height={r * 0.7} rx={r * 0.1} fill="#333" />
        </g>
      )}
      <circle cx={cx - r * 0.35} cy={cy - r * 0.05} r={r * 0.09} fill={INK} />
      <circle cx={cx + r * 0.35} cy={cy - r * 0.05} r={r * 0.09} fill={INK} />
      {f.glasses && (
        <g fill="none" {...ink}>
          <circle cx={cx - r * 0.35} cy={cy - r * 0.05} r={r * 0.25} />
          <circle cx={cx + r * 0.35} cy={cy - r * 0.05} r={r * 0.25} />
          <line x1={cx - r * 0.1} y1={cy - r * 0.05} x2={cx + r * 0.1} y2={cy - r * 0.05} />
        </g>
      )}
      {f.beard && <path d={`M${cx - r * 0.75} ${cy + r * 0.25} Q${cx} ${cy + r * 1.35} ${cx + r * 0.75} ${cy + r * 0.25} Q${cx} ${cy + r * 0.75} ${cx - r * 0.75} ${cy + r * 0.25}Z`} fill="#555" className="mk-hair" />}
      <path d={f.smile ? `M${cx - r * 0.35} ${cy + r * 0.35} Q${cx} ${cy + r * 0.65} ${cx + r * 0.35} ${cy + r * 0.35}` : `M${cx - r * 0.3} ${cy + r * 0.45} L${cx + r * 0.3} ${cy + r * 0.45}`} fill="none" {...ink} />
    </g>
  );
}

function Fortune({ p, title, ui }: Pp<"fortune">) {
  const x0 = 15;
  const y0 = 30;
  const S = 180;
  const c = { x: x0 + S / 2, y: y0 + S / 2 };
  const P = (fx: number, fy: number) => [x0 + fx * S, y0 + fy * S] as const;
  const fold = (a: readonly [number, number], b: readonly [number, number], k: string) => line(a[0], a[1], b[0], b[1], FOLD, k);
  // Colours in the four corners, numbers in the ring, questions in the middle.
  const colourAt: [number, number][] = [
    [0.16, 0.16],
    [0.84, 0.16],
    [0.84, 0.84],
    [0.16, 0.84],
  ];
  const numberAt: [number, number][] = [
    [0.42, 0.18],
    [0.58, 0.18],
    [0.82, 0.42],
    [0.82, 0.58],
    [0.58, 0.82],
    [0.42, 0.82],
    [0.18, 0.58],
    [0.18, 0.42],
  ];
  const questionAt: [number, number][] = [
    [0.42, 0.35],
    [0.58, 0.35],
    [0.65, 0.42],
    [0.65, 0.58],
    [0.58, 0.65],
    [0.42, 0.65],
    [0.35, 0.58],
    [0.35, 0.42],
  ];
  return (
    <Page title={title} label={title} ui={ui} piece={p}>
      <rect x={x0} y={y0} width={S} height={S} fill="none" stroke={INK} strokeWidth="0.4" strokeDasharray={CUT} />
      {fold(P(0, 0), P(1, 1), "d1")}
      {fold(P(1, 0), P(0, 1), "d2")}
      {fold(P(0.5, 0), P(0.5, 1), "m1")}
      {fold(P(0, 0.5), P(1, 0.5), "m2")}
      {fold(P(0.5, 0), P(1, 0.5), "q1")}
      {fold(P(1, 0.5), P(0.5, 1), "q2")}
      {fold(P(0.5, 1), P(0, 0.5), "q3")}
      {fold(P(0, 0.5), P(0.5, 0), "q4")}
      <rect x={x0 + S / 4} y={y0 + S / 4} width={S / 2} height={S / 2} fill="none" stroke={INK} strokeWidth="0.35" strokeDasharray={FOLD} />
      {p.colours.map((col, i) => {
        const [x, y] = P(...colourAt[i]!);
        return <T key={col} x={x} y={y} text={col} size={5.4} max={10} weight={800} rotate={[-45, 45, 135, -135][i]} />;
      })}
      {numberAt.map(([fx, fy], i) => {
        const [x, y] = P(fx, fy);
        return <T key={i} x={x} y={y} text={String(i + 1)} size={7} weight={800} />;
      })}
      {p.questions.map((q, i) => {
        const [x, y] = P(...questionAt[i]!);
        return <T key={i} x={x} y={y} text={q} size={2.6} max={13} weight={600} />;
      })}
      <circle cx={c.x} cy={c.y} r="0.8" fill={INK} />
    </Page>
  );
}

function Flipbook({ p, title, ui }: Pp<"flipbook">) {
  const widths = [52, 70, 62];
  const x0 = 13;
  const y0 = 30;
  const h = 34;
  return (
    <Page title={title} label={title} ui={ui} piece={p}>
      {p.heads.map((hd, c) => {
        const x = x0 + widths.slice(0, c).reduce((a, b) => a + b + 2, 0);
        return <T key={hd} x={x + widths[c]! / 2} y={24} text={hd} size={3.6} weight={800} />;
      })}
      {p.cols.map((col, c) =>
        col.map((txt, r) => {
          const x = x0 + widths.slice(0, c).reduce((a, b) => a + b + 2, 0);
          const y = y0 + r * (h + 2);
          return (
            <g key={`${c}-${r}`}>
              <rect x={x} y={y} width={widths[c]} height={h} rx="2" fill="none" stroke={INK} strokeWidth="0.4" strokeDasharray={CUT} className={`mk-fill${c}`} />
              <circle cx={x + widths[c]! / 2} cy={y + 3} r="0.9" fill="#999" />
              <T x={x + widths[c]! / 2} y={y + h / 2 + 1} text={txt} size={4.6} max={c === 1 ? 20 : 16} />
            </g>
          );
        }),
      )}
    </Page>
  );
}

function Wheel2({ p, title, ui }: Pp<"wheel2">) {
  const w = WORDS[ui];
  const cx = 105;
  const cy = 140;
  const R = 92;
  const r = 52;
  const n = p.outer.length;
  const m = p.inner.length;
  return (
    <>
      <Page title={title} label={title} ui={ui} piece={p}>
        <T x={105} y={30} text={p.frame} size={5} max={70} weight={800} />
        <circle cx={cx} cy={cy} r={R} fill="none" stroke={INK} strokeWidth="0.4" strokeDasharray={CUT} />
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#999" strokeWidth="0.3" />
        {p.outer.map((who, i) => {
          const a = (i / n) * 2 * Math.PI - Math.PI / 2;
          const mid = a + Math.PI / n;
          return (
            <g key={who}>
              <line x1={cx + r * Math.cos(a)} y1={cy + r * Math.sin(a)} x2={cx + R * Math.cos(a)} y2={cy + R * Math.sin(a)} stroke={INK} strokeWidth="0.35" />
              <T x={cx + ((R + r) / 2) * Math.cos(mid)} y={cy + ((R + r) / 2) * Math.sin(mid)} text={who} size={4.6} max={12} weight={800} />
            </g>
          );
        })}
        <circle cx={cx} cy={cy} r="1.6" fill={INK} />
      </Page>
      <Page title={title} part={w.disc} label={`${title}: ${w.disc}`} ui={ui} piece={p}>
        <circle cx={105} cy={95} r={r - 1} fill="none" stroke={INK} strokeWidth="0.4" strokeDasharray={CUT} />
        {p.inner.map((what, i) => {
          const a = (i / m) * 2 * Math.PI - Math.PI / 2;
          const mid = a + Math.PI / m;
          return (
            <g key={what}>
              <line x1={105} y1={95} x2={105 + (r - 1) * Math.cos(a)} y2={95 + (r - 1) * Math.sin(a)} stroke="#999" strokeWidth="0.3" />
              <T x={105 + 32 * Math.cos(mid)} y={95 + 32 * Math.sin(mid)} text={what} size={3.8} max={10} />
            </g>
          );
        })}
        <path d={`M105 ${95 - r - 6} l-4 6 h8 z`} fill={INK} />
        <circle cx={105} cy={95} r="1.6" fill={INK} />
        <T x={105} y={162} text={ui === "en" ? "Examples" : "Ejemplos"} size={4.2} weight={800} />
        {p.examples.map(([a, b], i) => (
          <text key={a} x={i % 2 ? 110 : 20} y={172 + Math.floor(i / 2) * 8} fontSize="3.8" fill={INK} fontFamily="Arial, Helvetica, sans-serif">
            {a} → <tspan fontWeight="800">{b}</tspan>
          </text>
        ))}
      </Page>
    </>
  );
}

function Clock({ p, title, ui }: Pp<"clock">) {
  const w = WORDS[ui];
  const cx = 80;
  const cy = 95;
  const R = 62;
  return (
    <Page title={title} label={title} ui={ui} piece={p}>
      <circle cx={cx} cy={cy} r={R + 4} fill="none" stroke={INK} strokeWidth="0.4" strokeDasharray={CUT} />
      <circle cx={cx} cy={cy} r={R} fill="none" stroke={INK} strokeWidth="0.6" />
      {Array.from({ length: 60 }, (_, i) => {
        const a = (i / 60) * 2 * Math.PI;
        const len = i % 5 ? 2 : 4;
        return <line key={i} x1={cx + (R - len) * Math.sin(a)} y1={cy - (R - len) * Math.cos(a)} x2={cx + R * Math.sin(a)} y2={cy - R * Math.cos(a)} stroke={INK} strokeWidth={i % 5 ? 0.25 : 0.6} />;
      })}
      {Array.from({ length: 12 }, (_, i) => {
        const a = ((i + 1) / 12) * 2 * Math.PI;
        return <T key={i} x={cx + (R - 11) * Math.sin(a)} y={cy - (R - 11) * Math.cos(a)} text={String(i + 1)} size={7} weight={800} />;
      })}
      <circle cx={cx} cy={cy} r="1.4" fill={INK} />
      {/* The hands, to cut out. */}
      <T x={178} y={30} text={w.hands} size={3} max={22} weight={600} />
      {[
        [160, 42, 34],
        [185, 42, 50],
      ].map(([x, y, len], i) => (
        <g key={i}>
          <path d={`M${x} ${y} l4 7 v${len} h-8 v-${len} z`} fill="none" stroke={INK} strokeWidth="0.4" strokeDasharray={CUT} />
          <circle cx={x} cy={y! + len! + 3} r="1.2" fill="none" stroke={INK} strokeWidth="0.3" />
        </g>
      ))}
      <T x={105} y={178} text={w.times} size={4.4} weight={800} />
      {p.times.map(([h, m, said], i) => (
        <text key={said} x={i % 2 ? 110 : 18} y={190 + Math.floor(i / 2) * 9} fontSize="4" fill={INK} fontFamily="Arial, Helvetica, sans-serif">
          <tspan fontWeight="800">
            {h}:{String(m).padStart(2, "0")}
          </tspan>{" "}
          {said}
        </text>
      ))}
    </Page>
  );
}

function Faces({ p, title, ui }: Pp<"faces">) {
  if (p.mode === "guess") {
    const cw = 58;
    const ch = 52;
    return (
      <Page title={title} label={title} ui={ui} piece={p}>
        {p.people.map((f, i) => {
          const x = 15 + (i % 3) * (cw + 4);
          const y = 20 + Math.floor(i / 3) * (ch + 3);
          return (
            <g key={f.name}>
              <rect x={x} y={y} width={cw} height={ch} rx="3" fill="none" stroke={INK} strokeWidth="0.4" strokeDasharray={CUT} />
              <FaceArt f={f} cx={x + cw / 2} cy={y + 22} r={13} />
              <T x={x + cw / 2} y={y + ch - 6} text={f.name} size={4.6} weight={800} />
            </g>
          );
        })}
        <rect x="15" y="242" width="182" height="16" rx="2" fill="none" stroke="#999" strokeWidth="0.3" />
        <T x={106} y={250} text={p.lines.join("  ·  ")} size={3.2} max={120} weight={500} />
      </Page>
    );
  }
  const cw = 88;
  const ch = 112;
  return (
    <Page title={title} label={title} ui={ui} piece={p}>
      {p.people.slice(0, 4).map((f, i) => {
        const x = 14 + (i % 2) * (cw + 6);
        const y = 20 + Math.floor(i / 2) * (ch + 6);
        const base = y + ch - 26;
        return (
          <g key={f.name}>
            <path d={`M${x} ${base} V${y + 8} Q${x} ${y} ${x + 8} ${y} H${x + cw - 8} Q${x + cw} ${y} ${x + cw} ${y + 8} V${y + ch} H${x} Z`} fill="none" stroke={INK} strokeWidth="0.4" strokeDasharray={CUT} />
            {line(x, base, x + cw, base, FOLD, `b${i}`)}
            <FaceArt f={f} cx={x + cw / 2} cy={y + 30} r={18} />
            <path d={`M${x + cw / 2 - 22} ${base} Q${x + cw / 2} ${y + 44} ${x + cw / 2 + 22} ${base}`} fill="#eee" stroke={INK} strokeWidth="0.4" className="mk-fill1" />
            <T x={x + cw / 2} y={base + 7} text={f.name} size={5} weight={800} />
            <T x={x + cw / 2} y={base + 17} text={p.lines[i] ?? ""} size={3.2} max={44} weight={500} />
          </g>
        );
      })}
    </Page>
  );
}

function Tree({ p, title, ui }: Pp<"tree">) {
  const w = WORDS[ui];
  const rows = [p.boxes.slice(0, 4), p.boxes.slice(4, 7), p.boxes.slice(7, 10)];
  const bw = 40;
  const bh = 46;
  const ys = [26, 92, 158];
  const pos = rows.map((row, r) => row.map((_, i) => 105 - ((row.length - 1) * (bw + 6)) / 2 + i * (bw + 6)));
  return (
    <Page title={title} label={title} ui={ui} piece={p}>
      {rows.map((row, r) =>
        row.map((label, i) => {
          const cx = pos[r]![i]!;
          const y = ys[r]!;
          return (
            <g key={`${r}-${i}`}>
              {r > 0 && <line x1={cx} y1={y} x2={cx} y2={y - 8} stroke="#999" strokeWidth="0.4" />}
              <rect x={cx - bw / 2} y={y} width={bw} height={bh} rx="3" fill="none" stroke={INK} strokeWidth="0.4" />
              <rect x={cx - bw / 2 + 5} y={y + 4} width={bw - 10} height={bh - 18} rx="2" fill="none" stroke="#bbb" strokeWidth="0.3" strokeDasharray="1 1" />
              <T x={cx} y={y + 17} text={w.draw} size={2.4} weight={400} />
              <T x={cx} y={y + bh - 6} text={label} size={3.8} max={16} weight={800} />
            </g>
          );
        }),
      )}
      {[84, 150].map((y) => (
        <line key={y} x1={30} y1={y} x2={180} y2={y} stroke="#999" strokeWidth="0.4" />
      ))}
      <rect x="15" y="212" width="182" height="40" rx="2" fill="none" stroke="#999" strokeWidth="0.3" />
      {p.lines.map((l, i) => (
        <text key={l} x={i < 4 ? 20 : 110} y={221 + (i % 4) * 8.5} fontSize="3.8" fill={INK} fontFamily="Arial, Helvetica, sans-serif">
          {l}
        </text>
      ))}
    </Page>
  );
}

function Body({ p, title, ui }: Pp<"body">) {
  // Anchors in order: head, ear, eye, throat/neck, back, stomach, arm, hand, knee, foot.
  const A: [number, number][] = [
    [105, 38],
    [93, 46],
    [110, 44],
    [105, 64],
    [96, 85],
    [105, 104],
    [80, 90],
    [70, 128],
    [97, 178],
    [94, 222],
  ];
  return (
    <Page title={title} label={title} ui={ui} piece={p}>
      <g fill="#f4f4f4" stroke={INK} strokeWidth="0.5" className="mk-fill0">
        <circle cx="105" cy="44" r="14" />
        <rect x="100" y="57" width="10" height="9" />
        <path d="M84 66 H126 L124 130 H86 Z" />
        <path d="M84 68 L66 120 L72 132 L88 86 Z" />
        <path d="M126 68 L144 120 L138 132 L122 86 Z" />
        <path d="M88 130 H104 L100 225 H90 Z" />
        <path d="M106 130 H122 L120 225 H110 Z" />
        <ellipse cx="94" cy="228" rx="8" ry="4" />
        <ellipse cx="116" cy="228" rx="8" ry="4" />
      </g>
      {p.parts.map((part, i) => {
        const [ax, ay] = A[i] ?? [105, 100];
        const left = i % 2 === 0;
        const lx = left ? 20 : 150;
        const ly = 30 + i * 21;
        return (
          <g key={part}>
            <line x1={left ? lx + 40 : lx} y1={ly} x2={ax} y2={ay} stroke="#777" strokeWidth="0.3" />
            <circle cx={ax} cy={ay} r="1" fill={INK} />
            <rect x={lx} y={ly - 6} width="40" height="12" rx="2" fill="#fff" stroke={INK} strokeWidth="0.4" strokeDasharray={CUT} />
            <T x={lx + 20} y={ly} text={part} size={3.8} max={16} weight={800} />
          </g>
        );
      })}
      <rect x="15" y="235" width="166" height="21" rx="2" fill="none" stroke="#999" strokeWidth="0.3" />
      {p.lines.map((l, i) => (
        <text key={l} x={i % 2 ? 100 : 19} y={241 + Math.floor(i / 2) * 6.3} fontSize="3.4" fill={INK} fontFamily="Arial, Helvetica, sans-serif">
          {l}
        </text>
      ))}
    </Page>
  );
}

function Board({ p, title, ui }: Pp<"board">) {
  const w = WORDS[ui];
  const cols = 6;
  const sw = 30;
  const sh = 40;
  const x0 = 15;
  const y0 = 22;
  const all = [w.start, ...p.squares, w.finish];
  return (
    <>
      <Page title={title} label={title} ui={ui} piece={p}>
        {all.map((sq, i) => {
          const row = Math.floor(i / cols);
          const col = row % 2 ? cols - 1 - (i % cols) : i % cols;
          const x = x0 + col * sw;
          const y = y0 + row * sh;
          const edge = i === 0 || i === all.length - 1;
          return (
            <g key={i}>
              <rect x={x} y={y} width={sw - 1} height={sh - 1} rx="2" fill={edge ? "#e8e8e8" : "#fff"} stroke={INK} strokeWidth="0.4" className={edge ? "mk-fill2" : i % 3 === 0 ? "mk-fill0" : ""} />
              {!edge && <text x={x + 2} y={y + 4.5} fontSize="3" fontWeight="800" fill="#777" fontFamily="Arial, Helvetica, sans-serif">{i}</text>}
              <T x={x + sw / 2} y={y + sh / 2 + 1} text={sq} size={edge ? 4.4 : 2.9} max={edge ? 9 : 13} weight={edge ? 800 : 600} />
            </g>
          );
        })}
      </Page>
      <Page title={title} part={w.dice} label={`${title}: ${w.dice}`} ui={ui} piece={p}>
        {(() => {
          const s = 30;
          const cx = 60;
          const y = 30;
          const faces: [number, number, number][] = [
            [cx, y, 1],
            [cx, y + s, 2],
            [cx, y + 2 * s, 6],
            [cx, y + 3 * s, 5],
            [cx - s, y + s, 3],
            [cx + s, y + s, 4],
          ];
          return faces.map(([x, yy, n]) => (
            <g key={n}>
              <rect x={x} y={yy} width={s} height={s} fill="#fff" stroke={INK} strokeWidth="0.4" strokeDasharray={CUT} />
              <T x={x + s / 2} y={yy + s / 2} text={String(n)} size={11} weight={800} />
            </g>
          ));
        })()}
        {["▲", "●", "■", "★", "◆", "♥"].map((sym, i) => (
          <g key={sym}>
            <circle cx={140 + (i % 2) * 28} cy={50 + Math.floor(i / 2) * 30} r="11" fill="#fff" stroke={INK} strokeWidth="0.4" strokeDasharray={CUT} />
            <T x={140 + (i % 2) * 28} y={50 + Math.floor(i / 2) * 30} text={sym} size={9} weight={800} />
          </g>
        ))}
        <T x={105} y={170} text={ui === "en" ? "Glue the dice with tape if you have no tabs: it's a quick classroom dice." : "Pega el dado con celo: es un dado rápido para la clase."} size={3.2} max={90} weight={500} />
      </Page>
    </>
  );
}

/** Deterministic shuffle so every print of the same piece gives the same cards. */
function seeded(n: number) {
  let x = n * 9301 + 49297;
  return () => ((x = (x * 9301 + 49297) % 233280) / 233280);
}

function Bingo({ p, title, ui }: Pp<"bingo">) {
  return (
    <Page title={title} label={title} ui={ui} piece={p}>
      {[0, 1, 2, 3].map((k) => {
        const rnd = seeded(k + 1);
        const pick = [...p.words].sort(() => rnd() - 0.5).slice(0, 9);
        const x = 14 + (k % 2) * 94;
        const y = 22 + Math.floor(k / 2) * 118;
        const cs = 29;
        return (
          <g key={k}>
            <rect x={x} y={y} width={90} height={112} rx="3" fill="none" stroke={INK} strokeWidth="0.4" strokeDasharray={CUT} />
            <T x={x + 45} y={y + 8} text={`BINGO · ${k + 1}`} size={5} weight={800} />
            {pick.map((wd, i) => (
              <g key={wd}>
                <rect x={x + 1.5 + (i % 3) * cs} y={y + 16 + Math.floor(i / 3) * cs} width={cs - 1} height={cs - 1} fill="#fff" stroke={INK} strokeWidth="0.4" className={i === 4 ? "mk-fill0" : ""} />
                <T x={x + 1.5 + (i % 3) * cs + cs / 2} y={y + 16 + Math.floor(i / 3) * cs + cs / 2} text={wd} size={3.6} max={11} />
              </g>
            ))}
          </g>
        );
      })}
    </Page>
  );
}

function Money({ p, title, ui }: Pp<"money">) {
  const w = WORDS[ui];
  return (
    <Page title={title} label={title} ui={ui} piece={p}>
      {p.notes.map((n, i) => {
        const x = 14 + (i % 2) * 94;
        const y = 22 + Math.floor(i / 2) * 44;
        return (
          <g key={i}>
            <rect x={x} y={y} width={90} height={40} rx="2" fill="#fff" stroke={INK} strokeWidth="0.4" strokeDasharray={CUT} className="mk-fill1" />
            <rect x={x + 4} y={y + 4} width={82} height={32} rx="2" fill="none" stroke="#999" strokeWidth="0.3" />
            <text x={x + 10} y={y + 24} fontSize="14" fontWeight="800" fill={INK} fontFamily="Arial, Helvetica, sans-serif">
              {p.currency === "€" ? `${n} €` : `£${n}`}
            </text>
            <T x={x + 66} y={y + 20} text={w.play} size={2.6} max={14} weight={800} />
          </g>
        );
      })}
      {p.coins.map((c, i) => {
        const x = 26 + (i % 7) * 26;
        const y = 22 + Math.ceil(p.notes.length / 2) * 44 + 14 + Math.floor(i / 7) * 26;
        return (
          <g key={i}>
            <circle cx={x} cy={y} r="11" fill="#fff" stroke={INK} strokeWidth="0.4" strokeDasharray={CUT} className="mk-fill2" />
            <T x={x} y={y - 1} text={c} size={4.2} weight={800} />
            <T x={x} y={y + 5.5} text={ui === "en" ? "play" : "juguete"} size={1.8} weight={400} />
          </g>
        );
      })}
      <rect x="15" y="226" width="166" height="30" rx="2" fill="none" stroke="#999" strokeWidth="0.3" />
      {p.lines.map((l, i) => (
        <text key={l} x={i % 2 ? 100 : 19} y={234 + Math.floor(i / 2) * 7} fontSize="3.6" fill={INK} fontFamily="Arial, Helvetica, sans-serif">
          {l}
        </text>
      ))}
    </Page>
  );
}

function PocketMap({ p, title, ui }: Pp<"map">) {
  const spots: [number, number][] = [
    [55, 60],
    [155, 60],
    [55, 125],
    [155, 125],
    [55, 190],
    [155, 190],
  ];
  return (
    <Page title={title} label={title} ui={ui} piece={p}>
      <rect x="15" y="22" width="180" height="200" rx="3" fill="none" stroke={INK} strokeWidth="0.4" strokeDasharray={CUT} />
      {line(105, 22, 105, 222, FOLD, "f1")}
      {line(15, 122, 195, 122, FOLD, "f2")}
      <rect x="15" y="88" width="180" height="11" fill="#e6e6e6" className="mk-road" />
      <rect x="15" y="152" width="180" height="11" fill="#e6e6e6" className="mk-road" />
      <rect x="88" y="22" width="11" height="200" fill="#e6e6e6" className="mk-road" />
      <text x="20" y="95.5" fontSize="3.4" fill={INK} fontFamily="Arial, Helvetica, sans-serif">{p.streets[0]}</text>
      <text x="20" y="159.5" fontSize="3.4" fill={INK} fontFamily="Arial, Helvetica, sans-serif">{p.streets[1]}</text>
      <text x="95" y="40" fontSize="3.4" fill={INK} fontFamily="Arial, Helvetica, sans-serif" transform="rotate(90 95 40)">{p.streets[2]}</text>
      {p.places.map((pl, i) => {
        const [x, y] = spots[i]!;
        return (
          <g key={pl}>
            <rect x={x - 26} y={y - 12} width="52" height="24" rx="2" fill="#fff" stroke={INK} strokeWidth="0.4" className="mk-fill0" />
            <T x={x} y={y} text={pl} size={4.2} max={14} />
          </g>
        );
      })}
      <circle cx="93.5" cy="212" r="3" fill={INK} />
      <T x={120} y={212} text={`★ ${p.here}`} size={3.6} max={20} />
      <rect x="15" y="226" width="166" height="30" rx="2" fill="none" stroke="#999" strokeWidth="0.3" />
      {p.phrases.map((ph, i) => (
        <text key={ph} x={i < 4 ? 19 : 100} y={233 + (i % 4) * 6.6} fontSize="3.6" fill={INK} fontFamily="Arial, Helvetica, sans-serif">
          {ph}
        </text>
      ))}
    </Page>
  );
}

function Grid({ p, title, ui }: Pp<"grid">) {
  const gw = 186;
  const gh = 236;
  const gap = 3;
  const cw = (gw - (p.cols - 1) * gap) / p.cols;
  const ch = (gh - (p.rows - 1) * gap) / p.rows;
  return (
    <Page title={title} label={title} ui={ui} piece={p}>
      {p.cards.slice(0, p.cols * p.rows).map((c, i) => {
        const x = 12 + (i % p.cols) * (cw + gap);
        const y = 20 + Math.floor(i / p.cols) * (ch + gap);
        const big = p.style === "label" || p.style === "badge";
        const n = c.lines.length + (c.head ? 1 : 0);
        const size = big ? Math.min(9, ch / 4) : Math.min(4.4, (ch - 10) / Math.max(n, 1) / 1.5);
        return (
          <g key={i}>
            {p.style === "badge" ? (
              <circle cx={x + cw / 2} cy={y + ch / 2} r={Math.min(cw, ch) / 2 - 1} fill="#fff" stroke={INK} strokeWidth="0.4" strokeDasharray={CUT} className="mk-fill0" />
            ) : p.style === "phone" ? (
              <g>
                <rect x={x + cw * 0.18} y={y + 1} width={cw * 0.64} height={ch - 2} rx="6" fill="#fff" stroke={INK} strokeWidth="0.4" strokeDasharray={CUT} />
                <rect x={x + cw * 0.22} y={y + 8} width={cw * 0.56} height={ch - 18} rx="2" fill="none" stroke="#999" strokeWidth="0.3" className="mk-fill1" />
                <circle cx={x + cw / 2} cy={y + ch - 5} r="2" fill="none" stroke={INK} strokeWidth="0.3" />
              </g>
            ) : (
              <rect x={x} y={y} width={cw} height={ch} rx={p.style === "ticket" ? 1 : 3} fill="#fff" stroke={INK} strokeWidth="0.4" strokeDasharray={CUT} className={p.style === "menu" ? "mk-fill1" : ""} />
            )}
            {p.style === "ticket" && (
              <g>
                {line(x + cw * 0.74, y + 2, x + cw * 0.74, y + ch - 2, "0.6 0.9", `stub${i}`)}
                <circle cx={x} cy={y + ch / 2} r="3" fill="#fff" stroke={INK} strokeWidth="0.3" />
                <circle cx={x + cw} cy={y + ch / 2} r="3" fill="#fff" stroke={INK} strokeWidth="0.3" />
              </g>
            )}
            {p.style === "passport" && <rect x={x + 5} y={y + 10} width={cw * 0.28} height={ch - 20} rx="2" fill="none" stroke="#999" strokeWidth="0.3" strokeDasharray="1 1" />}
            {(() => {
              const tx = p.style === "ticket" ? x + cw * 0.37 : p.style === "passport" ? x + cw * 0.64 : x + cw / 2;
              const width = (p.style === "ticket" ? cw * 0.7 : p.style === "passport" ? cw * 0.6 : p.style === "phone" ? cw * 0.52 : p.style === "badge" ? Math.min(cw, ch) * 0.72 : cw) - 6;
              const room = (p.style === "badge" ? Math.min(cw, ch) * 0.7 : ch) - (c.foot ? 14 : 8) - (p.style === "phone" ? 14 : 0);
              // Shrink until every wrapped line fits the card.
              let sz = size;
              let flat: { t: string; b: boolean; menu?: [string, string] }[] = [];
              for (; sz > 2.4; sz -= 0.2) {
                const maxc = Math.max(6, Math.floor(width / (sz * 0.55)));
                flat = [
                  ...(c.head ? wrap(c.head, maxc).map((t) => ({ t, b: true })) : []),
                  ...c.lines.flatMap((t) => (p.style === "menu" && t.includes("|") ? [{ t, b: false, menu: t.split("|") as [string, string] }] : wrap(t, maxc).map((u) => ({ t: u, b: false })))),
                ];
                if (flat.length * sz * 1.45 <= room) break;
              }
              const lh = sz * 1.45;
              const top = y + ch / 2 - ((flat.length - 1) * lh) / 2 - (c.foot ? 2.5 : 0);
              return flat.map((r, k) => {
                if (r.menu) {
                  const [item, price] = r.menu;
                  return (
                    <g key={k}>
                      <text x={x + 6} y={top + k * lh} fontSize={sz} fill={INK} dominantBaseline="middle" fontFamily="Arial, Helvetica, sans-serif">
                        {item}
                      </text>
                      <line x1={x + 8 + item.length * sz * 0.5} y1={top + k * lh + 0.6} x2={x + cw - 8 - price.length * sz * 0.55} y2={top + k * lh + 0.6} stroke="#999" strokeWidth="0.3" strokeDasharray="0.4 1" />
                      <text x={x + cw - 6} y={top + k * lh} fontSize={sz} fontWeight="800" textAnchor="end" fill={INK} dominantBaseline="middle" fontFamily="Arial, Helvetica, sans-serif">
                        {price}
                      </text>
                    </g>
                  );
                }
                return (
                  <text key={k} x={tx} y={top + k * lh} fontSize={r.b ? sz * 1.12 : sz} fontWeight={r.b || big ? 800 : 500} textAnchor="middle" dominantBaseline="middle" fill={INK} fontFamily="Arial, Helvetica, sans-serif">
                    {r.t}
                  </text>
                );
              });
            })()}
            {p.id.endsWith("-grid-home") &&
              (() => {
                const { d, size } = qrPath(`${SITE_URL}/say?k=${i}${p.id.startsWith("es-") ? "&c=es" : ""}`);
                const q = 17;
                return (
                  <g transform={`translate(${x + cw - q - 3} ${y + ch - q - 3}) scale(${q / size})`}>
                    <rect width={size} height={size} fill="#fff" />
                    <path d={d} fill="#000" shapeRendering="crispEdges" />
                  </g>
                );
              })()}
            {c.foot && <T x={x + cw / 2} y={y + ch - 5} text={c.foot} size={2.6} max={60} weight={400} />}
          </g>
        );
      })}
    </Page>
  );
}

function Poster({ p, title, ui }: Pp<"poster">) {
  const n = p.lines.length;
  const step = Math.min(30, 210 / n);
  return (
    <Page title={title} label={title} ui={ui} piece={p}>
      <rect x="12" y="20" width="186" height="24" rx="4" fill="#eee" stroke={INK} strokeWidth="0.5" className="mk-fill2" />
      <T x={105} y={32} text={p.heading} size={9} max={36} weight={800} />
      {p.lines.map(([big, small], i) => (
        <g key={big}>
          <rect x="12" y={50 + i * step} width="186" height={step - 4} rx="3" fill="none" stroke="#bbb" strokeWidth="0.3" />
          <T x={105} y={50 + i * step + step * 0.36} text={big} size={Math.min(9, step * 0.33)} max={34} weight={800} />
          <T x={105} y={50 + i * step + step * 0.72} text={small} size={Math.min(4.2, step * 0.15)} max={70} weight={500} />
        </g>
      ))}
    </Page>
  );
}

export default function MakeSheet({ p, ui }: { p: Printable; ui: "en" | "es" }) {
  const title = p.title[ui];
  switch (p.kind) {
    case "cube":
      return <Cube p={p} title={title} ui={ui} />;
    case "spinner":
      return <Spinner p={p} title={title} ui={ui} />;
    case "slider":
      return (
        <>
          <Slider p={p} title={title} ui={ui} />
          {p.map && <SliderMap p={p} title={title} ui={ui} />}
        </>
      );
    case "dominoes":
      return <Dominoes p={p} title={title} ui={ui} />;
    case "tents":
      return <Tents p={p} title={title} ui={ui} />;
    case "sort":
      return (
        <>
          <SortMat ui={ui} p={p} title={title} part={ui === "en" ? "the mat" : "el tapete"} />
          <SortCards ui={ui} p={p} title={title} part={ui === "en" ? "the cards" : "las tarjetas"} />
        </>
      );
    case "fortune":
      return <Fortune p={p} title={title} ui={ui} />;
    case "flipbook":
      return <Flipbook p={p} title={title} ui={ui} />;
    case "wheel2":
      return <Wheel2 p={p} title={title} ui={ui} />;
    case "clock":
      return <Clock p={p} title={title} ui={ui} />;
    case "faces":
      return <Faces p={p} title={title} ui={ui} />;
    case "tree":
      return <Tree p={p} title={title} ui={ui} />;
    case "body":
      return <Body p={p} title={title} ui={ui} />;
    case "board":
      return <Board p={p} title={title} ui={ui} />;
    case "bingo":
      return <Bingo p={p} title={title} ui={ui} />;
    case "money":
      return <Money p={p} title={title} ui={ui} />;
    case "map":
      return <PocketMap p={p} title={title} ui={ui} />;
    case "grid":
      return <Grid p={p} title={title} ui={ui} />;
    case "poster":
      return <Poster p={p} title={title} ui={ui} />;
  }
}

/** A 20-30 minute lesson plan for any piece (28 Dec, #31), and the note for cover staff (#32). */
export function lessonPlan(p: Printable, ui: Ui, how: { mins: number; play: { en: string; es: string }[] }): string[] {
  const en = ui === "en";
  const three = phrasesOf(p).slice(0, 3).join(" · ");
  return en
    ? [
        `1. Warm-up (3 min): say these, the class repeats twice, then pairs say them to each other: ${three}`,
        `2. Show it (3 min): play one round with a pupil in front of the class: ${how.play[0]?.en ?? ""}`,
        `3. Make it (${how.mins} min): cut, fold and build, in pairs.`,
        "4. Speak (10 min): pairs follow the strip at the foot of the sheet: listen first, full sentences, ask it back, then again without looking. Swap roles halfway.",
        `5. Wrap-up (3 min): at the door, each pupil says «I can now ${p.canNow}» and one phrase, without looking.`,
        "Cover staff: no Spanish needed. The QR code on the sheet opens the on-screen version, where the voice says every phrase.",
      ]
    : [
        `1. Calentamiento (3 min): di estas frases; la clase las repite dos veces y luego en parejas: ${three}`,
        `2. Muéstralo (3 min): juega una ronda con un alumno delante de la clase: ${how.play[0]?.es ?? ""}`,
        `3. Móntalo (${how.mins} min): recortar, doblar y montar, en parejas.`,
        "4. A hablar (10 min): las parejas siguen la franja del pie de la hoja: escuchar primero, frases completas, preguntar también y otra vez sin mirar. Cambiad de papel a la mitad.",
        `5. Cierre (3 min): en la puerta, cada alumno dice «Ya sé ${p.canNow}» y una frase, sin mirar.`,
        "Para el profesor sustituto: no hace falta saber inglés. El código QR de la hoja abre la versión en pantalla, donde la voz dice cada frase.",
      ];
}

/** The teacher's key and lesson plan (28 Dec): a separate page, printed only on request (the cover pack). */
export function MakeKey({ p, ui, how }: { p: Printable; ui: Ui; how: { mins: number; play: { en: string; es: string }[] } }) {
  const w = WORDS[ui];
  const en = ui === "en";
  const title = `${p.title[ui]} · ${w.key}`;
  const answers: string[] =
    p.kind === "cube"
      ? p.faces.map(([q, f], i) => `${i + 1}. ${q}${f ? ` → ${f}` : ""}`)
      : p.kind === "spinner"
        ? [...p.items.map((it) => p.frame.replace("___", it)), ...(p.script ?? []).map(([who, l]) => `${who}: ${l}`), ...(p.problem ? [`⚠ ${p.problem[0]} → ${p.problem[1]}`] : [])]
        : p.kind === "slider"
          ? [...p.items.map((it) => `${p.before} ${it}${p.after}`), ...(p.map?.phrases ?? [])]
          : p.kind === "dominoes"
            ? p.pairs.map(([q, a], i) => `${i + 1}. ${q} → ${a}`)
            : p.kind === "tents"
              ? p.cards.flatMap((c) => [`${c.role} (${c.situation})`, ...c.lines.map((l) => `   ${l}`), `   ✓ ${c.goal}`])
              : p.kind === "sort"
                ? [
                    ...p.heads.map((h, k) => `${h} (${p.frames[k]}): ${p.cards.filter((c) => c[1] === k).map((c) => c[0]).join(", ")}`),
                    ...p.cards.map((c) => `${p.frames[c[1]].replace("…", "")} ${c[0]}: ${c[2]}`),
                    ...(p.both ?? []).map((b) => `${b.word}: ${b.a}; ${b.b}`),
                  ]
                : p.kind === "wheel2"
                  ? p.examples.map(([a, b]) => `${a} → ${b}`)
                  : p.kind === "bingo"
                    ? [en ? "Caller's list (say each in a sentence, tick as you go):" : "Lista para cantar (di cada una en una frase y márcala):", ...p.words.map((x) => `☐ ${x}`)]
                    : p.kind === "fortune"
                      ? [`${en ? "Colours" : "Colores"}: ${p.colours.join(", ")}`, ...p.questions.map((q, i) => `${i + 1}. ${q}`)]
                      : phrasesOf(p);
  const rows: { t: string; b?: boolean }[] = [
    { t: en ? "Lesson plan (about 25 minutes)" : "Plan de clase (unos 25 minutos)", b: true },
    ...lessonPlan(p, ui, how).map((t) => ({ t })),
    { t: "" },
    { t: en ? "Answers and every phrase" : "Respuestas y todas las frases", b: true },
    ...answers.map((t) => ({ t })),
  ];
  const lines = rows.flatMap((r) => (r.t ? wrap(r.t, 96).map((t, i) => ({ t: i ? `   ${t}` : t, b: r.b })) : [{ t: "", b: false }]));
  const small = lines.length > 34;
  const size = small ? 3 : 3.6;
  const step = small ? Math.min(5.6, 236 / lines.length) : 6.6;
  return (
    <Page title={title} label={title} ui={ui}>
      {lines.map((r, i) => (
        <text key={i} x="14" y={26 + i * step} fontSize={size} fontWeight={r.b ? 800 : 400} fill={INK} fontFamily="Arial, Helvetica, sans-serif">
          {r.t}
        </text>
      ))}
    </Page>
  );
}
