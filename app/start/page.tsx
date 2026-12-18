"use client";
/**
 * Where everyone starts (the owner, 17 Dec): 1. which language; 2. your level (A1–A2, B1–B2, C1–C2); 3. what you want
 * out of it. Then your path (lib/profile.ts), beginning with the alphabet for beginners. One question per screen, in the
 * language you read: Spanish if you're learning English, English if you're learning Spanish. ?learn=en or ?learn=es
 * skips the first question (the buttons on lucasdeck.com).
 */
import { Fragment, useEffect, useState } from "react";
import { GOALS, LEVELS, PROFILE_KEY, pathFor, type Goal, type Level, type Profile } from "@/lib/profile";
import { DIRECTION_KEY } from "@/lib/spanish";
import type { AlphaLang } from "@/lib/alphabet";
import FoundationPath from "@/components/FoundationPath";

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

/** Steps practised on this device: a hack or lesson with any answer kept, or a scene played to the end. */
function doneSteps(hrefs: string[]): Set<string> {
  const out = new Set<string>();
  try {
    const en = new Set((JSON.parse(localStorage.getItem("loopdeck.attempts") || "[]") as { lessonId: string }[]).map((a) => a.lessonId));
    const es = new Set((JSON.parse(localStorage.getItem("loopdeck.es.attempts") || "[]") as { lessonId: string }[]).map((a) => a.lessonId));
    for (const h of hrefs) {
      const id = h.split("/").pop()!;
      if ((h.startsWith("/lesson/") && en.has(id)) || (h.startsWith("/spanish/") && es.has(id)) || (h.startsWith("/roleplay/") && localStorage.getItem(`loopdeck.rp.${id}`))) out.add(h);
    }
  } catch {
    /* private mode: nothing marked */
  }
  return out;
}

export default function Start() {
  const [learn, setLearn] = useState<AlphaLang | null>(null);
  const [level, setLevel] = useState<Level | null>(null);
  const [goal, setGoal] = useState<Goal | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const q = new URLSearchParams(location.search).get("learn");
    if (q === "en" || q === "es") setLearn(q);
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
        <h1>¿Qué quieres aprender? · What do you want to learn?</h1>
        <div className="choices">
          <button className="choice" onClick={() => setLearn("en")} lang="es">
            <strong>🇬🇧 Inglés</strong>
            <small>Hablo español y quiero aprender inglés (el de Londres).</small>
          </button>
          <button className="choice" onClick={() => setLearn("es")}>
            <strong>🇪🇸 Spanish</strong>
            <small>I speak English and want to learn Spanish.</small>
          </button>
        </div>
      </section>
    );

  const es = learn === "en"; // learners of English read Spanish
  if (!level)
    return (
      <section lang={es ? "es" : "en"}>
        <p className="note">{es ? "Paso 2 de 3" : "Step 2 of 3"}</p>
        <h1>{es ? "¿Qué nivel tienes?" : "What's your level?"}</h1>
        <p className="note">{es ? "Una idea aproximada basta. Lo puedes cambiar cuando quieras." : "A rough idea is enough. You can change it any time."}</p>
        <div className="choices">
          {(Object.keys(LEVELS) as Level[]).map((k) => (
            <button key={k} className="choice" onClick={() => setLevel(k)}>
              <strong>
                {es ? LEVELS[k].es : LEVELS[k].en} · {LEVELS[k].cefr}
              </strong>
              <small>{es ? LEVELS[k].esLine : LEVELS[k].enLine}</small>
            </button>
          ))}
        </div>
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
        <div className="choices">
          {(Object.keys(GOALS) as Goal[]).map((k) => (
            <button key={k} className="choice" onClick={() => setGoal(k)}>
              <strong>{es ? GOALS[k].es : GOALS[k].en}</strong>
            </button>
          ))}
        </div>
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
  const inStage = (start: number) => steps.filter((_, i) => stageOf[i] === start);
  const staged = steps.some((s) => s.stage);
  return (
    <section lang={es ? "es" : "en"}>
      <h1>{es ? "Tu camino" : "Your path"}</h1>
      <p className="note">
        {es ? `${LEVELS[level].es} (${LEVELS[level].cefr}) · ${GOALS[goal].es}. Paso a paso: empieza por el primero.` : `${LEVELS[level].en} (${LEVELS[level].cefr}) · ${GOALS[goal].en}. Step by step: start with the first.`}
      </p>
      {level === "intermediate" && (
        <p className="bridge">
          {es
            ? "¿Vienes de lo básico? Ya sabes saludar y pedir un café. Este camino va de lo que haces cuando las cosas no salen como esperabas."
            : "Coming from the basics? You can already greet and order a coffee. This path is about what you do when things don't go to plan."}
        </p>
      )}
      {level === "beginner" ? (
        <FoundationPath lang={learn} after={steps.slice(8)} />
      ) : (
        <>
        {staged && (
          <div className="pathbar" role="progressbar" aria-valuemin={0} aria-valuemax={steps.length} aria-valuenow={done.size}>
            <span style={{ width: `${Math.round((100 * done.size) / steps.length)}%` }} />
            <small>{es ? `${done.size} de ${steps.length} pasos hechos` : `${done.size} of ${steps.length} steps done`}</small>
          </div>
        )}
        <ol className="links">
          {steps.map((s, i) => (
            <Fragment key={s.href + s.title}>
            {s.stage && (
              <li className="stage-head">
                <span>{s.stage}</span>
                <small>
                  {inStage(i).filter((x) => done.has(x.href)).length}/{inStage(i).length}
                </small>
              </li>
            )}
            <li className={done.has(s.href) ? "step-done" : i === next ? "step-next" : undefined}>
              <a href={s.href}>
                {(done.has(s.href) || i === next) && (
                  <span className="step-state">{done.has(s.href) ? (es ? "✓ Hecho" : "✓ Done") : es ? "Siguiente" : "Next up"}</span>
                )}
                <strong>
                  {i + 1}. {s.title}
                </strong>
                <small>{s.note}</small>
                {s.focus && <em className="stepfocus">🎯 {s.focus}</em>}
                {s.meta && <span className="stepmeta">⏱️ {s.meta}</span>}
                {s.ojo && (
                  <span className={`stepojo ojo-${s.ojoKind ?? "tone"}`}>
                    <b>{s.ojoKind === "built" ? (es ? "🧱 Cómo se monta" : "🧱 How it's built") : es ? "🗣️ Tono" : "🗣️ Tone"}</b> {s.ojo.replace(/^(Watch out|Ojo): /, "")}
                  </span>
                )}
              </a>
            </li>
            </Fragment>
          ))}
        </ol>
        <p className="note">
          <a href={es ? "/leer" : "/leer?c=es"}>{es ? "📖 Lee a la vez: historias cortas para tu nivel" : "📖 Read along: short stories at your level"}</a>
        </p>
        {level === "intermediate" && (
          <div className="jumpto levelup">
            <strong>{es ? "🚀 Sube de nivel lo básico" : "🚀 Level up the basics"}</strong>
            <small>{es ? "Los trucos de principiante, en versión B1–B2: el mismo tema, un paso más." : "The beginner hacks, B1–B2 versions: same topic, one step further."}</small>
            <div className="jumpto-row">
              {(es ? LEVEL_EN : LEVEL_ES).map((x) => (
                <a key={x.href} className="rp-chip jump-chip" href={x.href}>
                  {x.label}
                </a>
              ))}
            </div>
          </div>
        )}
        {level === "intermediate" && (
          <div className="jumpto">
            <strong>{es ? "¿Prefieres saltar a una situación?" : "Rather jump straight to a situation?"}</strong>
            <div className="jumpto-row">
              {JUMP[learn!].map((j) => {
                const n = j.at ? steps.findIndex((s) => s.href === j.at) + 1 : 0;
                return (
                  <a key={j.href} className="rp-chip jump-chip" href={j.href}>
                    {j.label}
                    {n > 0 && <small>{es ? `Paso ${n}` : `Step ${n}`}</small>}
                  </a>
                );
              })}
            </div>
          </div>
        )}
        <p className="row">
          <a className="btn" href={steps[0]!.href}>
            ▶ {es ? "Empezar" : "Start"}
          </a>
          <button className="btn ghost" onClick={() => (setLearn(null), setLevel(null), setGoal(null))}>
            {es ? "Cambiar" : "Change"}
          </button>
        </p>
        </>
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
