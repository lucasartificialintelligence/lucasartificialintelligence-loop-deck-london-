"use client";
import { weekLabel } from "./weekly-challenge";
/**
 * The result picture (27 Dec, growth #5): a square card drawn on the phone, to share on WhatsApp or Instagram.
 * It shows the score, the mode and the site, and nothing about the person. Our own drawing.
 */
export type CardInput = { ui: "en" | "es"; course: "en" | "es"; right: number; mode: "normal" | "cold" | "week"; week?: string; site: string };

export function cardLines(c: CardInput): { big: string; line: string; mode: string; ask: string } {
  const en = c.ui === "en";
  const lang = c.course === "es" ? (en ? "Spanish" : "español") : en ? "English" : "inglés";
  const mode =
    c.mode === "week" ? (en ? `Weekly challenge · ${weekLabel(c.week ?? "", "en")}` : `Reto de la semana · ${weekLabel(c.week ?? "", "es")}`) : c.mode === "cold" ? (en ? "Cold start: no clues, 4 seconds each" : "En frío: sin pistas, 4 segundos cada una") : en ? "60 seconds, no prep" : "60 segundos, sin preparación";
  return {
    big: String(c.right),
    line: en ? `sentences said out loud in ${lang} in 60 seconds` : `frases dichas en voz alta en ${lang} en 60 segundos`,
    mode,
    ask: en ? "Can you beat it?" : "¿Lo superas?",
  };
}

/** Draw the card and return it as a PNG file, or null if this browser can't draw. */
export async function drawCard(c: CardInput): Promise<File | null> {
  if (typeof document === "undefined") return null;
  const S = 1080;
  const cv = document.createElement("canvas");
  cv.width = S;
  cv.height = S;
  const g = cv.getContext("2d");
  if (!g) return null;
  const t = cardLines(c);
  const bg = g.createLinearGradient(0, 0, S, S);
  bg.addColorStop(0, c.mode === "cold" ? "#0c4a6e" : "#3b1d6e");
  bg.addColorStop(1, c.mode === "cold" ? "#1e3a8a" : "#14112b");
  g.fillStyle = bg;
  g.fillRect(0, 0, S, S);
  // Confetti dots.
  const dots = ["#f472b6", "#fbbf24", "#34d399", "#60a5fa"];
  for (let i = 0; i < 40; i++) {
    g.fillStyle = dots[i % 4]!;
    g.beginPath();
    g.arc((i * 137) % S, ((i * 89) % 220) + 20, 7, 0, Math.PI * 2);
    g.fill();
  }
  // Bolt badge.
  g.fillStyle = c.mode === "cold" ? "#38bdf8" : "#f59e0b";
  g.beginPath();
  g.arc(S / 2, 330, 92, 0, Math.PI * 2);
  g.fill();
  g.font = "120px system-ui, sans-serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(c.mode === "cold" ? "🧊" : c.mode === "week" ? "🏆" : "⚡", S / 2, 336);
  g.fillStyle = "#fff";
  g.font = "800 260px system-ui, sans-serif";
  g.fillText(t.big, S / 2, 590);
  g.font = "600 46px system-ui, sans-serif";
  wrap(g, t.line, S / 2, 760, 880, 56);
  g.fillStyle = "#c4b5fd";
  g.font = "600 38px system-ui, sans-serif";
  g.fillText(t.mode, S / 2, 880);
  g.fillStyle = "#fde68a";
  g.font = "800 50px system-ui, sans-serif";
  g.fillText(t.ask, S / 2, 950);
  g.fillStyle = "#a9a3d6";
  g.font = "500 32px system-ui, sans-serif";
  g.fillText(`Loop Deck · ${c.site}`, S / 2, 1030);
  const blob = await new Promise<Blob | null>((res) => cv.toBlob(res, "image/png"));
  return blob ? new File([blob], "loopdeck-60-seconds.png", { type: "image/png" }) : null;
}

function wrap(g: CanvasRenderingContext2D, text: string, x: number, y: number, max: number, lh: number) {
  const words = text.split(" ");
  const lines: string[] = [];
  let cur = "";
  for (const w of words) {
    const t = cur ? `${cur} ${w}` : w;
    if (g.measureText(t).width > max && cur) {
      lines.push(cur);
      cur = w;
    } else cur = t;
  }
  if (cur) lines.push(cur);
  lines.forEach((l, i) => g.fillText(l, x, y + (i - (lines.length - 1) / 2) * lh));
}
