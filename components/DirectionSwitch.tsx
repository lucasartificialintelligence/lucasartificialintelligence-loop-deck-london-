"use client";
/**
 * Which way you're learning (lib/spanish.ts DIRECTIONS): Spanish speakers learning London English (the main course,
 * "/"), or English speakers learning Spanish ("/spanish"). The choice is remembered on this phone, so the home page
 * opens the Spanish track for someone who picked it.
 */
import { useEffect } from "react";
import { DIRECTIONS, DIRECTION_KEY, type Direction } from "@/lib/spanish";

export default function DirectionSwitch({ current, follow = false }: { current: Direction; follow?: boolean }) {
  useEffect(() => {
    try {
      const saved = localStorage.getItem(DIRECTION_KEY) as Direction | null;
      if (follow && saved && saved !== current && DIRECTIONS[saved]) location.replace(DIRECTIONS[saved].home);
      else localStorage.setItem(DIRECTION_KEY, current);
    } catch {
      /* private mode */
    }
  }, [current, follow]);
  const pick = (d: Direction) => {
    try {
      localStorage.setItem(DIRECTION_KEY, d);
    } catch {
      /* private mode */
    }
  };
  return (
    <nav className="direction" aria-label={current === "en_to_es" ? "What are you learning?" : "¿Qué aprendes?"}>
      {(Object.keys(DIRECTIONS) as Direction[]).map((d) => (
        <a key={d} href={DIRECTIONS[d].home} className={d === current ? "on" : ""} aria-current={d === current ? "page" : undefined} onClick={() => pick(d)}>
          {DIRECTIONS[d].label}
        </a>
      ))}
    </nav>
  );
}
