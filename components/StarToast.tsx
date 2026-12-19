"use client";
/**
 * "⭐ New star!" (19 Dec): a small note when you finish something, and a bigger one when it completes a row of ten.
 * It checks this phone's own records every few seconds while the page is open (no content loaded, nothing sent).
 * The first time ever, it just counts quietly, so stars earned before this existed don't pop up all at once.
 */
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { PER_REWARD, SEEN_KEY, myStars, rewardAt } from "@/lib/stars";

export default function StarToast() {
  const path = usePathname() || "/";
  const [note, setNote] = useState<{ n: number; reward: boolean; course: "es" | "en" } | null>(null);

  useEffect(() => {
    if (path.startsWith("/stars")) return; // the stars page shows them itself
    let hide: ReturnType<typeof setTimeout> | undefined;
    const check = () => {
      if (document.hidden) return;
      try {
        const all = myStars();
        const seen = JSON.parse(localStorage.getItem(SEEN_KEY) ?? "null") as Record<string, number> | null;
        const count = { es: all.filter((s) => s.c === "es").length, en: all.filter((s) => s.c === "en").length };
        if (!seen) return localStorage.setItem(SEEN_KEY, JSON.stringify(count));
        for (const c of ["es", "en"] as const) {
          const before = seen[c] ?? 0;
          if (count[c] > before) {
            const reward = Math.floor(count[c] / PER_REWARD) > Math.floor(before / PER_REWARD);
            setNote({ n: count[c], reward, course: c });
            clearTimeout(hide);
            hide = setTimeout(() => setNote(null), reward ? 9000 : 5000);
            localStorage.setItem(SEEN_KEY, JSON.stringify({ ...seen, [c]: count[c] }));
            return;
          }
        }
      } catch {
        /* private mode */
      }
    };
    check();
    const iv = setInterval(check, 2500);
    return () => {
      clearInterval(iv);
      clearTimeout(hide);
    };
  }, [path]);

  if (!note) return null;
  const en = note.course === "es"; // the Spanish course is taught in English
  const r = rewardAt(Math.floor(note.n / PER_REWARD) * PER_REWARD);
  return (
    <div className={`star-toast ${note.reward ? "reward" : ""}`} role="status">
      <span className="star-toast-icon" aria-hidden>
        {note.reward ? r.icon : "⭐"}
      </span>
      <span>
        <b>{note.reward ? (en ? `Reward unlocked: ${r.en}!` : `¡Premio conseguido: ${r.es}!`) : en ? "New star!" : "¡Nueva estrella!"}</b>
        <small>{en ? `${note.n} stars so far` : `${note.n} estrellas por ahora`}</small>
      </span>
      <a href={en ? "/stars?c=es" : "/stars"}>{en ? "See my stars →" : "Ver mis estrellas →"}</a>
      <button aria-label={en ? "Close" : "Cerrar"} onClick={() => setNote(null)}>
        ×
      </button>
    </div>
  );
}
