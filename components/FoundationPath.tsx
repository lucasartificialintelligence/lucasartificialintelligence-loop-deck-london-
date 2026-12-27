"use client";
/**
 * The eight-step foundation as a path (Gemini's review, 17 Dec): three stages (sounds and letters, building blocks,
 * first conversation), every step with what you get and how long it takes, done steps ticked, the next one highlighted
 * with a big Start, later ones quieter. Progress comes from what's saved on this phone.
 */
import { useEffect, useState } from "react";
import { FOUNDATION, STAGES, stepsDone, type Stage } from "@/lib/foundation";
import type { AlphaLang } from "@/lib/alphabet";
import { foundationLook } from "@/lib/foundation-look";
import SoundCover from "./SoundCover";
import AlphabetCover from "./AlphabetCover";
import SceneCover from "./SceneCover";

const T = {
  es: { next: "Next up", start: "Start", resume: "Continue", done: "Done", step: "Step", all: "Foundation complete. On to the conversations." },
  en: { next: "Lo siguiente", start: "Empezar", resume: "Seguir", done: "Hecho", step: "Paso", all: "Base completa. ¡A las conversaciones!" },
};

export function readProgress(): { sessions: Record<string, string>; answers: Record<string, number> } {
  const answers: Record<string, number> = {};
  let sessions: Record<string, string> = {};
  try {
    sessions = JSON.parse(localStorage.getItem("loopdeck.alpha") || "{}") as Record<string, string>;
    for (const key of ["loopdeck.attempts", "loopdeck.es.attempts"]) {
      const xs = JSON.parse(localStorage.getItem(key) || "[]") as { lessonId?: string }[];
      for (const a of xs) if (a.lessonId) answers[a.lessonId] = (answers[a.lessonId] ?? 0) + 1;
    }
  } catch {
    /* private mode */
  }
  return { sessions, answers };
}

/** A hints & tips lesson (content/spanish-tips.ts): /spanish/esh1, esh2… */
export const isTip = (href: string) => /^\/(spanish\/esh|lesson\/enh)\d+$/.test(href);

export default function FoundationPath({ lang, after }: { lang: AlphaLang; after?: { title: string; href: string; note: string }[] }) {
  const steps = FOUNDATION[lang];
  const t = T[lang];
  const [done, setDone] = useState<Set<number>>(new Set());
  useEffect(() => {
    const p = readProgress();
    setDone(stepsDone(lang, p.sessions, p.answers));
  }, [lang]);
  const next = steps.find((s) => !done.has(s.n));
  // Hints & tips (the owner, 17 Dec): only the next one you haven't done, not the whole list, plus a link to all of them.
  const [answers, setAnswers] = useState<Record<string, number>>({});
  useEffect(() => setAnswers(readProgress().answers), []);
  const tips = (after ?? []).filter((s) => isTip(s.href));
  const nextTip = tips.find((s) => (answers[s.href.split("/").pop()!] ?? 0) < 3) ?? null;
  const shown = [...(after ?? []).filter((s) => !isTip(s.href)), ...(nextTip ? [nextTip] : [])];
  const stages: Stage[] = ["letters", "blocks", "talk"];
  return (
    <div className="fpath" lang={lang === "es" ? "en" : "es"}>
      {stages.map((stage) => (
        <section key={stage} className="fstage" data-stage={stage}>
          <h3>{STAGES[lang][stage]}</h3>
          {steps
            .filter((s) => s.stage === stage)
            .map((s) => {
              const state = done.has(s.n) ? "done" : next?.n === s.n ? "next" : "later";
              return (
                <a key={s.n} href={s.href} className={`fstep pic ${state}`} aria-current={state === "next" ? "step" : undefined}>
                  <span className="fstep-cover">
                    {(() => {
                      const look = foundationLook(s, lang);
                      return look.kind === "sound" ? (
                        <SoundCover words={look.words} n={s.n} id={`f${lang}${s.n}`} mouth={look.mouth} />
                      ) : look.kind === "letters" ? (
                        <AlphabetCover letters={look.letters} n={s.n} id={`f${lang}${s.n}`} />
                      ) : (
                        <SceneCover n={s.n} icon="☕" id={`f${lang}${s.n}`} title={`${s.title} ${s.note ?? ""}`} />
                      );
                    })()}
                    <span className="scene-play" aria-hidden="true">
                      ▶
                    </span>
                  </span>
                  <span className="fnum">{state === "done" ? "✓" : s.n}</span>
                  <span className="fbody">
                    {state === "next" && <span className="fbadge">{t.next}</span>}
                    <strong>{s.title}</strong>
                    <small>{s.note}</small>
                    <small className="fmeta">
                      {state === "done" ? `${t.done} · ` : ""}
                      {s.meta}
                    </small>
                  </span>
                </a>
              );
            })}
        </section>
      ))}
      {shown.length > 0 && (
        <section className="fstage">
          <h3>{lang === "es" ? "After the foundation" : "Después de la base"}</h3>
          {shown.map((s) => (
            <a key={s.href} href={s.href} className="fstep later">
              <span className="fnum">+</span>
              <span className="fbody">
                <strong>{s.title}</strong>
                <small>{s.note}</small>
              </span>
            </a>
          ))}
          {tips.length > 1 && (
            <a className="note" href={lang === "es" ? "/spanish#tips" : "/#trucos"}>
              {lang === "es" ? `All ${tips.length} hints & tips, any order →` : `Los ${tips.length} trucos, en el orden que quieras →`}
            </a>
          )}
        </section>
      )}
      <p className="row">
        {next ? (
          <a className="btn fgo" href={next.href}>
            ▶ {done.size ? t.resume : t.start}: {t.step} {next.n}
          </a>
        ) : (
          <strong>{t.all}</strong>
        )}
      </p>
    </div>
  );
}
