"use client";
/**
 * A tutor's class (19 Dec): the pupils' seat codes (LD-STU-…), which are in use, copy all, save as CSV. Codes only: no
 * pupil names anywhere, and the codes carry no AI credits. Shown on /unlock and /tutor for a cohort's tutor key.
 */
import { useEffect, useState } from "react";
import { licenceDevice, loadEntitlement } from "@/lib/entitlements";

type Seat = { code: string; used: boolean };

const T = {
  en: { title: "Your class", used: (n: number, of: number) => `${n} of ${of} seats in use`, copy: "Copy all codes", csv: "Save as CSV", free: "free", inUse: "in use", note: "Give each pupil one code. Each works on one device. Codes only: write no names next to them here." },
  es: { title: "Tu clase", used: (n: number, of: number) => `${n} de ${of} plazas en uso`, copy: "Copiar todos los códigos", csv: "Guardar como CSV", free: "libre", inUse: "en uso", note: "Da un código a cada alumno. Cada uno funciona en un dispositivo. Solo códigos: no escribas nombres aquí." },
};

export default function CohortSeats({ ui }: { ui: "en" | "es" }) {
  const [seats, setSeats] = useState<Seat[] | null>(null);
  const t = T[ui];
  useEffect(() => {
    const e = loadEntitlement();
    if (!e || e.kind !== "cohort_admin") return;
    void fetch("/api/entitlements/cohort", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ key: e.key, device: licenceDevice() }) })
      .then((r) => (r.ok ? r.json() : null))
      .then((j: { seats: Seat[] } | null) => j && setSeats(j.seats))
      .catch(() => null);
  }, []);
  if (!seats) return null;
  const csv = () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([`seat,code,status\n${seats.map((s, i) => `${i + 1},${s.code},${s.used ? "in use" : "free"}`).join("\n")}\n`], { type: "text/csv" }));
    a.download = "loop-deck-class-codes.csv";
    a.click();
  };
  return (
    <div className="cohort">
      <h3>{t.title}</h3>
      <p>{t.used(seats.filter((s) => s.used).length, seats.length)}</p>
      <ol>
        {seats.map((s) => (
          <li key={s.code}>
            <code>{s.code}</code> <small className={s.used ? "on" : ""}>{s.used ? t.inUse : t.free}</small>
          </li>
        ))}
      </ol>
      <div className="row">
        <button className="btn small" onClick={() => void navigator.clipboard?.writeText(seats.map((s) => s.code).join("\n"))}>
          {t.copy}
        </button>
        <button className="btn ghost small" onClick={csv}>
          {t.csv}
        </button>
      </div>
      <p className="note">{t.note}</p>
    </div>
  );
}
