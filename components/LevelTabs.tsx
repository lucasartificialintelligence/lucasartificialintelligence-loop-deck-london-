"use client";
/**
 * The level switcher on Your path (19 Dec, the owner: "it's very difficult to see where you are, or to select between
 * each one to see what's in each"). Three big tabs: the level you're on is lit; each shows how many of its steps
 * you've done on this device. Tapping one shows that level's path; your progress is kept either way.
 */
import { LEVELS, pathFor, type Goal, type Level } from "@/lib/profile";
import type { AlphaLang } from "@/lib/alphabet";
import { LEVEL_ICON, LEVEL_ORDER, doneSteps } from "@/lib/where";

export default function LevelTabs({ learn, level, goal, onPick }: { learn: AlphaLang; level: Level; goal: Goal; onPick: (l: Level) => void }) {
  const es = learn === "en";
  return (
    <nav className="level-tabs" aria-label={es ? "Nivel" : "Level"}>
      {LEVEL_ORDER.map((l) => {
        const steps = pathFor({ learn, level: l, goal });
        const done = doneSteps(steps.map((s) => s.href)).size;
        const on = l === level;
        return (
          <button key={l} className={`level-tab lv-${l} ${on ? "on" : ""}`} aria-current={on ? "page" : undefined} onClick={() => onPick(l)}>
            <span className="lt-icon" aria-hidden="true">
              {LEVEL_ICON[l]}
            </span>
            <span className="lt-name">{es ? LEVELS[l].es : LEVELS[l].en}</span>
            <span className="lt-cefr">{LEVELS[l].cefr}</span>
            <span className="lt-count">
              {done}/{steps.length} {es ? "hechos" : "done"}
            </span>
            {on && <span className="lt-here">{es ? "Estás aquí" : "You're here"}</span>}
          </button>
        );
      })}
    </nav>
  );
}
