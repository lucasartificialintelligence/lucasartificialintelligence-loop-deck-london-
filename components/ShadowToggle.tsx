"use client";
/** The Shadow switch (26 Dec, #17), shared by films, podcasts and Read along. Keeps `onRef` in step for play loops. */
import { useEffect, useRef, useState, type MutableRefObject } from "react";
import { readShadow, writeShadow } from "@/lib/shadow";

export function useShadow(): [boolean, MutableRefObject<boolean>] {
  const [on, setOn] = useState(false);
  const ref = useRef(false);
  useEffect(() => {
    const sync = () => setOn(readShadow());
    sync();
    window.addEventListener("loopdeck-shadow", sync);
    return () => window.removeEventListener("loopdeck-shadow", sync);
  }, []);
  ref.current = on;
  return [on, ref];
}

export default function ShadowToggle({ ui }: { ui: "en" | "es" }) {
  const [on] = useShadow();
  return (
    <button type="button" className={`btn ghost small shadow-tog${on ? " on" : ""}`} aria-pressed={on} onClick={() => writeShadow(!on)} title={ui === "en" ? "After each line, a pause to say it back" : "Después de cada frase, una pausa para repetirla"}>
      🗣️ {ui === "en" ? "Shadow" : "Repetir"}: {on ? (ui === "en" ? "on" : "sí") : ui === "en" ? "off" : "no"}
    </button>
  );
}
