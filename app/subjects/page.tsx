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
      <h1>🎒 {en ? "School subjects in Spanish" : "Las asignaturas en inglés"}</h1>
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
      <ul className="plain">
        <li>
          <a href={`/subjects/maths-aloud${q}`}>🔢 {en ? "Reading maths aloud" : "Leer matemáticas en voz alta"}</a>
        </li>
        <li>
          <a href={`/subjects/method${q}`}>🔬 {en ? "Your experiment, spoken" : "Tu experimento, en voz alta"}</a>
        </li>
        <li>
          <a href={`/subjects/explain${q}`}>💬 {en ? "Explain it to a friend in 30 seconds" : "Explícaselo a un amigo en 30 segundos"}</a>
        </li>
        <li>
          <a href={`/subjects/family${q}`}>🏡 {en ? "This week's topic, for home" : "El tema de la semana, para casa"}</a>
        </li>
        <li>
          <a href={`/subjects/glossary${q}`}>🔎 {en ? "Search every subject word" : "Busca cualquier palabra de las asignaturas"}</a>
        </li>
        <li>
          <a href={`/subjects/label${q}`}>🏷️ {en ? "Label the diagram by voice" : "Etiqueta el dibujo hablando"}</a>
        </li>
        <li>
          <a href={`/subjects/timeline${q}`}>📜 {en ? "History timeline by voice" : "Línea del tiempo hablando"}</a>
        </li>
        <li>
          <a href={`/subjects/compass${q}`}>🧭 {en ? "Compass and map" : "Brújula y mapa"}</a>
        </li>
        <li>
          <a href={`/subjects/ask-teacher${q}`}>🙋 {en ? "Asking the teacher for help" : "Pedir ayuda al profesor"}</a>
        </li>
        <li>
          <a href={`/subjects/quiz${q}`}>🎯 {en ? "Word quiz: hear the meaning, say the word" : "Concurso: oye el significado y di la palabra"}</a>
        </li>
        <li>
          <a href={`/subjects/practical${q}`}>🧪 {en ? "Science practicals, safety first" : "Prácticas de ciencias, primero la seguridad"}</a>
        </li>
        <li>
          <a href={`/subjects/word-problems${q}`}>➗ {en ? "Maths word problems, read aloud" : "Problemas de matemáticas en voz alta"}</a>
        </li>
        <li>
          <a href={`/subjects/command-words${q}`}>📝 {en ? "What the instruction words ask for" : "Qué piden las palabras de las preguntas"}</a>
        </li>
        <li>
          <a href="/newcomer/first-week">🏫 {en ? "A newcomer's first week (for pupils new to English)" : "Tu primera semana en un colegio inglés"}</a>
        </li>
      </ul>
      <p className="note">
        {en
          ? "Loop Deck doesn't listen to or translate a real lesson as it happens. These are prepared words and sentences to learn before and after class."
          : "Loop Deck no escucha ni traduce una clase real mientras ocurre. Son palabras y frases preparadas para aprender antes y después de la clase."}
      </p>
    </section>
  );
}
