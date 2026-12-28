/**
 * Cut-and-make sheets (28 Dec): each printable drawn as true-size A4 SVG (millimetres), black and white friendly.
 * Dashed = cut, dotted = fold. Text never sits on a picture. Server component: no script needed to print.
 */
import { RULES, type Printable } from "@/content/printables";

const W = 210;
const H = 297;
const CUT = "2.4 1.6";
const FOLD = "0.6 1.2";
const INK = "#111";
/** The sheet's own small words, in the language the course reads. */
const WORDS = {
  en: { cut: "cut", fold: "fold", glue: "glue", slit: "slit", pull: "pull", foot: "Loop Deck · lucasdeck.com · speak first: this sheet supports the app; it isn't an assessment · free to copy for your class", under: "Fold under ↓ answers", partner: "▲ your partner sees this side", you: "▼ you see this side", lines: "Your lines", both: "Tricky ones: both work, the meaning changes", key: "Teacher's key", check: "Self-check:", c1: "I understood the question", c2: "I answered without reading", c3: "Full sentences, and I asked back", pnote: "Partner:", p1: "Clear", p2: "Mostly clear", p3: "Again, slower", can: "I can now", snd: "Sound to watch:", map: "The map" },
  es: { cut: "cortar", fold: "doblar", glue: "pegar", slit: "ranura", pull: "tira", foot: "Loop Deck · lucasdeck.com · primero hablar: esta hoja acompaña a la app; no es un examen · gratis para copiar en tu clase", under: "Dobla hacia atrás ↓ respuestas", partner: "▲ esta cara la ve tu compañero", you: "▼ esta cara la ves tú", lines: "Tus frases", both: "Las difíciles: valen las dos, cambia el significado", key: "Clave para el profesor", check: "Me evalúo:", c1: "Entendí la pregunta", c2: "Contesté sin leer", c3: "Frases completas, y pregunté también", pnote: "Compañero:", p1: "Claro", p2: "Casi claro", p3: "Otra vez, más despacio", can: "Ya sé", snd: "Sonido del día:", map: "El mapa" },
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
      {piece && <Strip p={piece} ui={ui} />}
    </svg>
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
      <rect x="10" y={y - 6} width="190" height="27" rx="2" fill="#f6f6f6" stroke="#bbb" strokeWidth="0.3" />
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
      <rect x="20" y="56" width="170" height="38" rx="3" fill="none" stroke="#999" strokeWidth="0.3" />
      {p.script.map(([who, l], i) => (
        <text key={i} x="25" y={63 + i * 6.5} fontSize="3.8" fill={INK} fontFamily="Arial, Helvetica, sans-serif">
          <tspan fontWeight="800">{who}:</tspan> {l}
        </text>
      ))}
      <text x="25" y={63 + p.script.length * 6.5 + 2} fontSize="3.4" fill={INK} fontFamily="Arial, Helvetica, sans-serif">
        <tspan fontWeight="800">⚠ {p.script[0]![0]}:</tspan> {p.problem[0]} <tspan fontWeight="800">→</tspan> {p.problem[1]}
      </text>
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
      {p.map.places.map((pl, i) => {
        const [x, y] = spots[i]!;
        return (
          <g key={pl}>
            <rect x={x - 26} y={y - 12} width="52" height="24" rx="2" fill="#fff" stroke={INK} strokeWidth="0.4" />
            <T x={x} y={y} text={pl} size={4.4} max={14} />
          </g>
        );
      })}
      <circle cx="105" cy="205" r="3" fill={INK} />
      <T x={105} y={199} text={`★ ${p.map.here}`} size={3.6} max={30} />
      <rect x="15" y="216" width="180" height="42" rx="3" fill="none" stroke="#999" strokeWidth="0.3" />
      {p.map.phrases.map((ph, i) => (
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
          <SliderMap p={p} title={title} ui={ui} />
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
  }
}

/** The teacher's key (28 Dec, Gemini: "zero-prep for cover staff"): a separate page, printed only on request. */
export function MakeKey({ p, ui }: { p: Printable; ui: Ui }) {
  const w = WORDS[ui];
  const title = `${p.title[ui]} · ${w.key}`;
  const rows: string[] =
    p.kind === "cube"
      ? p.faces.map(([q, f], i) => `${i + 1}. ${q} → ${f}`)
      : p.kind === "spinner"
        ? [...p.items.map((it) => p.frame.replace("___", it)), ...p.script.map(([who, l]) => `${who}: ${l}`), `⚠ ${p.problem[0]} → ${p.problem[1]}`]
        : p.kind === "slider"
          ? [...p.items.map((it) => `${p.before} ${it}${p.after}`), ...p.map.phrases]
          : p.kind === "dominoes"
            ? p.pairs.map(([q, a], i) => `${i + 1}. ${q} → ${a}`)
            : p.kind === "tents"
              ? p.cards.flatMap((c) => [`${c.role} (${c.situation})`, ...c.lines.map((l) => `   ${l}`), `   ✓ ${c.goal}`])
              : [
                  ...p.heads.map((h, k) => `${h} (${p.frames[k]}): ${p.cards.filter((c) => c[1] === k).map((c) => c[0]).join(", ")}`),
                  ...p.cards.map((c) => `${p.frames[c[1]].replace("…", "")} ${c[0]}: ${c[2]}`),
                  ...(p.both ?? []).map((b) => `${b.word}: ${b.a}; ${b.b}`),
                ];
  const size = rows.length > 24 ? 3.4 : 4.2;
  const step = rows.length > 24 ? 7.2 : 9;
  return (
    <Page title={title} label={title} ui={ui} piece={p}>
      {rows.map((r, i) => (
        <text key={i} x="16" y={28 + i * step} fontSize={size} fill={INK} fontFamily="Arial, Helvetica, sans-serif">
          {r}
        </text>
      ))}
    </Page>
  );
}
