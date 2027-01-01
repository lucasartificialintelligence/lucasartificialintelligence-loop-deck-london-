"use client";
/**
 * Progress in phrases, not points (1 Jan, review #28): «Locked in: 42 phrases», counted only after two clean answers
 * in a row, and the number still settling. No levels, no XP.
 */
import { useEffect, useState } from "react";
import { lockState, readAnswers } from "@/lib/report-extras";

export default function LockedCount({ course }: { course: "en" | "es" }) {
  const [s, setS] = useState<{ locked: number; settling: number } | null>(null);
  useEffect(() => setS(lockState(readAnswers(course))), [course]);
  if (!s || s.locked + s.settling === 0) return null;
  const en = course === "es";
  return (
    <p className="locked-count">
      🔒 {en ? `Locked in: ${s.locked} phrase${s.locked === 1 ? "" : "s"}` : `Fijadas: ${s.locked} frase${s.locked === 1 ? "" : "s"}`}
      <span className="muted small"> · {en ? `${s.settling} still settling` : `${s.settling} asentándose`}</span>
    </p>
  );
}
