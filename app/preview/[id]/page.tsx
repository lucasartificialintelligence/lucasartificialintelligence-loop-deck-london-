"use client";
/**
 * The author's phone preview: the latest saved version of a lesson, published or not, played exactly as learners will
 * hear it. Behind the studio PIN (kept for this tab only).
 */
import { use, useEffect, useState } from "react";
import type { Lesson } from "@/lib/types";
import Player from "@/components/Player";

export default function Preview({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [pin, setPin] = useState("");
  const [found, setFound] = useState<{ lesson: Lesson; stems: Record<string, string>; published: boolean } | null>(null);
  const [msg, setMsg] = useState("");
  const open = async (p: string) => {
    const r = await fetch(`/api/studio/lesson?id=${encodeURIComponent(id)}`, { headers: { "x-studio-pin": p }, cache: "no-store" });
    const j = (await r.json()) as { lesson?: Lesson; stems?: Record<string, string>; published?: boolean; error?: string };
    if (!j.lesson) return setMsg(j.error === "Wrong PIN" ? "PIN incorrecto." : j.error || "No se encontró.");
    try {
      sessionStorage.setItem("loopdeck.preview.pin", p);
    } catch {
      /* private mode */
    }
    setFound({ lesson: j.lesson, stems: j.stems || {}, published: !!j.published });
  };
  useEffect(() => {
    try {
      const p = sessionStorage.getItem("loopdeck.preview.pin");
      if (p) {
        setPin(p);
        void open(p);
      }
    } catch {
      /* private mode */
    }
  }, []);
  if (!found)
    return (
      <section className="card">
        <h1>Vista previa</h1>
        <p className="note">La última versión guardada de {id}, publicada o no.</p>
        <input type="password" value={pin} onChange={(e) => setPin(e.target.value)} placeholder="PIN del studio" onKeyDown={(e) => e.key === "Enter" && void open(pin)} />
        <div className="row">
          <button className="btn" onClick={() => void open(pin)}>
            Abrir
          </button>
        </div>
        {msg && <p className="flag">{msg}</p>}
      </section>
    );
  return (
    <>
      <p className="flag">Vista previa{found.published ? "" : " · borrador sin publicar"}</p>
      <h1>{found.lesson.titleEs}</h1>
      <p className="note">{found.lesson.goalEs}</p>
      <Player lesson={found.lesson} stems={found.stems} />
    </>
  );
}
