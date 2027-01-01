"use client";
/**
 * Where everyone starts (the owner, 17 Dec): 1. which language; 2. your level (A1–A2, B1–B2, C1–C2); 3. what you want
 * out of it. Then your path (lib/profile.ts), beginning with the alphabet for beginners. One question per screen, in the
 * language you read: Spanish if you're learning English, English if you're learning Spanish. ?learn=en or ?learn=es
 * skips the first question (the buttons on lucasdeck.com).
 */
import CapabilityCheck from "@/components/CapabilityCheck";
import FirstRunDemo from "@/components/FirstRunDemo";
import { useEffect, useState } from "react";
import { GOAL_STEPS, GOALS, LEVELS, PROFILE_KEY, SKILL_KEYS, SKILL_LABEL, pathFor, skillKey, type Goal, type Level, type Profile } from "@/lib/profile";
import { DIRECTION_KEY } from "@/lib/spanish";
import type { AlphaLang } from "@/lib/alphabet";
import FoundationPath from "@/components/FoundationPath";
import ChoiceCover, { type ChoiceKind } from "@/components/ChoiceCover";
import SceneCover from "@/components/SceneCover";
import SkillCover from "@/components/SkillCover";
import { variantOf } from "@/lib/skill-variant";
import StageBanner from "@/components/StageBanner";
import LineIcon from "@/components/LineIcon";
import { stepLook } from "@/lib/step-look";
import { ago, labKey, lastLab } from "@/lib/lab-progress";
import MicTest from "@/components/MicTest";
import LevelTabs from "@/components/LevelTabs";
import { doneSteps } from "@/lib/where";
import FirstWin from "@/components/FirstWin";

/** A starting choice as a picture card (18 Dec), like the story covers. */
function PicChoice({ kind, title, line, badge, onClick, lang }: { kind: ChoiceKind; title: string; line?: string; badge?: string; onClick: () => void; lang?: string }) {
  return (
      <button className="bookcard choicecard" onClick={onClick} lang={lang}>
        <span className="bookcard-cover">
          <ChoiceCover kind={kind} />
          {badge && <span className="bookcard-badge">{badge}</span>}
        </span>
        <span className="bookcard-body">
          <strong>{title}</strong>
          {line && <span className="bookcard-sub">{line}</span>}
        </span>
      </button>
  );
}

/** Intermediate learners can jump straight into a scene (17 Dec: "start where you fit"). */
const JUMP: Record<"en" | "es", { href: string; label: string; /** The path step this situation belongs to: its number is worked out from the path. */ at?: string }[]> = {
  es: [
    { href: "/roleplay/scene-esh35", label: "🍽️ The wrong dish", at: "/spanish/esh35" },
    { href: "/roleplay/scene-esh34", label: "🎉 Tough questions at a party", at: "/spanish/esh34" },
    { href: "/roleplay/scene-esh33", label: "☕ A waiter who talks too fast", at: "/spanish/esrs" },
    { href: "/roleplay/scene-esh37", label: "📅 Plans change at the last minute", at: "/spanish/esh26" },
    { href: "/roleplay/scene-esh36", label: "🧭 What do you mean?", at: "/spanish/esh19" },
    { href: "/roleplay/dinner-es", label: "🍽️ Dinner, with curveballs", at: "/roleplay/dinner-es" },
    { href: "/roleplay/scene-esh38", label: "🙏 A favour you can't do", at: "/spanish/esh38" },
    { href: "/roleplay/scene-esh39", label: "🧩 Can't remember the word", at: "/spanish/esh39" },
    { href: "/roleplay/scene-esh40", label: "🤨 Someone being vague", at: "/spanish/esh40" },
    { href: "/roleplay/scene-esh41", label: "🔧 The boiler's broken", at: "/spanish/esh41" },
    { href: "/roleplay/scene-esh42", label: "📞 Ringing the doctor", at: "/spanish/esh42" },
    { href: "/roleplay/scene-esh43", label: "💬 Pulled into a side debate", at: "/spanish/esh43" },
    { href: "/roleplay/scene-esh44", label: "⚖️ Asking for a refund", at: "/spanish/esh44" },
    { href: "/roleplay/scene-esh45", label: "🎤 A story that lands", at: "/spanish/esh45" },
    { href: "/roleplay/gauntlet-es", label: "⚡ Four curveballs, one coffee", at: "/roleplay/gauntlet-es" },
    { href: "/sesenta?c=es", label: "⏱️ 60 seconds, no prep" },
  ],
  en: [
    { href: "/roleplay/scene-enh41", label: "🍽️ El plato equivocado", at: "/lesson/enh41" },
    { href: "/roleplay/scene-enh40", label: "🎉 Preguntas difíciles en una fiesta", at: "/lesson/enh40" },
    { href: "/roleplay/scene-enh39", label: "☕ Un camarero que habla rapidísimo", at: "/lesson/lab-mle" },
    { href: "/roleplay/scene-enh43", label: "📅 Cambio de planes a última hora", at: "/lesson/enh30" },
    { href: "/roleplay/scene-enh42", label: "🧭 ¿Qué quieres decir?", at: "/lesson/enh20" },
    { href: "/roleplay/dinner-en", label: "🍽️ Una cena con imprevistos", at: "/roleplay/dinner-en" },
    { href: "/roleplay/scene-enh44", label: "🙏 Un favor que no puedes hacer", at: "/lesson/enh44" },
    { href: "/roleplay/scene-enh45", label: "🧩 No me sale la palabra", at: "/lesson/enh45" },
    { href: "/roleplay/scene-enh46", label: "🤨 Alguien que no dice lo que piensa", at: "/lesson/enh46" },
    { href: "/roleplay/scene-enh47", label: "🔧 Se ha roto la caldera", at: "/lesson/enh47" },
    { href: "/roleplay/scene-enh48", label: "📞 Llamar al médico", at: "/lesson/enh48" },
    { href: "/roleplay/scene-enh49", label: "💬 Te meten en un debate", at: "/lesson/enh49" },
    { href: "/roleplay/scene-enh50", label: "⚖️ Pedir un reembolso", at: "/lesson/enh50" },
    { href: "/roleplay/scene-enh51", label: "🎤 Una historia con gancho", at: "/lesson/enh51" },
    { href: "/roleplay/gauntlet-en", label: "⚡ Cuatro imprevistos, un café", at: "/roleplay/gauntlet-en" },
    { href: "/sesenta", label: "⏱️ 60 segundos, sin preparar" },
  ],
};

/** Level up (18 Dec): the beginner hacks' B1–B2 versions, on both courses. */
const LEVEL_ES = [
  { href: "/spanish/esh46", label: "⏮️ The past: estaba… cuando…" },
  { href: "/spanish/esh47", label: "📍 Había, hubo, puede que haya" },
  { href: "/spanish/esh48", label: "🎯 Por si acaso, para el lunes" },
  { href: "/spanish/esh49", label: "🗯️ No te preocupes, déjame…" },
  { href: "/spanish/esh50", label: "🔗 Lo que, el que, ¡que te mejores!" },
  { href: "/spanish/esh51", label: "🙈 Se me ha caído" },
  { href: "/spanish/esh52", label: "📨 Te lo mando, se lo digo" },
  { href: "/spanish/esh53", label: "⏳ Llevo… -ando, a punto de" },
  { href: "/spanish/esh54", label: "⚖️ Tienes razón en parte, pero…" },
  { href: "/spanish/esh55", label: "❓ ¿Sabes si…? ¿Te importa si…?" },
  { href: "/spanish/esh56", label: "🍽️ ¿Me lo pone sin…?" },
  { href: "/spanish/esh57", label: "😮 ¡Qué va! ¡Menos mal!" },
  { href: "/spanish/esh58", label: "🏆 Lo mejor de todo, -ísimo" },
  { href: "/spanish/esh59", label: "🔀 Quedar, llevar, pedir, conocer" },
  { href: "/spanish/esh60", label: "🎭 Es listo / está listo" },
  { href: "/spanish/esh61", label: "💭 Si lo hubiera sabido…" },
  { href: "/spanish/esh62", label: "📏 5 B1 rules" },
  { href: "/spanish/esh63", label: "👥 Se dice, se nota, se tarda" },
];
const LEVEL_EN = [
  { href: "/lesson/enh52", label: "⏮️ El pasado: I was …-ing when…" },
  { href: "/lesson/enh53", label: "📍 There must be, there used to be" },
  { href: "/lesson/enh54", label: "🎯 Just in case, by Monday" },
  { href: "/lesson/enh55", label: "🗯️ Don't worry, let me…" },
  { href: "/lesson/enh56", label: "🔗 What I need is…, get well soon!" },
  { href: "/lesson/enh57", label: "🙈 I've dropped it" },
  { href: "/lesson/enh58", label: "📨 I'll send it to you" },
  { href: "/lesson/enh59", label: "⏳ I've been …-ing, I'm about to" },
  { href: "/lesson/enh60", label: "⚖️ You've got a point, but…" },
  { href: "/lesson/enh61", label: "❓ Do you know if…? Do you mind if…?" },
  { href: "/lesson/enh62", label: "🍽️ Could I have it without…?" },
  { href: "/lesson/enh63", label: "😮 Come off it! Thank goodness!" },
  { href: "/lesson/enh64", label: "🏆 The best thing about it, by far" },
  { href: "/lesson/enh65", label: "🔀 Say/tell, borrow/lend, make/do" },
  { href: "/lesson/enh66", label: "🎭 Bored o boring" },
  { href: "/lesson/enh67", label: "💭 If I'd known…" },
  { href: "/lesson/enh68", label: "📏 5 reglas de B1" },
  { href: "/lesson/enh69", label: "👥 They say, it takes, how do you say" },
];

/** The beginner path's three colours (amber, teal, violet), reused for every level's stages (18 Dec: "exactly like the beginner"). */
const STAGE_KEYS = ["letters", "blocks", "talk"] as const;

/** Steps practised on this device: a hack or lesson with any answer kept, or a scene played to the end. */

export default function Start() {
  const [learn, setLearn] = useState<AlphaLang | null>(null);
  const [level, setLevel] = useState<Level | null>(null);
  const [goal, setGoal] = useState<Goal | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const q = new URLSearchParams(location.search).get("learn");
    if (q === "en" || q === "es") setLearn(q);
    // Coming back (18 Dec, polish pass): straight to your saved path for this course, not the three questions again.
    try {
      const p = JSON.parse(localStorage.getItem(PROFILE_KEY) || "null") as Profile | null;
      if (p && p.level && p.goal && (!q || q === p.learn)) {
        setLearn(p.learn);
        setLevel(p.level);
        setGoal(p.goal);
      }
    } catch {
      /* private mode */
    }
    setReady(true);
  }, []);
  useEffect(() => {
    if (!learn || !level || !goal) return;
    const p: Profile = { learn, level, goal, at: new Date().toISOString() };
    try {
      localStorage.setItem(PROFILE_KEY, JSON.stringify(p));
      localStorage.setItem(DIRECTION_KEY, learn === "en" ? "es_to_en" : "en_to_es");
    } catch {
      /* private mode */
    }
  }, [learn, level, goal]);

  if (!ready) return null;
  if (!learn)
    return (
      <section>
        <FirstRunDemo ui="es" learn="en" />
        <h1>¿Qué quieres aprender? · What do you want to learn?</h1>
        <ul className="bookshelf choiceshelf two">
          <li><PicChoice kind="learn-en" title="🇬🇧 Inglés" line="Hablo español y quiero aprender inglés (el de Londres)." onClick={() => setLearn("en")} lang="es" /></li>
          <li><PicChoice kind="learn-es" title="🇪🇸 Spanish" line="I speak English and want to learn Spanish." onClick={() => setLearn("es")} /></li>
        </ul>
      </section>
    );

  const es = learn === "en"; // learners of English read Spanish
  if (!level)
    return (
      <section lang={es ? "es" : "en"}>
        <FirstRunDemo ui={es ? "es" : "en"} learn={learn} />
        <p className="note">{es ? "Paso 2 de 3" : "Step 2 of 3"}</p>
        <h1>{es ? "¿Qué nivel tienes?" : "What's your level?"}</h1>
        <p className="note">{es ? "Una idea aproximada basta. Lo puedes cambiar cuando quieras." : "A rough idea is enough. You can change it any time."}</p>
        <ul className="bookshelf choiceshelf">
          {(Object.keys(LEVELS) as Level[]).map((k) => (
            <li key={k}><PicChoice kind={k} title={es ? LEVELS[k].es : LEVELS[k].en} badge={LEVELS[k].cefr} line={es ? LEVELS[k].esLine : LEVELS[k].enLine} onClick={() => setLevel(k)} /></li>
          ))}
        </ul>
        <button className="btn ghost" onClick={() => setLearn(null)}>
          ← {es ? "Atrás" : "Back"}
        </button>
      </section>
    );

  if (!goal)
    return (
      <section lang={es ? "es" : "en"}>
        <p className="note">{es ? "Paso 3 de 3" : "Step 3 of 3"}</p>
        <h1>{es ? "¿Qué quieres conseguir?" : "What do you want out of it?"}</h1>
        <ul className="bookshelf choiceshelf">
          {(Object.keys(GOALS) as Goal[]).map((k) => (
            <li key={k}><PicChoice kind={k} title={es ? GOALS[k].es : GOALS[k].en} onClick={() => setGoal(k)} /></li>
          ))}
        </ul>
        <button className="btn ghost" onClick={() => setLevel(null)}>
          ← {es ? "Atrás" : "Back"}
        </button>
      </section>
    );

  const steps = pathFor({ learn, level, goal });
  // Light progress (17 Dec): ✓ for steps you've practised on this device, "Next up" on the first one you haven't. No locks.
  const done = doneSteps(steps.map((s) => s.href));
  const next = steps.findIndex((s) => !done.has(s.href));
  // Stages (18 Dec): the long path in three named blocks, each with its own count.
  const stageOf: number[] = [];
  steps.forEach((s, i) => stageOf.push(s.stage ? i : i ? stageOf[i - 1]! : 0));
  const stageStarts = [...new Set(stageOf)];
  return (
    <section lang={es ? "es" : "en"}>
      <h1>{es ? "Tu camino" : "Your path"}</h1>
      {/* The level, big and switchable (19 Dec, the owner: "it's getting muddled"). */}
      <LevelTabs learn={learn} level={level} goal={goal} onPick={(l) => (setLevel(l), window.scrollTo({ top: 0 }))} />
      <p className="note">
        {es ? `${LEVELS[level].es} (${LEVELS[level].cefr}) · ${GOALS[goal].es}. Paso a paso: empieza por el primero.` : `${LEVELS[level].en} (${LEVELS[level].cefr}) · ${GOALS[goal].en}. Step by step: start with the first.`}
      </p>
      {/* The 10-second mic test, once per device (19 Dec): before the first step that listens. */}
      <CapabilityCheck ui={es ? "es" : "en"} learn={learn} />
      <MicTest first ui={es ? "es" : "en"} learn={learn} />
      {/* 1 Jan (review #3): the goal changes what you get first. */}
      <section className="card goal-first">
        <h2>🎯 {es ? `Para tu objetivo: ${GOALS[goal].es.toLowerCase()}` : `For your goal: ${GOALS[goal].en.toLowerCase()}`}</h2>
        <div className="row">
          {GOAL_STEPS[learn === "en" ? "en" : "es"][goal].map((g) => (
            <a key={g.href} className="rp-chip" href={g.href} title={g.note}>
              {g.title.replace(/^🎯 /, "")}
            </a>
          ))}
        </div>
      </section>
      {/* Pick up where you left off (18 Dec, polish pass): the last lab you did here, and the next step, above the fold. */}
      {(() => {
        const last = lastLab(learn);
        const nx = next >= 0 ? steps[next] : null;
        if (!last && !(done.size && nx)) return null;
        const lastStep = last ? steps.find((x) => labKey(x.href) === last.href) : undefined;
        return (
          <div className="fresume">
            {last && (
              <span className="fresume-last">
                {es ? "Lo último" : "Last time"}: <b>{lastStep?.title ?? last.href.split("?")[0]!.slice(1)}</b> · {ago(last.at, es ? "es" : "en")}
              </span>
            )}
            {nx && (
              <a className="btn" href={nx.href}>
                {es ? "Seguir" : "Carry on"}: {nx.title} →
              </a>
            )}
          </div>
        );
      })()}
      {level === "intermediate" && (
        <p className="note fbridge">
          {es
            ? "¿Vienes de lo básico? Ya sabes saludar y pedir un café. Este camino va de lo que haces cuando las cosas no salen como esperabas."
            : "Coming from the basics? You can already greet and order a coffee. This path is about what you do when things don't go to plan."}
        </p>
      )}
      {level === "beginner" ? (
        <>
          {/* 28 Dec: before the path, one real phrase said out loud: a win inside the first minute. */}
          <FirstWin course={learn === "es" ? "es" : "en"} />
          <FoundationPath lang={learn} after={steps.slice(8)} />
        </>
      ) : (
        <div className={`fpath${level === "advanced" ? " pro" : ""}`}>
          {/* The skill ladder (18 Dec): the six C1–C2 skills, each ring filling as its steps are done. Tap to jump there. */}
          {level === "advanced" && (
            <nav className="skladder" aria-label={es ? "Tus habilidades" : "Your skills"}>
              {SKILL_KEYS.map((key) => {
                const mine = steps.map((s, i) => ({ s, i })).filter(({ s }) => skillKey(s.href) === key);
                if (!mine.length) return null;
                const got = mine.filter(({ s }) => done.has(s.href)).length;
                const [icon, ...rest] = SKILL_LABEL[es ? "es" : "en"][key].split(" ");
                return (
                  <a key={key} href={`#step-${mine[0]!.i}`} className={`skrung${got === mine.length ? " full" : ""}`}>
                    <svg viewBox="0 0 44 44" aria-hidden="true">
                      <circle cx="22" cy="22" r="18" className="skr-track" />
                      <circle cx="22" cy="22" r="18" className="skr-fill" style={{ strokeDashoffset: `${113 - (113 * got) / mine.length}` }} />
                    </svg>
                    <span className="skr-icon">{icon}</span>
                    <span className="skr-text">
                      <b>{rest.join(" ")}</b>
                      <small>
                        {got}/{mine.length}
                      </small>
                    </span>
                  </a>
                );
              })}
            </nav>
          )}
          {stageStarts.map((start, k) => {
            const group = steps.map((s, i) => ({ s, i })).filter(({ i }) => stageOf[i] === start);
            return (
              <section key={start} className="fstage" data-stage={STAGE_KEYS[k % 3]}>
                {level === "advanced" ? (
                  <div className="fbanner">
                    <StageBanner k={k} id={`sb${k}`} />
                    <h3>
                      <LineIcon name={(["stopwatch", "wave", "mic", "ear"] as const)[k % 4]} />
                      {steps[start]!.stage ?? (es ? "Tu camino" : "Your path")}
                      <span className="fcount">
                        {group.filter(({ s }) => done.has(s.href)).length}/{group.length}
                      </span>
                    </h3>
                  </div>
                ) : (
                <h3>
                  {steps[start]!.stage ?? (es ? "Tu camino" : "Your path")}
                  <span className="fcount">
                    {group.filter(({ s }) => done.has(s.href)).length}/{group.length}
                  </span>
                </h3>
                )}
                {group.map(({ s, i }) => {
                  const state = done.has(s.href) ? "done" : i === next ? "next" : "later";
                  return (
                    <a key={s.href + s.title} id={`step-${i}`} href={s.href} className={`fstep pic ${state}`} aria-current={state === "next" ? "step" : undefined}>
                      <span className="fstep-cover">
                        {level === "advanced" && skillKey(s.href) ? <SkillCover kind={skillKey(s.href)!} id={`sk${i}`} v={variantOf(s.href)} /> : <SceneCover {...stepLook(s.href)} n={i + 1} id={`p${i}`} title={s.href.startsWith("/roleplay/") ? undefined : s.title} />}
                        <span className="scene-play" aria-hidden="true">
                          ▶
                        </span>
                      </span>
                      <span className="fnum">{state === "done" ? "✓" : i + 1}</span>
                      <span className="fbody">
                        {state === "next" && <span className="fbadge">{es ? "Lo siguiente" : "Next up"}</span>}
                        {s.skill && <span className="fskill">{s.skill}</span>}
                        <strong>{s.title}</strong>
                        <small>{s.note}</small>
                        {s.focus && <small>🎯 {s.focus}</small>}
                        <small className="fmeta">
                          {state === "done" ? `${es ? "Hecho" : "Done"} · ` : ""}
                          {s.meta}
                        </small>
                      </span>
                    </a>
                  );
                })}
              </section>
            );
          })}
          {(
            <section className="fstage" data-stage="extra">
              <h3>{level === "advanced" ? (es ? "Caja de herramientas (fuera del camino)" : "Toolkit (off the path)") : es ? "Además" : "Also at your level"}</h3>
              <a href={es ? "/leer" : "/leer?c=es"} className="fstep pic later">
                <span className="fstep-cover">
                  <ChoiceCover kind="intermediate" />
                </span>
                <span className="fnum">📖</span>
                <span className="fbody">
                  <strong>{es ? "Lee en voz alta" : "Read it aloud"}</strong>
                  <small>{es ? "Historias cortas: el móvil sigue tu voz y marca cada palabra." : "Short stories: the phone follows your voice and marks every word."}</small>
                  <small className="fmeta">21 {es ? "historias" : "stories"}</small>
                </span>
              </a>
              {level === "intermediate" && (
              <details className="fmore">
                <summary className="fstep pic later">
                  <span className="fstep-cover">
                    <ChoiceCover kind="fluent" />
                  </span>
                  <span className="fnum">🚀</span>
                  <span className="fbody">
                    <strong>{es ? "Sube de nivel lo básico" : "Level up the basics"}</strong>
                    <small>{es ? "Los trucos de principiante, en versión B1–B2: el mismo tema, un paso más." : "The beginner hacks, B1–B2 versions: same topic, one step further."}</small>
                    <small className="fmeta">
                      {(es ? LEVEL_EN : LEVEL_ES).length} {es ? "lecciones · toca para verlas" : "lessons · tap to see them"}
                    </small>
                  </span>
                </summary>
                <div className="fgrid">
                  {(es ? LEVEL_EN : LEVEL_ES).map((x) => (
                    <a key={x.href} className="fstep pic later mini" href={x.href}>
                      <span className="fstep-cover">
                        <SceneCover {...stepLook(x.href)} n={x.href.length} id={`lu${x.href.replace(/\W/g, "")}`} title={x.href.startsWith("/roleplay/") ? undefined : x.label} />
                      </span>
                      <span className="fbody">
                        <strong>{x.label}</strong>
                      </span>
                    </a>
                  ))}
                </div>
              </details>
              )}
              {level === "intermediate" && (
              <details className="fmore">
                <summary className="fstep pic later">
                  <span className="fstep-cover">
                    <SceneCover setting="party" n={5} icon="🎬" id="path-jump" />
                  </span>
                  <span className="fnum">🎬</span>
                  <span className="fbody">
                    <strong>{es ? "Salta a una situación" : "Jump straight to a situation"}</strong>
                    <small>{es ? "Una escena suelta, cuando te apetezca practicar algo concreto." : "One scene on its own, when you want to practise something specific."}</small>
                    <small className="fmeta">
                      {JUMP[learn!].length} {es ? "escenas · toca para verlas" : "scenes · tap to see them"}
                    </small>
                  </span>
                </summary>
                <div className="fgrid">
                  {JUMP[learn!].map((j) => {
                    const n = j.at ? steps.findIndex((s) => s.href === j.at) + 1 : 0;
                    return (
                      <a key={j.href} className="fstep pic later mini" href={j.href}>
                        <span className="fstep-cover">
                          <SceneCover {...stepLook(j.href)} n={j.href.length + 2} id={`jp${j.href.replace(/\W/g, "")}`} title={j.href.startsWith("/roleplay/") ? undefined : j.label} />
                        </span>
                        <span className="fbody">
                          <strong>{j.label}</strong>
                          {n > 0 && <small className="fmeta">{es ? `Paso ${n}` : `Step ${n}`}</small>}
                        </span>
                      </a>
                    );
                  })}
                </div>
              </details>
              )}
            </section>
          )}
          <p className="row">
            {next >= 0 ? (
              <a className="btn fgo" href={steps[next]!.href}>
                ▶ {done.size ? (es ? "Seguir" : "Continue") : es ? "Empezar" : "Start"}: {es ? "Paso" : "Step"} {next + 1}
              </a>
            ) : (
              <strong>{es ? "¡Camino completo!" : "Path complete!"}</strong>
            )}
            <button className="btn ghost" onClick={() => (setLearn(null), setLevel(null), setGoal(null))}>
              {es ? "Cambiar" : "Change"}
            </button>
          </p>
        </div>
      )}
      {level === "beginner" && (
        <p className="row">
          <button className="btn ghost" onClick={() => (setLearn(null), setLevel(null), setGoal(null))}>
            {es ? "Cambiar" : "Change"}
          </button>
        </p>
      )}
      <p className="note">{es ? "🔒 Se guarda en este dispositivo · Sin cuenta" : "🔒 Saved locally on this device · No account needed"}</p>
    </section>
  );
}
