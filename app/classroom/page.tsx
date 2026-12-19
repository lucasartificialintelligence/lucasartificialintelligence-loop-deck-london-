import type { Metadata } from "next";
import ClassroomHub from "@/components/ClassroomHub";
import { groupOf, lessonsFor } from "@/content/classroom";

export const metadata: Metadata = { title: "Classroom · Loop Deck" };

const T = {
  en: { h: "🧑‍🏫 Classroom: ask the teacher", p: "Short lessons on the pairs that trip everyone up. The teacher talks you through a small board, and you can put your hand up and ask at any point, out loud or typed." },
  es: { h: "🧑‍🏫 Clase: pregunta a la profe", p: "Clases cortas sobre las parejas que lían a todo el mundo. La profe te lo explica con una pizarra pequeña y puedes levantar la mano y preguntar cuando quieras, en voz alta o escribiendo." },
};

/** /classroom: English course; ?c=es: Spanish course. */
export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const c = (await searchParams).c === "es" ? "es" : "en";
  const t = T[c === "es" ? "en" : "es"];
  return (
    <div className="cls-page">
      <h1>{t.h}</h1>
      <p className="note">{t.p}</p>
      <ClassroomHub c={c} lessons={lessonsFor(c).map((l) => ({ id: l.id, title: l.title, level: l.level, group: groupOf(l), peek: l.board.map((col) => col.rows[0]!.t).join(" · ") }))} />
    </div>
  );
}
