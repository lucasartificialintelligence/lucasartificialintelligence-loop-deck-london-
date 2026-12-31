"use client";
/**
 * Completion badges (31 Dec): a badge for each thing you've completed in Loop Deck: stages, boss levels and
 * milestones. Every badge says "completed", never "certified": Loop Deck isn't an exam body, and its levels are
 * estimates. Made on this phone from what's stored here; no name, no account. For an official certificate, /exams.
 */
import { useEffect, useMemo, useState } from "react";
import { COURSE_MAP } from "@/content/course-map";
import { readBadges } from "@/lib/course-progress";
import { milestones, DIARY_KEY } from "@/components/More3";
import { readMine } from "@/components/LearnerExtras";
import { readSpoken } from "@/lib/spoken";
import { tries } from "@/lib/traps";

type C = "en" | "es";
export type Badge = { id: string; icon: string; title: string; kind: "stage" | "boss" | "milestone"; at?: string };
export const COMPLETED = { en: "COMPLETED", es: "COMPLETADO" };

const get = <X,>(k: string, d: X): X => {
  try {
    return (JSON.parse(localStorage.getItem(k) || "null") as X) ?? d;
  } catch {
    return d;
  }
};

export function collectBadges(course: C, d: { stages: Record<string, string>; boss: Record<string, string>; ms: ReturnType<typeof milestones> }): Badge[] {
  const ui = course === "es" ? "en" : "es";
  const out: Badge[] = [];
  for (const s of COURSE_MAP[course]) {
    const at = d.stages[`${course}:${s.id}`];
    if (at) out.push({ id: `stage-${s.id}`, icon: "🏅", title: `${s.cefr} · ${s.title[ui]}`, kind: "stage", at });
  }
  for (const s of COURSE_MAP[course]) {
    const at = d.boss[`${course}:${s.id}`];
    if (at) out.push({ id: `boss-${s.id}`, icon: "⚔️", title: `${ui === "en" ? "Boss level" : "Nivel final"} ${s.cefr}`, kind: "boss", at });
  }
  for (const m of d.ms) if (m.done) out.push({ id: `ms-${m.id}`, icon: m.icon, title: m[ui], kind: "milestone" });
  return out;
}

/** The badge as a self-contained SVG: a medal with the icon, the word "completed", the title and the date. */
export function badgeSvg(b: Badge, course: C): string {
  const ui = course === "es" ? "en" : "es";
  const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
  const date = b.at ? new Date(b.at).toLocaleDateString(ui === "en" ? "en-GB" : "es-ES", { day: "numeric", month: "long", year: "numeric" }) : "";
  const title = b.title.length > 28 ? `${b.title.slice(0, 27)}…` : b.title;
  const colour = b.kind === "stage" ? "#7c5cff" : b.kind === "boss" ? "#d9534f" : "#2f8f5b";
  return `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600"><rect width="600" height="600" rx="48" fill="#14112b"/><circle cx="300" cy="235" r="150" fill="${colour}"/><circle cx="300" cy="235" r="128" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="4 10"/><text x="300" y="275" font-size="120" text-anchor="middle">${b.icon}</text><text x="300" y="440" font-family="system-ui,sans-serif" font-size="40" font-weight="800" fill="#fff" text-anchor="middle" letter-spacing="6">${COMPLETED[ui]}</text><text x="300" y="490" font-family="system-ui,sans-serif" font-size="30" fill="#e8e2ff" text-anchor="middle">${esc(title)}</text><text x="300" y="530" font-family="system-ui,sans-serif" font-size="22" fill="#b9adf0" text-anchor="middle">${esc(date)}</text><text x="300" y="572" font-family="system-ui,sans-serif" font-size="20" fill="#8f84c7" text-anchor="middle">Loop Deck</text></svg>`;
}

async function svgToPng(svg: string): Promise<string> {
  const img = new Image();
  img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  await img.decode();
  const c = document.createElement("canvas");
  c.width = 600;
  c.height = 600;
  c.getContext("2d")!.drawImage(img, 0, 0);
  return c.toDataURL("image/png");
}

export function Badges({ course }: { course: C }) {
  const en = course === "es";
  const [list, setList] = useState<Badge[] | null>(null);
  useEffect(() => {
    const ms = milestones(course, {
      answers: tries(course).length,
      spokenSecs: readSpoken(course).secs,
      boss: Object.keys(get<Record<string, string>>("loopdeck.boss", {})).filter((k) => k.startsWith(`${course}:`)).length,
      scenesNoHint: 0,
      phrases: readMine(course).length,
      weeks: Object.keys(get(`${DIARY_KEY}.${course}`, {})).length,
    });
    setList(collectBadges(course, { stages: readBadges(), boss: get("loopdeck.boss", {}), ms }));
  }, [course]);
  if (!list) return null;
  if (!list.length)
    return (
      <p className="card">
        {en ? "No badges yet. Your first one comes with your first line spoken." : "Aún no hay insignias. La primera llega con tu primera frase dicha."}{" "}
        <a href={`/next${course === "es" ? "?c=es" : ""}`}>{en ? "Start →" : "Empieza →"}</a>
      </p>
    );
  return (
    <div className="badges">
      {list.map((b) => (
        <BadgeCard key={b.id} b={b} course={course} />
      ))}
    </div>
  );
}

function BadgeCard({ b, course }: { b: Badge; course: C }) {
  const en = course === "es";
  const svg = useMemo(() => badgeSvg(b, course), [b, course]);
  const [png, setPng] = useState("");
  useEffect(() => {
    let live = true;
    svgToPng(svg)
      .then((u) => live && setPng(u))
      .catch(() => {});
    return () => {
      live = false;
    };
  }, [svg]);
  return (
    <figure className="badge-card">
      <img src={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`} alt={`${en ? "Completed" : "Completado"}: ${b.title}`} width={220} height={220} />
      <figcaption>
        {png && (
          <a className="btn ghost small" download={`loop-deck-${b.id}.png`} href={png}>
            ⬇️ {en ? "Save" : "Guardar"}
          </a>
        )}
      </figcaption>
    </figure>
  );
}
