"use client";
/** Your trouble spots (lib/trouble.ts): the sounds, letters and phrases you found hardest, and a 2-minute warm-up. */
import { useEffect, useState } from "react";
import { loadTrouble, troubleFor, type Trouble } from "@/lib/trouble";
import type { AlphaLang } from "@/lib/alphabet";

export default function TroubleCard({ lang }: { lang: AlphaLang }) {
  const [items, setItems] = useState<Trouble[]>([]);
  useEffect(() => setItems(troubleFor(loadTrouble(), lang)), [lang]);
  if (!items.length) return null;
  const en = lang === "es"; // the Spanish track reads English
  const phrases = items.filter((t) => t.kind === "phrase");
  return (
    <section className="card trouble" lang={en ? "en" : "es"}>
      <strong>{en ? "Your trouble spots" : "Lo que más te cuesta"}</strong>
      <p className="note">{en ? "The sounds and phrases you found hardest. Each one leaves the list when you get it to 75%." : "Los sonidos y letras que más te han costado. Cada uno sale de la lista cuando llegas al 75%."}</p>
      <div className="trouble-chips">
        {items.map((t) => (
          <a key={t.key} href={t.href} className="trouble-chip">
            {t.label}
          </a>
        ))}
      </div>
      <p className="row">
        {en && phrases.length > 0 ? (
          <a className="btn" href="/spanish/review">
            ▶ 2-minute warm-up
          </a>
        ) : !en ? (
          <a className="btn" href="/playlist?min=5">
            ▶ Repaso de 5 minutos
          </a>
        ) : (
          <a className="btn" href={items[0]!.href}>
            ▶ Practise the first one
          </a>
        )}
      </p>
    </section>
  );
}
