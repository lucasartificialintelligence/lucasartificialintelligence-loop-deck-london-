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
import { readPacks } from "@/lib/packs";
import { PACKS } from "@/content/countries";

type C = "en" | "es";
export type Badge = { id: string; icon: string; title: string; kind: "stage" | "boss" | "milestone" | "pack"; at?: string };
export const COMPLETED = { en: "COMPLETED", es: "COMPLETADO" };

const get = <X,>(k: string, d: X): X => {
  try {
    return (JSON.parse(localStorage.getItem(k) || "null") as X) ?? d;
  } catch {
    return d;
  }
};

export function collectBadges(course: C, d: { stages: Record<string, string>; boss: Record<string, string>; ms: ReturnType<typeof milestones>; packs?: Partial<Record<string, string>> }): Badge[] {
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
  if (course === "es")
    for (const p of PACKS) {
      const at = d.packs?.[p.id];
      if (at) out.push({ id: `pack-${p.id}`, icon: p.flag, title: `${ui === "en" ? "Pack" : "Paquete"}: ${p.name}`, kind: "pack", at });
    }
  return out;
}

/** The badge as a self-contained SVG: a medal with the icon, the word "completed", the title and the date. */
export function badgeSvg(b: Badge, course: C): string {
  const ui = course === "es" ? "en" : "es";
  const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
  const date = b.at ? new Date(b.at).toLocaleDateString(ui === "en" ? "en-GB" : "es-ES", { day: "numeric", month: "long", year: "numeric" }) : "";
  const title = b.title.length > 28 ? `${b.title.slice(0, 27)}…` : b.title;
  const colour = b.kind === "stage" ? "#7c5cff" : b.kind === "boss" ? "#d9534f" : b.kind === "pack" ? "#c27c0e" : "#2f8f5b";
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
  const [signing, setSigning] = useState(false);
  useEffect(() => {
    fetch("/api/badges/status")
      .then((r) => r.json() as Promise<{ on?: boolean }>)
      .then((j) => setSigning(!!j.on))
      .catch(() => setSigning(false));
  }, []);
  useEffect(() => {
    const ms = milestones(course, {
      answers: tries(course).length,
      spokenSecs: readSpoken(course).secs,
      boss: Object.keys(get<Record<string, string>>("loopdeck.boss", {})).filter((k) => k.startsWith(`${course}:`)).length,
      scenesNoHint: 0,
      phrases: readMine(course).length,
      weeks: Object.keys(get(`${DIARY_KEY}.${course}`, {})).length,
    });
    setList(collectBadges(course, { stages: readBadges(), boss: get("loopdeck.boss", {}), ms, packs: readPacks() }));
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
        <BadgeCard key={b.id} b={b} course={course} signing={signing} />
      ))}
    </div>
  );
}

function BadgeCard({ b, course, signing }: { b: Badge; course: C; signing: boolean }) {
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
      <img className="keep" src={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`} alt={`${en ? "Completed" : "Completado"}: ${b.title}`} width={220} height={220} />
      <figcaption>
        {png && (
          <a className="btn ghost small" download={`loop-deck-${b.id}.png`} href={png}>
            ⬇️ {en ? "Save" : "Guardar"}
          </a>
        )}
        {signing && <MakeVerifiable b={b} course={course} />}
      </figcaption>
    </figure>
  );
}

/* ---------- Verifiable: an Open Badges 3.0 credential signed by Loop Deck (adults only, nothing stored) ---------- */
function MakeVerifiable({ b, course }: { b: Badge; course: C }) {
  const en = course === "es";
  const [open, setOpen] = useState(false);
  const [adult, setAdult] = useState(false);
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [jwt, setJwt] = useState("");
  const make = async () => {
    setBusy(true);
    setErr("");
    try {
      const r = await fetch("/api/badges/issue", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ course, badge: b.id, at: b.at ?? new Date().toISOString(), name: name.trim() || undefined, adult }) });
      const j = (await r.json()) as { jwt?: string; error?: string };
      if (!r.ok || !j.jwt) throw new Error(j.error ?? "error");
      setJwt(j.jwt);
    } catch (e) {
      const m = (e as Error).message;
      setErr(m === "name" ? (en ? "Use letters only for the name (up to 60)." : "Usa solo letras en el nombre (hasta 60).") : m === "slow" ? (en ? "Too many at once: wait a minute." : "Demasiadas a la vez: espera un minuto.") : en ? "That didn't work. Try again later." : "No ha funcionado. Inténtalo más tarde.");
    } finally {
      setBusy(false);
    }
  };
  if (!open)
    return (
      <button className="linklike small" onClick={() => setOpen(true)}>
        ✅ {en ? "Make it checkable online" : "Hazla comprobable en línea"}
      </button>
    );
  const link = jwt ? `${location.origin}/verify#${jwt}` : "";
  return (
    <div className="verif card">
      {jwt ? (
        <>
          <p className="small">✅ {en ? "Signed by Loop Deck. Anyone can check it with this link:" : "Firmada por Loop Deck. Cualquiera puede comprobarla con este enlace:"}</p>
          <p className="row">
            <button className="btn small" onClick={() => void navigator.clipboard?.writeText(link)}>
              📋 {en ? "Copy the check link" : "Copia el enlace"}
            </button>
            <a className="btn ghost small" download={`loop-deck-${b.id}.jwt`} href={`data:application/jwt;charset=utf-8,${encodeURIComponent(jwt)}`}>
              ⬇️ {en ? "Download (Open Badges 3.0)" : "Descargar (Open Badges 3.0)"}
            </a>
          </p>
          <p className="small muted">{en ? "Loop Deck keeps no copy. Save the link or the file: if you lose both, make the badge again." : "Loop Deck no guarda copia. Guarda el enlace o el archivo: si pierdes los dos, vuelve a hacer la insignia."}</p>
        </>
      ) : (
        <>
          <p className="small">{en ? "Loop Deck signs this badge so an employer or school can check it's genuine and unchanged. It will say the completion was recorded on your own device and not supervised." : "Loop Deck firma esta insignia para que una empresa o un centro comprueben que es auténtica y no se ha cambiado. Dirá que se registró en tu propio dispositivo y sin supervisión."}</p>
          <label className="small">
            <input type="checkbox" checked={adult} onChange={(e) => setAdult(e.target.checked)} /> {en ? "I'm 18 or over" : "Tengo 18 años o más"}
          </label>
          <label className="small">
            {en ? "Your name on the badge (optional)" : "Tu nombre en la insignia (opcional)"} <input value={name} maxLength={60} onChange={(e) => setName(e.target.value)} autoComplete="name" />
          </label>
          <p className="small muted">{en ? "The name is only written into your badge; Loop Deck doesn't keep it." : "El nombre solo se escribe en tu insignia; Loop Deck no lo guarda."}</p>
          <button className="btn small" disabled={!adult || busy} onClick={() => void make()}>
            {busy ? "…" : en ? "Sign my badge" : "Firma mi insignia"}
          </button>
          {err && (
            <p className="small" role="alert">
              {err}
            </p>
          )}
        </>
      )}
    </div>
  );
}
