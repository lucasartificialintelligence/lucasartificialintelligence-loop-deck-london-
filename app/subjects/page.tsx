/** School subjects in both languages (1 Jan 2027). /subjects: English for Spanish-speaking pupils; ?c=es: the subjects in Spanish. */
import type { Metadata } from "next";
import { SUBJECTS } from "@/content/subjects";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "School subjects in two languages · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const en = (await searchParams).c === "es";
  const q = en ? "?c=es" : "";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>🎒 {en ? "Maths, science, history and geography in Spanish" : "Matemáticas, ciencias, historia y geografía en inglés"}</h1>
      <p className="lead">
        {en
          ? "The words and sentences of each subject, KS3 and KS4, with what the teacher says in class. Hear it, then say it."
          : "Las palabras y frases de cada asignatura, KS3 y KS4, y lo que dice el profesor en clase. Para seguir las clases en inglés: escúchalo y dilo."}
      </p>
      <ul className="cards">
        {SUBJECTS.map((s) => (
          <li key={s.id} className="card">
            <a href={`/subjects/${s.id}${q}`}>
              <span aria-hidden>{s.icon}</span> <strong>{en ? s.title[1] : s.title[0]}</strong>
            </a>
            <p className="small muted">{(en ? s.ks3.map((t) => t.title[1]) : s.ks3.map((t) => t.title[0])).join(" · ")}</p>
          </li>
        ))}
      </ul>
      <p className="note">
        {en
          ? "Loop Deck doesn't listen to or translate a real lesson as it happens. These are prepared words and sentences to learn before and after class."
          : "Loop Deck no escucha ni traduce una clase real mientras ocurre. Son palabras y frases preparadas para aprender antes y después de la clase."}
      </p>
    </section>
  );
}
