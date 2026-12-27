"use client";
/** Ask for a pilot term (27 Dec). A school contact's own details only: never a pupil's. */
import { useState } from "react";
import { COURSES, ROLES, SIZES, TERMS } from "@/lib/pilot";

const L = {
  en: {
    role: "Your role",
    roles: { teacher: "Teacher", "head-of-languages": "Head of languages", "senior-leader": "Senior leader", tutor: "Tutor" },
    size: "School size",
    sizes: { "up-to-300": "Up to 300 pupils", "301-900": "301 to 900", "over-900": "Over 900" },
    course: "Which course",
    courses: { spanish: "Spanish", english: "English (EAL)", both: "Both" },
    term: "Which term",
    terms: { "spring-2027": "Spring 2027", "summer-2027": "Summer 2027", "autumn-2027": "Autumn 2027" },
    email: "Work email, so we can reply",
    note: "Anything we should know (optional; no pupil names)",
    send: "Ask for a pilot",
    sent: "Thank you. We'll reply to that email. We use it only to talk about the pilot, and delete it once the pilot is decided.",
    stored: "Thank you. Requests aren't being saved right now: please try again in a few days.",
    pick: "Choose…",
  },
  es: {
    role: "Tu puesto",
    roles: { teacher: "Profesor/a", "head-of-languages": "Jefe/a de idiomas", "senior-leader": "Equipo directivo", tutor: "Profesor/a particular" },
    size: "Tamaño del colegio",
    sizes: { "up-to-300": "Hasta 300 alumnos", "301-900": "De 301 a 900", "over-900": "Más de 900" },
    course: "Qué curso",
    courses: { spanish: "Español", english: "Inglés", both: "Los dos" },
    term: "Qué trimestre",
    terms: { "spring-2027": "Primavera 2027", "summer-2027": "Verano 2027", "autumn-2027": "Otoño 2027" },
    email: "Correo del trabajo, para responderte",
    note: "Algo que debamos saber (opcional; sin nombres de alumnos)",
    send: "Pedir un piloto",
    sent: "Gracias. Te responderemos a ese correo. Solo lo usamos para hablar del piloto, y lo borramos cuando se decida.",
    stored: "Gracias. Ahora mismo no se guardan las solicitudes: vuelve a intentarlo en unos días.",
    pick: "Elige…",
  },
};

export default function PilotForm({ ui }: { ui: "en" | "es" }) {
  const t = L[ui];
  const [v, setV] = useState({ role: "", size: "", course: "", term: "", email: "", note: "" });
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const set = (k: keyof typeof v) => (e: { target: { value: string } }) => setV({ ...v, [k]: e.target.value });
  const send = async () => {
    setBusy(true);
    const r = await fetch("/api/pilot", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(v) }).catch(() => null);
    const j = r ? ((await r.json().catch(() => ({}))) as { ok?: boolean; stored?: boolean; error?: string }) : {};
    setBusy(false);
    setMsg(j.ok ? (j.stored ? t.sent : t.stored) : (j.error ?? "…"));
  };
  const sel = (k: "role" | "size" | "course" | "term", label: string, ids: readonly string[], names: Record<string, string>) => (
    <label className="pilot-field">
      <span>{label}</span>
      <select value={v[k]} onChange={set(k)}>
        <option value="">{t.pick}</option>
        {ids.map((id) => (
          <option key={id} value={id}>
            {names[id]}
          </option>
        ))}
      </select>
    </label>
  );
  return (
    <section className="card pilot-form">
      {sel("role", t.role, ROLES, t.roles)}
      {sel("size", t.size, SIZES, t.sizes)}
      {sel("course", t.course, COURSES, t.courses)}
      {sel("term", t.term, TERMS, t.terms)}
      <label className="pilot-field">
        <span>{t.email}</span>
        <input type="email" value={v.email} onChange={set("email")} autoComplete="email" />
      </label>
      <label className="pilot-field wide">
        <span>{t.note}</span>
        <textarea value={v.note} onChange={set("note")} rows={3} maxLength={500} />
      </label>
      <button className="btn" disabled={busy} onClick={() => void send()}>
        {t.send}
      </button>
      {msg && (
        <p className="note" role="status">
          {msg}
        </p>
      )}
    </section>
  );
}
