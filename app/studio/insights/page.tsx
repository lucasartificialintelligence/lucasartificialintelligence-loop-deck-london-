"use client";
/**
 * Course insights: which lines learners find hardest, from the scores they chose to share (studio PIN required); which
 * habits trip people in which lesson; and, from the scripts themselves, which habits each module practises.
 */
import { groupRequests } from "@/lib/usage-view";
import { useState } from "react";
import type { Insight } from "@/lib/insights";
import { impact, tagCoverage } from "@/lib/studio-tools";
import { ALL_LESSONS } from "@/lib/lessons-list";
import { TAG_ES } from "@/lib/tags-es";
import type { Tag } from "@/lib/types";

type Matrix = { lessons: string[]; tags: string[]; cell: Record<string, Record<string, number>> };
const heat = (n: number, max: number) => (n ? `color-mix(in srgb, var(--bad) ${Math.round(15 + (n / Math.max(1, max)) * 70)}%, transparent)` : "transparent");

type Pilot = { role: string; size: string; course: string; term: string; email: string; note: string | null; created_at: string };

export default function Insights() {
  const [pin, setPin] = useState("");
  const [data, setData] = useState<{ total: number; rows: Insight[]; lost: { lesson: string; segment: string; count: number }[]; matrix: Matrix | null; funnel: { lesson: string; devices: number; drop: number | null }[] } | null>(null);
  const [msg, setMsg] = useState("");
  const [byImpact, setByImpact] = useState(true);
  const load = async () => {
    const r = await fetch("/api/studio/insights", { headers: { "x-studio-pin": pin } });
    const j = (await r.json()) as { total?: number; rows?: Insight[]; lost?: { lesson: string; segment: string; count: number }[]; matrix?: Matrix; funnel?: { lesson: string; devices: number; drop: number | null }[]; error?: string };
    if (j.error) return setMsg(j.error);
    setData({ total: j.total || 0, rows: j.rows || [], lost: j.lost || [], matrix: j.matrix || null, funnel: j.funnel || [] });
    const q = (await (await fetch("/api/requests", { headers: { "x-studio-pin": pin } })).json().catch(() => ({}))) as { requests?: { text: string; context: string | null; created_at: string }[] };
    setAsks(q.requests || []);
    const pl = (await (await fetch("/api/pilot", { headers: { "x-studio-pin": pin } })).json().catch(() => ({}))) as { pilots?: Pilot[] };
    setPilots(pl.pilots || []);
  };
  const [pilots, setPilots] = useState<Pilot[]>([]);
  const [asks, setAsks] = useState<{ text: string; context: string | null; created_at: string }[]>([]);
  const rows = data ? (byImpact ? [...data.rows].sort((a, b) => impact(b) - impact(a)) : data.rows) : [];
  const m = data?.matrix;
  const mMax = m ? Math.max(1, ...m.lessons.flatMap((l) => m.tags.map((t) => m.cell[l]?.[t] || 0))) : 1;
  const cov = tagCoverage(ALL_LESSONS);
  const cMax = Math.max(1, ...cov.rows.flatMap((r) => Object.values(r.counts)));
  return (
    <>
      <h1>Lo más difícil del curso</h1>
      <p className="note">De las notas que los alumnos eligieron compartir (sin audio ni nombres). Solo líneas con 3 intentos o más.</p>
      {!data ? (
        <section className="card">
          <input type="password" value={pin} onChange={(e) => setPin(e.target.value)} placeholder="PIN" onKeyDown={(e) => e.key === "Enter" && void load()} />
          <div className="row">
            <button className="btn" onClick={() => void load()}>
              Ver
            </button>
          </div>
          {msg && <p className="flag">{msg}</p>}
        </section>
      ) : (
        <>
          <section className="card">
            <p className="note">{data.total} intentos compartidos.</p>
            <label className="check">
              <input type="checkbox" checked={byImpact} onChange={(e) => setByImpact(e.target.checked)} /> Ordenar por impacto (intentos × lo que falta hasta 85%): lo que más alumnos atasca, primero
            </label>
            {!rows.length && <p>Todavía no hay suficientes intentos.</p>}
            {rows.map((r) => (
              <div key={`${r.lesson}${r.segment}`} className="seg">
                <div>
                  <strong>
                    {r.lesson} · {r.segment}
                  </strong>
                  <small>
                    {" "}
                    {r.attempts} intentos · {r.flagged}% con un hábito marcado{r.topFlag ? ` (${r.topFlag})` : ""}
                    {byImpact ? ` · impacto ${Math.round(impact(r))}` : ""}
                  </small>
                </div>
                <strong style={{ color: r.average < 60 ? "var(--bad)" : r.average < 75 ? "var(--near)" : "var(--ok)" }}>{r.average}%</strong>
              </div>
            ))}
            <h3 style={{ marginTop: 18 }}>Dónde se paran (módulos 1–12, solo quien comparte sus notas)</h3>
            {!data.funnel.some((f) => f.devices) && <p className="note">Nadie todavía.</p>}
            {data.funnel.some((f) => f.devices) &&
              data.funnel.map((f) => (
                <div key={f.lesson} className="seg">
                  <div>{f.lesson}</div>
                  <strong style={{ color: f.drop !== null && f.drop >= 40 ? "var(--bad)" : undefined }}>
                    {f.devices} {f.drop !== null && f.drop > 0 ? `· −${f.drop}%` : ""}
                  </strong>
                </div>
              ))}
            <h3 style={{ marginTop: 18 }}>Dónde dicen que se perdieron</h3>
            {!data.lost.length && <p className="note">Nadie todavía.</p>}
            {data.lost.map((r) => (
              <div key={`${r.lesson}${r.segment}`} className="seg">
                <div>
                  {r.lesson} · {r.segment}
                </div>
                <strong>{r.count}</strong>
              </div>
            ))}
          </section>
          {m && m.tags.length > 0 && (
            <section className="card">
              <h3>Hábitos por lección</h3>
              <p className="note">Cuántas veces salta cada hábito en cada lección. Más oscuro, más veces.</p>
              <div className="heatwrap">
                <table className="heat">
                  <thead>
                    <tr>
                      <th />
                      {m.tags.map((t) => (
                        <th key={t} title={TAG_ES[t as Tag] || t}>
                          {t}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {m.lessons.map((l) => (
                      <tr key={l}>
                        <th>{l}</th>
                        {m.tags.map((t) => (
                          <td key={t} style={{ background: heat(m.cell[l]?.[t] || 0, mMax) }}>
                            {m.cell[l]?.[t] || ""}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}
        </>
      )}
      {data && (
        <section className="card">
          <h3>Frases que piden los alumnos</h3>
          {!asks.length && <p className="note">Ninguna todavía.</p>}
          {asks.length > 0 && (
            <>
              <h4>Las más pedidas</h4>
              <ol>
                {groupRequests(asks).slice(0, 15).map((g) => (
                  <li key={g.text}>
                    {g.text} <b>× {g.n}</b>
                  </li>
                ))}
              </ol>
              <h4>Todas, de la más reciente</h4>
            </>
          )}
          {asks.map((q, i) => (
            <div key={i} className="seg">
              <div>
                <div>{q.text}</div>
                {q.context && <small className="note">{q.context}</small>}
              </div>
              <small>{q.created_at.slice(0, 10)}</small>
            </div>
          ))}
        </section>
      )}
      {data && (
        <section className="card">
          <h3>Colegios que piden un piloto</h3>
          <p className="note">Responde por correo y borra la fila en Supabase (pilot_requests) cuando se decida.</p>
          {!pilots.length && <p className="note">Ninguno todavía.</p>}
          {pilots.map((p, i) => (
            <div key={i} className="seg">
              <div>
                <div>
                  {p.role} · {p.size} · {p.course} · {p.term}
                </div>
                <small className="note">
                  {p.email}
                  {p.note ? ` · ${p.note}` : ""}
                </small>
              </div>
              <small>{p.created_at.slice(0, 10)}</small>
            </div>
          ))}
        </section>
      )}
      <section className="card">
        <h3>Qué practica cada módulo</h3>
        <p className="note">De los guiones del curso: cuántas veces se practica cada hábito en cada módulo. Una fila con huecos largos es un hábito que se olvida.</p>
        <div className="heatwrap">
          <table className="heat">
            <thead>
              <tr>
                <th />
                {cov.modules.map((n) => (
                  <th key={n}>{n}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {cov.rows.map((r) => (
                <tr key={r.tag}>
                  <th title={TAG_ES[r.tag]}>{r.tag}</th>
                  {cov.modules.map((n) => (
                    <td key={n} style={{ background: heat(r.counts[n] || 0, cMax).replace("var(--bad)", "var(--ok)") }}>
                      {r.counts[n] || ""}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
