"use client";
/**
 * Where am I? (19 Dec). A slim strip under the menu on every activity: its level (icon, name, CEFR), the step number
 * when it's on your path, and a gentle "above your level" note when it starts higher than the level you chose, so you
 * know you haven't gone up a level by mistake. Nothing on pages that aren't activities.
 */
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { LEVELS, PROFILE_KEY, type Profile } from "@/lib/profile";
import { whereIs, type Here } from "@/lib/where";
import { aboveLevel, levelOf, spanLabel, type Span } from "@/lib/activity-level";
import { spanishTrack } from "@/lib/track";

type View = { span: Span; here: Here | null; course: "en" | "es"; mine: Profile | null };

export default function WhereAmI() {
  const path = usePathname();
  const [v, setV] = useState<View | null>(null);
  useEffect(() => {
    if (!path || path === "/" || path.startsWith("/start")) return setV(null);
    const href = `${path}${location.search}`;
    const span = levelOf(href);
    if (!span) return setV(null);
    let p: Profile | null = null;
    try {
      p = JSON.parse(localStorage.getItem(PROFILE_KEY) || "null") as Profile | null;
    } catch {
      /* private mode */
    }
    const qs = new URLSearchParams(location.search);
    const course = /\/(e[s]h\d+|es\d+|esf\d+)$/.test(path) || spanishTrack(path, qs.get("learn"), qs.get("c")) || path.startsWith("/podcasts/es_") ? "es" : "en";
    const here = whereIs(href, p);
    setV({ span, here: here && here.learn === course ? here : null, course, mine: p && p.learn === course ? p : null });
  }, [path]);
  if (!v) return null;
  const ui = v.course === "en" ? "es" : "en";
  const lvl = v.span.all ? "all" : v.span.levels[0];
  const up = aboveLevel(v.span, v.mine?.level);
  return (
    <div className={`whereami lv-${lvl} ${up ? "up" : ""}`} lang={ui} role="note">
      <span className="wa-level" title={ui === "es" ? "Nivel de esta actividad" : "This activity's level"}>
        {spanLabel(v.span, ui)}
      </span>
      {v.here && (
        <span className="wa-step">
          {ui === "es" ? "Paso" : "Step"} {v.here.index + 1} {ui === "es" ? "de" : "of"} {v.here.total}
        </span>
      )}
      {up && v.mine && (
        <span className="wa-up">
          ⬆️ {ui === "es" ? `Por encima de tu nivel (${LEVELS[v.mine.level].es})` : `Above your level (${LEVELS[v.mine.level].en})`}
        </span>
      )}
      <a className="wa-back" href={`/start?learn=${v.course}`}>
        {ui === "es" ? "Tu camino" : "Your path"} →
      </a>
    </div>
  );
}
