import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SpanishPlayer from "@/components/SpanishPlayer";
import { ES_ALL, ES_LESSONS, esLesson } from "@/content/spanish";
import { FOUNDATION_STEPS } from "@/content/spanish-foundation";
import { ES_SPEECH } from "@/content/spanish-conversations";
import { ES_TIPS } from "@/content/spanish-tips";
import TipCard from "@/components/TipCard";
import LessonHero, { NextCard } from "@/components/LessonHero";
import LessonPlan from "@/components/LessonPlan";
import CallCard from "@/components/CallCard";
import { LEVEL_FROM, LEVEL_UP } from "@/content/levelup";
import SceneBanner from "@/components/SceneBanner";
import PocketRecap from "@/components/PocketRecap";
import EarCheck from "@/components/EarCheck";
import WordBuilder from "@/components/WordBuilder";
import FadeOut from "@/components/FadeOut";
import { tipLook } from "@/lib/tip-look";
import { sceneFor } from "@/content/roleplays";
import WideScene from "@/components/WideScene";
import { wideKindFor } from "@/lib/wide-kind";

export function generateStaticParams() {
  return ES_ALL.map((l) => ({ id: l.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const l = esLesson((await params).id);
  return l ? { title: `${l.title} · Loop Deck Spanish`, description: l.goal } : {};
}

export default async function SpanishLesson({ params }: { params: Promise<{ id: string }> }) {
  const l = esLesson((await params).id);
  if (!l) notFound();
  // The next thing to do: the next foundation step, or the next conversation.
  const step = FOUNDATION_STEPS.find((s) => s.href === `/spanish/${l.id}`);
  const after = step ? FOUNDATION_STEPS.find((s) => s.n === step.n + 1) : null;
  const i = ES_LESSONS.indexOf(l);
  // After the foundation's last step, the bridge to real speech; after the bridge, the first scene.
  const tip = ES_TIPS.includes(l);
  const tipNext = tip ? ES_TIPS[ES_TIPS.indexOf(l) + 1] : undefined;
  const next = tip
    ? tipNext
      ? { href: `/spanish/${tipNext.id}`, title: tipNext.title }
      : { href: "/spanish#foundation", title: "Back to the foundation" }
    : after
    ? { href: after.href, title: after.title }
    : step
      ? { href: `/spanish/${ES_SPEECH.id}`, title: ES_SPEECH.title }
      : l.id === ES_SPEECH.id
        ? { href: `/spanish/${ES_LESSONS[0]!.id}`, title: ES_LESSONS[0]!.title }
        : i >= 0 && ES_LESSONS[i + 1]
          ? { href: `/spanish/${ES_LESSONS[i + 1]!.id}`, title: ES_LESSONS[i + 1]!.title }
          : null;
  const where = tip ? "Hints & tips for beginners" : step ? `Foundation, step ${step.n} of 8` : l.id === ES_SPEECH.id ? "The bridge: real speech" : `Conversation ${i + 1} of ${ES_LESSONS.length}`;
  const look = tip ? tipLook(l.id) : null;
  const nextLook = tip && tipNext ? tipLook(tipNext.id) : null;
  return (
    <div lang="en">
      <LessonHero
        back={tip ? { href: "/spanish#tips", label: "Hints & tips" } : { href: "/spanish", label: "Spanish" }}
        kicker={[look ? `Hack ${look.n}` : where, ...(look ? [look.chapter] : []), `~${l.minutes} min`]}
        title={l.title}
        goal=""
        icon={look?.icon ?? (step ? "🧱" : "💬")}
        color={look?.color}
      />
      {(i >= 0 || l.id === ES_SPEECH.id) && (
        <div className="lessonbanner" aria-hidden="true">
          <WideScene kind={l.id === ES_SPEECH.id ? "bridge" : wideKindFor(l.title)} id={`lb${l.id}`} n={i + 1} />
        </div>
      )}
      {sceneFor(l.id) && <SceneBanner scene={sceneFor(l.id)!} ui="en" />}
      <LessonPlan ui="en" goal={l.goal} prompts={l.segments.filter((x) => x.kind === "prompt").length} minutes={l.minutes} hasCard={!!l.card} />
      <div className={`lessonlayout${l.card ? "" : " solo"}`} style={look ? { ["--c" as string]: look.color } : undefined}>
        {l.card && (
          <div className="lessonlearn">
            <TipCard card={l.card} />
            {l.card2 && <TipCard card={l.card2} />}
            <EarCheck phrases={l.segments.flatMap((x) => (x.kind === "prompt" ? [x.answers[0]!] : []))} lang="es" ui="en" />
            <WordBuilder items={l.segments.flatMap((x) => (x.kind === "prompt" ? [{ cue: x.cue, answer: x.answers[0]! }] : []))} lang="es" ui="en" />
            <FadeOut items={l.segments.flatMap((x) => (x.kind === "prompt" ? [{ key: `${l.id}:${x.id}`, cue: x.cue, answer: x.answers[0]!, answers: x.answers }] : []))} max={4} lang="es" ui="en" />
            {l.trains && <p className="note">Trains: {l.trains}</p>}
          </div>
        )}
        <div className="lessonplay">
          <h2 className="lessonplay-title">🎧 Your practice</h2>
          {!l.card && l.trains && <p className="note">Trains: {l.trains}</p>}
          <SpanishPlayer lesson={l} />
        </div>
      </div>
      {next && <NextCard href={next.href} label={tip && tipNext ? "Next hack" : "Next"} title={next.title} icon={nextLook?.icon} color={nextLook?.color} />}
      {LEVEL_UP[l.id] && (() => {
        const up = ES_TIPS.find((x) => x.id === LEVEL_UP[l.id]);
        return up ? <NextCard href={`/spanish/${up.id}`} label="🚀 Ready for more? · B1–B2" title={up.title} icon="🚀" color="#22d3ee" /> : null;
      })()}
      {LEVEL_FROM[l.id] && <p className="note">🚀 This is the B1–B2 level-up of a beginner hack. <a href={`/spanish/${LEVEL_FROM[l.id]}`}>Go back to the basics</a> if it feels too fast.</p>}
      {l.recap && <PocketRecap recap={l.recap} ui="en" />}
      {sceneFor(l.id) && <NextCard href={`/roleplay/${sceneFor(l.id)!.id}`} label="Optional · 🎬 scene" title={`Practise it in a scene: ${sceneFor(l.id)!.title.replace(/^In scene: /, "")}`} icon="🎬" color="#f472b6" />}
      {sceneFor(l.id) && <CallCard id={l.id} ui="en" />}
      <p className="resumen-links">
        <a className="btn ghost" href={`/mapa/${l.id}`}>
          🗺️ One-page map
        </a>
        <a className="btn ghost" href={`/resumen/${l.id}`}>
          📄 My summary
        </a>
        <a className="btn ghost" href={`/resumen/${l.id}?para=profes`}>
          👩‍🏫 Teacher&apos;s version
        </a>
      </p>
    </div>
  );
}
