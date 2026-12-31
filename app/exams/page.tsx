/** Official exams (31 Dec): where to get a real certificate. Loop Deck prepares you; the exam body certifies you. */
import type { Metadata } from "next";
import { EXAMS } from "@/content/exams";
import ExamAim from "@/components/ExamAim";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Official exams: get a real certificate · Loop Deck", description: "Loop Deck's badges show what you've completed. For an official certificate of your level, take a recognised exam: here's where." };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  const ui = en ? "en" : "es";
  const q = en ? "?c=es" : "";
  return (
    <section className="mk">
      <h1>🎓 {en ? "Official exams: get a real certificate" : "Exámenes oficiales: consigue un certificado de verdad"}</h1>
      <p className="lead">
        {en
          ? "Loop Deck's badges show what you've completed here. They aren't certificates. When you want an official certificate of your level, for a job, a university or a visa, you take a recognised exam with the body that awards it."
          : "Las insignias de Loop Deck muestran lo que has completado aquí. No son certificados. Cuando quieras un certificado oficial de tu nivel, para un trabajo, una universidad o un visado, haces un examen reconocido con la entidad que lo expide."}
      </p>
      <ExamAim course={course} />
      <div className="exams">
        {EXAMS[course].map((x) => (
          <section key={x.id} id={x.id} className="card exam">
            <h2>{x.name}</h2>
            <p className="muted">{x.body[ui]}</p>
            <p>{x.what[ui]}</p>
            <p>
              <b>{en ? "How you take it" : "Cómo se hace"}:</b> {x.how[ui]}
            </p>
            <p>
              <b>{en ? "Levels" : "Niveles"}:</b> {x.levels}
            </p>
            <p>
              <b>{en ? "Good for" : "Ideal para"}:</b> {x.good[ui]}
            </p>
            <p>
              <a className="btn ghost small" href={x.url} rel="noopener">
                {en ? "Official site" : "Web oficial"} ↗
              </a>
            </p>
          </section>
        ))}
      </div>
      <section className="card">
        <h2>{en ? "Getting ready with Loop Deck" : "Prepárate con Loop Deck"}</h2>
        <ul>
          <li>
            <a href={`/boss${q}`}>⚔️ {en ? "Boss levels: a timed, mixed check of each stage" : "Niveles finales: un repaso mixto y con tiempo de cada etapa"}</a>
          </li>
          <li>
            <a href={`/debate${q}`}>🎤 {en ? "Debate club: speaking for a minute or more" : "Club de debate: hablar un minuto o más"}</a>
          </li>
          <li>
            <a href={`/retell${q}`}>📖 {en ? "Tell it back: retelling, as in many speaking tests" : "Cuéntalo tú: volver a contar, como en muchas pruebas orales"}</a>
          </li>
          <li>
            <a href={`/long${q}`}>🗣️ {en ? "Long conversations: keeping an exchange going" : "Conversaciones largas: mantener un intercambio"}</a>
          </li>
          {en && (
            <li>
              <a href="/gcse?c=es">📝 {en ? "At school in England? The GCSE-style speaking practice" : "Práctica oral tipo GCSE"}</a>
            </li>
          )}
        </ul>
        <p className="small muted">{en ? "Loop Deck practises speaking and listening. Most official exams also test reading and writing, so check what yours includes." : "Loop Deck practica hablar y escuchar. La mayoría de los exámenes oficiales también evalúan leer y escribir: mira qué incluye el tuyo."}</p>
      </section>
      <p className="note">
        {en
          ? "Loop Deck isn't a partner of any of these exam bodies and gets nothing for pointing you to them. Fees, dates and rules are set by each body and centre; check them on the official site. Information checked on 31 December 2026."
          : "Loop Deck no es socio de ninguna de estas entidades y no recibe nada por recomendarlas. Precios, fechas y normas los fija cada entidad y centro; consúltalos en la web oficial. Información comprobada el 31 de diciembre de 2026."}
      </p>
      <p className="small">
        <a href={`/badges${q}`}>🏅 {en ? "Your completion badges →" : "Tus insignias →"}</a>
      </p>
    </section>
  );
}
