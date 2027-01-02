/** Newly arrived pupils (31 Dec, #11): survival English for Spanish-speaking pupils starting at a UK school. */
import type { Metadata } from "next";
import { NEWCOMER } from "@/content/more-4";
import { PhraseGroups } from "@/components/More4";
import PrintNow from "@/components/PrintNow";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Recién llegados: inglés para el colegio · Loop Deck" };

export default function Page() {
  return (
    <section className="mk-index" lang="es">
      <h1>🎒 Recién llegado a un colegio en Reino Unido</h1>
      <p className="lead">Las frases en inglés para los primeros días: la clase, las necesidades, el recreo y pedir ayuda. Para practicarlas con un profesor o con la familia; los niños no necesitan cuenta.</p>
      <PhraseGroups course="en" groups={NEWCOMER} />
      <p className="note">
        <a href="/newcomer/timetable">🗓️ Tu horario en los dos idiomas, para imprimir →</a>
      </p>
      <p className="note">
        <a href="/newcomer/first-week">🗓️ Tu primera semana, día a día, con una tarjeta para tu compañero →</a>
      </p>
      <p className="note">
        <a href="/subjects">🎒 Asignaturas en inglés: matemáticas, ciencias, historia y geografía, KS3 y KS4 →</a>
      </p>
      <section className="card">
        <h2>Para el profesorado (in English)</h2>
        <p lang="en">For a Spanish-speaking pupil who has just arrived. Practise five lines a day, buddy them with a classmate, and print this page for their pencil case. «Someone is being unkind to me» is here on purpose: make sure they know who to tell, and follow your school&apos;s procedure.</p>
      </section>
      <p className="noprint">
        <PrintNow label="Imprime las frases" />
      </p>
      <p className="note">El botón 🎙️ solo escucha cuando lo pulsas; Loop Deck no guarda grabaciones de tu voz.</p>
    </section>
  );
}
