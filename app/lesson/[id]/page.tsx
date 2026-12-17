import { notFound } from "next/navigation";
import { getLesson } from "@/lib/lessons";
import Player from "@/components/Player";
import TipCard from "@/components/TipCard";
import { EN_TIPS } from "@/content/english-tips";

export const dynamic = "force-dynamic";

export default async function LessonPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const found = await getLesson(id);
  if (!found) notFound();
  return (
    <>
      <p className="note">
        {found.lesson.track === "lab" ? "Laboratorio" : found.lesson.track === "check" ? "Prueba" : found.lesson.track === "pack" ? "Vida en Londres" : found.lesson.track === "rescue" ? "Rescate rápido" : found.lesson.track === "intro" ? "Bienvenida" : found.lesson.track === "tip" ? "Trucos y consejos para principiantes" : `Módulo ${found.lesson.module}`} · {found.lesson.minutes} min
      </p>
      <h1>{found.lesson.titleEs}</h1>
      <p className="note">{found.lesson.goalEs}</p>
      {found.lesson.card && <TipCard card={found.lesson.card} lang="en" />}
      {found.lesson.card2 && <TipCard card={found.lesson.card2} lang="en" />}
      <Player lesson={found.lesson} stems={found.stems} />
      {found.lesson.track === "tip" &&
        (() => {
          const i = EN_TIPS.findIndex((l) => l.id === found.lesson.id);
          const next = EN_TIPS[i + 1];
          return (
            <p className="note">
              {next ? (
                <>
                  Siguiente: <a href={`/lesson/${next.id}`}>{next.titleEs} →</a>
                </>
              ) : (
                <a href="/#trucos">Volver a los trucos →</a>
              )}
            </p>
          );
        })()}
    </>
  );
}
