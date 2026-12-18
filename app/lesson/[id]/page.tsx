import { notFound } from "next/navigation";
import { getLesson } from "@/lib/lessons";
import Player from "@/components/Player";
import TipCard from "@/components/TipCard";
import { EN_TIPS } from "@/content/english-tips";
import LessonHero, { NextCard } from "@/components/LessonHero";
import LessonPlan from "@/components/LessonPlan";
import SceneBanner from "@/components/SceneBanner";
import PocketRecap from "@/components/PocketRecap";
import EarCheck from "@/components/EarCheck";
import WordBuilder from "@/components/WordBuilder";
import FadeOut from "@/components/FadeOut";
import { tipLook } from "@/lib/tip-look";
import { sceneFor } from "@/content/roleplays";

export const dynamic = "force-dynamic";

export default async function LessonPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const found = await getLesson(id);
  if (!found) notFound();
  const l = found.lesson;
  const kind = l.track === "lab" ? "Laboratorio" : l.track === "check" ? "Prueba" : l.track === "pack" ? "Vida en Londres" : l.track === "rescue" ? "Rescate rápido" : l.track === "intro" ? "Bienvenida" : l.track === "tip" ? "Trucos y consejos" : `Módulo ${l.module}`;
  const look = l.track === "tip" ? tipLook(l.id) : null;
  const i = EN_TIPS.findIndex((x) => x.id === l.id);
  const next = l.track === "tip" ? EN_TIPS[i + 1] : undefined;
  const nextLook = next ? tipLook(next.id) : null;
  return (
    <>
      <LessonHero
        back={l.track === "tip" ? { href: "/#trucos", label: "Trucos" } : { href: "/", label: "Inicio" }}
        kicker={[look ? `Truco ${look.n}` : kind, ...(look ? [look.chapter] : []), `${l.minutes} min`]}
        title={l.titleEs ?? l.title}
        goal=""
        icon={look?.icon}
        color={look?.color}
      />
      {sceneFor(l.id) && <SceneBanner scene={sceneFor(l.id)!} ui="es" />}
      <LessonPlan ui="es" goal={l.goalEs ?? l.title} prompts={l.segments.filter((x) => x.kind === "prompt").length} minutes={l.minutes} hasCard={!!l.card} />
      <div className={`lessonlayout${l.card ? "" : " solo"}`} style={look ? { ["--c" as string]: look.color } : undefined}>
        {l.card && (
          <div className="lessonlearn">
            <TipCard card={l.card} lang="en" />
            {l.card2 && <TipCard card={l.card2} lang="en" />}
            <EarCheck phrases={l.segments.flatMap((x) => (x.kind === "prompt" ? [x.answers[0]!.text] : []))} lang="en" ui="es" />
            <WordBuilder items={l.segments.flatMap((x) => (x.kind === "prompt" ? [{ cue: x.es, answer: x.answers[0]!.text }] : []))} lang="en" ui="es" />
            <FadeOut items={l.segments.flatMap((x) => (x.kind === "prompt" ? [{ key: `${l.id}:${x.id}`, cue: x.es, answer: x.answers[0]!.text, answers: x.answers.map((a) => a.text) }] : []))} max={4} lang="en" ui="es" />
          </div>
        )}
        <div className="lessonplay">
          <h2 className="lessonplay-title">🎧 Tu práctica</h2>
          <Player lesson={l} stems={found.stems} />
        </div>
      </div>
      {l.track === "tip" &&
        (next ? (
          <NextCard href={`/lesson/${next.id}`} label="Siguiente truco" title={next.titleEs ?? next.title} icon={nextLook?.icon} color={nextLook?.color} />
        ) : (
          <NextCard href="/#trucos" label="Has llegado al final" title="Volver a los trucos" icon="🏁" />
        ))}
      {l.recap && <PocketRecap recap={l.recap} ui="es" />}
      {sceneFor(l.id) && <NextCard href={`/roleplay/${sceneFor(l.id)!.id}`} label="Opcional · 🎬 escena" title={`Practícalo en escena: ${sceneFor(l.id)!.title.replace(/^En escena: /, "")}`} icon="🎬" color="#f472b6" />}
      {sceneFor(l.id) && <NextCard href={`/llamada/${l.id}`} label="Opcional · 📞 1 minuto" title="Llamada de 1 minuto: tres frases de memoria" icon="📞" color="#34d399" />}
      <p className="resumen-links">
        <a className="btn ghost" href={`/mapa/${l.id}`}>
          🗺️ Mapa de una página
        </a>
        <a className="btn ghost" href={`/resumen/${l.id}`}>
          📄 Mi resumen
        </a>
        <a className="btn ghost" href={`/resumen/${l.id}?para=profes`}>
          👩‍🏫 Versión para profes
        </a>
      </p>
    </>
  );
}
