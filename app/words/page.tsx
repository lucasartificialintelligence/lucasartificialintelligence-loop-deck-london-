/** Every word the course uses, ranked (31 Dec, #5), in sets of 100, each with a real line to say. */
import type { Metadata } from "next";
import { topWords } from "@/lib/words";
import { WordSet } from "@/components/More4";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "The words you'll meet most · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string; set?: string }> }) {
  const sp = await searchParams;
  const course = sp.c === "es" ? "es" : "en";
  const en = course === "es";
  const all = topWords(course);
  const sets = Math.ceil(all.length / 100);
  const set = Math.max(1, Math.min(sets, Number(sp.set) || 1));
  const words = all.slice((set - 1) * 100, set * 100);
  const q = (n: number) => `/words?${course === "es" ? "c=es&" : ""}set=${n}`;
  return (
    <section className="mk-index">
      <h1>🔠 {en ? "The words you'll meet most" : "Las palabras que más vas a encontrar"}</h1>
      <p className="lead">
        {en
          ? `All ${all.length} words in the Spanish course, ranked by how many lines use them. Each comes in the shortest real line it's in, so you learn it as something to say.`
          : `Las ${all.length} palabras del curso de inglés, ordenadas por cuántas frases las usan. Cada una va en la frase más corta en que aparece, para aprenderla como algo que decir.`}
      </p>
      <p className="row">
        {Array.from({ length: sets }, (_, k) => (
          <a key={k} className={`rp-chip small ${k + 1 === set ? "on" : ""}`} href={q(k + 1)}>
            {k * 100 + 1}–{Math.min(all.length, (k + 1) * 100)}
          </a>
        ))}
      </p>
      <WordSet course={course} words={words} />
      <p className="note">{en ? "Counted from Loop Deck's own lines, not from a general word-frequency list." : "Contadas en las frases de Loop Deck, no en una lista general de frecuencia."}</p>
    </section>
  );
}
