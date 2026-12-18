"use client";
/**
 * The end-of-lab bridge (18 Dec, polish pass: "never end a debrief on a dead screen"): marks this lab done on this
 * phone and offers the next step on the learner's own path. Without a saved path, it points to choosing one.
 */
import { useEffect, useState } from "react";
import { PROFILE_KEY, pathFor, type Profile } from "@/lib/profile";
import { labKey, markLab } from "@/lib/lab-progress";

export default function PathNext({ course }: { course: "en" | "es" }) {
  const ui = course === "es" ? "en" : "es";
  const [next, setNext] = useState<{ href: string; title: string } | null | undefined>(undefined);
  useEffect(() => {
    markLab();
    try {
      const p = JSON.parse(localStorage.getItem(PROFILE_KEY) || "null") as Profile | null;
      if (!p || p.learn !== course) return setNext(null);
      const steps = pathFor(p);
      const here = labKey(`${location.pathname}${location.search}`);
      const i = steps.findIndex((s) => labKey(s.href) === here);
      const n = i >= 0 ? steps[i + 1] : undefined;
      setNext(n ? { href: n.href, title: n.title } : null);
    } catch {
      setNext(null);
    }
  }, [course]);
  if (next === undefined) return null;
  return (
    <a className="pathnext" href={next ? next.href : `/start?learn=${course}`}>
      <small>{next ? (ui === "es" ? "Siguiente en tu camino" : "Next on your path") : ui === "es" ? "Tu camino" : "Your path"}</small>
      <strong>{next ? next.title : ui === "es" ? "Ver todos los pasos" : "See all your steps"}</strong>
      <span aria-hidden="true">→</span>
    </a>
  );
}
