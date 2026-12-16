import { notFound } from "next/navigation";
import { getLesson } from "@/lib/lessons";
import Player from "@/components/Player";

export const dynamic = "force-dynamic";

export default async function LessonPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const found = await getLesson(id);
  if (!found) notFound();
  return (
    <>
      <p className="note">
        {found.lesson.track === "lab" ? "Laboratorio" : found.lesson.track === "check" ? "Prueba" : found.lesson.track === "pack" ? "Vida en Londres" : found.lesson.track === "rescue" ? "Rescate rápido" : found.lesson.track === "intro" ? "Bienvenida" : `Módulo ${found.lesson.module}`} · {found.lesson.minutes} min
      </p>
      <h1>{found.lesson.titleEs}</h1>
      <p className="note">{found.lesson.goalEs}</p>
      <Player lesson={found.lesson} stems={found.stems} />
    </>
  );
}
