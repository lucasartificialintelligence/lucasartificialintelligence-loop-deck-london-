/**
 * Setting up in a school (26 Dec, #39). A DRAFT onboarding pack: what Loop Deck does and doesn't do, and how to start.
 * It states only how the app works; it makes no legal or regulatory claims, and carries a clear "needs a legal check"
 * notice until the owner has had it checked.
 */
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Setting up in a school (draft) · Loop Deck", robots: { index: false } };

export default async function SchoolsPage({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const en = (await searchParams).c === "es";
  const q = en ? "?c=es" : "";
  return (
    <article className="printsheet schools">
      <p className="draft-banner" role="note">
        {en ? "Draft: this pack needs a legal check (including the Children's Code) before it's given to any school." : "Borrador: este paquete necesita una revisión legal (incluido el código de protección de menores) antes de dárselo a ningún colegio."}
      </p>
      <h1>🏫 {en ? "Setting up Loop Deck in a school" : "Cómo empezar con Loop Deck en un colegio"}</h1>
      <h2>{en ? "How it works in class" : "Cómo funciona en clase"}</h2>
      <ul>
        <li>{en ? "The teacher shows a Classroom lesson in board mode; pupils answer on mini whiteboards." : "El profesor proyecta una lección en modo pizarra; los alumnos contestan en minipizarras."}</li>
        <li>{en ? "To ask someone, the teacher picks a seat number. Names are never typed in." : "Para preguntar, el profesor elige un número de puesto. Nunca se escriben nombres."}</li>
        <li>{en ? "Printable sheets and lesson plans come from the same lessons." : "Las fichas y los planes de clase salen de las mismas lecciones."}</li>
      </ul>
      <h2>{en ? "What Loop Deck does not do" : "Lo que Loop Deck no hace"}</h2>
      <ul>
        <li>{en ? "No pupil accounts, names or records. Pupil seat codes carry no AI credits." : "No hay cuentas, nombres ni fichas de alumnos. Los códigos de puesto no tienen créditos de IA."}</li>
        <li>{en ? "Loop Deck keeps no recordings of anyone's voice. Where the browser's speech recognition is used, the browser's maker may process the audio to turn it into words." : "Loop Deck no guarda grabaciones de la voz de nadie. Si se usa el reconocimiento de voz del navegador, su fabricante puede procesar el audio para pasarlo a texto."}</li>
        <li>{en ? "Pupils' work is not sent to any server or AI." : "El trabajo de los alumnos no se envía a ningún servidor ni a ninguna IA."}</li>
        <li>{en ? "Progress stays on the device it was made on." : "El progreso se queda en el dispositivo donde se hizo."}</li>
      </ul>
      <h2>{en ? "Getting started" : "Para empezar"}</h2>
      <ol>
        <li>
          {en ? "Open " : "Abre "}
          <a href={`/teach${q}`}>{en ? "For teachers" : "Para profesores"}</a>
          {en ? " and pick a lesson." : " y elige una lección."}
        </li>
        <li>{en ? "Type your scheme's topics into the matcher to see what fits each one." : "Escribe los temas de tu programa en el buscador de temas para ver qué encaja."}</li>
        <li>{en ? "Try board mode on the whiteboard before the lesson; check the sound." : "Prueba el modo pizarra antes de la clase y comprueba el sonido."}</li>
      </ol>
      <p className="note">
        🎁 <a href={`/schools/pilot${q}`}>{en ? "A free pilot term for a few schools →" : "Un trimestre piloto gratis para unos pocos colegios →"}</a>
      </p>
      <h2>{en ? "Before a school uses it (for the owner)" : "Antes de que lo use un colegio (para el responsable)"}</h2>
      <ul>
        <li>{en ? "Legal check of this pack and of the privacy page." : "Revisión legal de este paquete y de la página de privacidad."}</li>
        <li>{en ? "A Spanish teacher's review of the new content (see the review pack)." : "Revisión del contenido nuevo por un profesor nativo (ver el paquete de revisión)."}</li>
      </ul>
    </article>
  );
}
