"use client";
/**
 * Calibration, for the course's author: the learners who share scores (anonymous devices), their meters and readiness.
 * Label the ones you know (a beginner, an intermediate, a fluent bilingual) and the page suggests a goal pass mark and
 * readiness weights that separate them (lib/calibration.ts suggest). Labels stay on this computer. Studio PIN required.
 */
import { useState } from "react";
import { CALIBRATION, suggest, type DeviceRow, type Level } from "@/lib/calibration";

const KEY = "loopdeck.studio.levels";

export default function Calibrate() {
  const [pin, setPin] = useState("");
  const [rows, setRows] = useState<DeviceRow[] | null>(null);
  const [levels, setLevels] = useState<Record<string, Level>>({});
  const [msg, setMsg] = useState("");
  const load = async () => {
    const r = await fetch("/api/studio/calibrate", { headers: { "x-studio-pin": pin } });
    const j = (await r.json()) as { rows?: DeviceRow[]; error?: string };
    if (j.error) return setMsg(j.error);
    setRows(j.rows || []);
    try {
      setLevels(JSON.parse(localStorage.getItem(KEY) || "{}") as Record<string, Level>);
    } catch {
      /* none */
    }
  };
  const label = (d: string, l: Level | "") => {
    const next = { ...levels };
    if (l) next[d] = l;
    else delete next[d];
    setLevels(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* private mode */
    }
  };
  const pc = (x: number | null) => (x === null ? "—" : `${x}%`);
  const s = rows ? suggest(rows.map((r) => ({ ...r, level: levels[r.device] }))) : null;

  if (!rows)
    return (
      <section className="card">
        <h1>Calibrar</h1>
        <input type="password" value={pin} onChange={(e) => setPin(e.target.value)} placeholder="PIN" onKeyDown={(e) => e.key === "Enter" && void load()} />
        <div className="row">
          <button className="btn" onClick={() => void load()}>
            Ver
          </button>
        </div>
        {msg && <p className="flag">{msg}</p>}
      </section>
    );
  return (
    <>
      <h1>Calibrar las notas</h1>
      <p className="note">
        Ahora: módulo {CALIBRATION.modulePass}%, pruebas {CALIBRATION.checkPass}%, objetivo {CALIBRATION.goalPass}%, pesos hablar {CALIBRATION.weights.speaking} · oído {CALIBRATION.weights.ear} · ritmo {CALIBRATION.weights.rhythm} · hábitos {CALIBRATION.weights.habits}. Etiqueta a los alumnos que conoces (pídeles que compartan sus notas en Ajustes) y verás la sugerencia.
      </p>
      <section className="card">
        <h3>Sugerencia</h3>
        {s ? (
          <>
            <p>
              Nota del objetivo: <strong>{s.pass}%</strong> · Pesos: hablar {s.weights.speaking}, oído {s.weights.ear}, ritmo {s.weights.rhythm}, hábitos {s.weights.habits}
            </p>
            <p className="note">{s.note} Para aplicarlo, cambia los números en lib/calibration.ts (o pídeselo a Claude).</p>
          </>
        ) : (
          <p className="note">Etiqueta al menos un principiante y un bilingüe con soltura.</p>
        )}
      </section>
      <section className="card">
        {!rows.length && <p className="note">Nadie comparte notas todavía.</p>}
        {rows.map((r) => (
          <div key={r.device} className="seg">
            <div>
              <strong>
                {r.device} · {pc(r.index)}
              </strong>
              <small className="note">
                {" "}
                {r.attempts} intentos · hablar {pc(r.meters.speaking)} · oído {pc(r.meters.ear)} · ritmo {pc(r.meters.rhythm)} · hábitos {pc(r.meters.habits)}
              </small>
            </div>
            <select value={levels[r.device] || ""} onChange={(e) => label(r.device, e.target.value as Level | "")}>
              <option value="">—</option>
              <option value="beginner">Principiante</option>
              <option value="intermediate">Intermedio</option>
              <option value="fluent">Con soltura</option>
            </select>
          </div>
        ))}
      </section>
    </>
  );
}
