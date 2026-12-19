"use client";
/**
 * Where am I? (19 Dec): a slim strip under the menu on any page that is a step of a path: the level (icon, name,
 * CEFR), the step number and a way back to the path. Nothing shows on pages that aren't on a path.
 */
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { PROFILE_KEY, type Profile } from "@/lib/profile";
import { levelLabel, whereIs, type Here } from "@/lib/where";

export default function WhereAmI() {
  const path = usePathname();
  const [here, setHere] = useState<Here | null>(null);
  useEffect(() => {
    if (!path || path === "/" || path.startsWith("/start")) return setHere(null);
    let p: Profile | null = null;
    try {
      p = JSON.parse(localStorage.getItem(PROFILE_KEY) || "null") as Profile | null;
    } catch {
      /* private mode */
    }
    setHere(whereIs(`${path}${location.search}`, p));
  }, [path]);
  if (!here) return null;
  const ui = here.learn === "en" ? "es" : "en";
  return (
    <div className={`whereami lv-${here.level}`} lang={ui}>
      <span className="wa-level">{levelLabel(here.level, ui)}</span>
      <span className="wa-step">
        {ui === "es" ? "Paso" : "Step"} {here.index + 1} {ui === "es" ? "de" : "of"} {here.total}
      </span>
      <a className="wa-back" href={`/start?learn=${here.learn}`}>
        {ui === "es" ? "Tu camino" : "Your path"} →
      </a>
    </div>
  );
}
