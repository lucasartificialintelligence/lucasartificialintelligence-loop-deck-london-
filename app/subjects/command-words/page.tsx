/** Homework and exam instruction words (1 Jan 2027, the tenth set #11): what «describe», «explain» and «evaluate» ask for. */
import type { Metadata } from "next";
import { COMMAND_WORDS } from "@/content/tenth";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Instruction words · Loop Deck" };

const ES_TIP: Record<string, string> = {
  Describe: "Di cómo es. No hace falta explicar por qué.",
  Explain: "Di por qué o cómo, con «because».",
  Compare: "Di qué es igual y qué es diferente.",
  Evaluate: "Da los dos lados y luego tu valoración.",
  Justify: "Da razones y pruebas de tu respuesta.",
  Annotate: "Añade notas cortas con flechas en el dibujo o el texto.",
  Calculate: "Saca un número. Muestra cómo lo has hecho.",
  Suggest: "Da una idea razonable; puede haber más de una respuesta.",
  Outline: "Da las ideas principales, en breve.",
  Identify: "Nombra o señala; a veces bastan una o dos palabras.",
};

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const en = (await searchParams).c === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <p className="small">
        <a href={`/subjects${en ? "?c=es" : ""}`}>← {en ? "All subjects" : "Todas las asignaturas"}</a>
      </p>
      <h1>📝 {en ? "What the instruction word asks for" : "Qué pide cada palabra de la pregunta"}</h1>
      <p className="lead">{en ? "The words at the start of homework and test questions, in English and Spanish." : "Las palabras con las que empiezan los deberes y los exámenes en inglés, y lo que piden."}</p>
      <table className="log">
        <thead>
          <tr>
            <th scope="col">English</th>
            <th scope="col">Español</th>
            <th scope="col">{en ? "What to do" : "Qué hacer"}</th>
          </tr>
        </thead>
        <tbody>
          {COMMAND_WORDS.map(([e, s, tip]) => (
            <tr key={e}>
              <th scope="row" lang="en">{e}</th>
              <td lang="es">{s}</td>
              <td>{en ? tip : ES_TIP[e]}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="note">{en ? "A general guide. Your teacher knows exactly what they want: ask them if you're unsure." : "Es una guía general. Tu profesor sabe exactamente qué quiere: pregúntale si dudas."}</p>
    </section>
  );
}
