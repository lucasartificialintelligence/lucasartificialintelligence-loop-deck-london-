"use client";
import "@/styles/feat-call.css";
/** The lesson page's link to the 1-minute call (18 Dec), with how your best call went: "✓ 3/3" or "2/3". */
import { useEffect, useState } from "react";
import { loadCall, type CallRecord } from "@/lib/call";

export default function CallCard({ id, ui }: { id: string; ui: "en" | "es" }) {
  const [r, setR] = useState<CallRecord | null>(null);
  useEffect(() => setR(loadCall(id)), [id]);
  const es = ui === "es";
  const badge = r ? (r.memory === r.of ? `✓ ${r.memory}/${r.of}` : `${r.memory}/${r.of}`) : null;
  return (
    <a className="lnext" href={`/llamada/${id}`} style={{ ["--c" as string]: "#34d399" }}>
      <span className="lnext-icon" aria-hidden="true">
        📞
      </span>
      <span className="lnext-body">
        <small>
          {es ? "Opcional · 📞 1 minuto" : "Optional · 📞 1 minute"}
          {badge && <b className="call-score"> · {badge}</b>}
        </small>
        <strong>{r ? (es ? "Llamada de 1 minuto: otra vez, ahora sin pista" : "The 1-minute call: again, now with no starter") : es ? "Llamada de 1 minuto: tres frases de memoria" : "The 1-minute call: three lines from memory"}</strong>
      </span>
      <span className="lnext-go" aria-hidden="true">
        →
      </span>
    </a>
  );
}
