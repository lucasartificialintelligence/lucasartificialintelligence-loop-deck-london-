/**
 * For teachers (26 Dec, #35–40): board mode, printable sheets, lesson plans and scheme matching for every Classroom
 * lesson. Nothing about pupils is stored anywhere: seats are numbers, and the teacher's own words stay on their device.
 */
import type { Metadata } from "next";
import { lessonsFor } from "@/content/classroom";

export const metadata: Metadata = { title: "For teachers · Loop Deck" };

export default async function TeachPage({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const es = (await searchParams).c === "es";
  const course = es ? "es" : "en";
  const en = es;
  const q = es ? "?c=es" : "";
  return (
    <section className="teach">
      <h1>👩‍🏫 {en ? "For teachers" : "Para profesores"}</h1>
      <p>{en ? "Every Classroom lesson works on the whiteboard and on paper. Pupils answer on mini whiteboards; you pick a seat number to answer. No pupil names, no accounts, nothing stored." : "Cada lección de la clase funciona en la pizarra y en papel. Los alumnos contestan en minipizarras y tú eliges un número de puesto. Sin nombres de alumnos, sin cuentas, sin guardar nada."}</p>
      <p className="rvq-actions">
        <a className="btn" href={`/scheme${q}`}>
          📋 {en ? "Match your scheme of work" : "Cruza tu programa"}
        </a>
        <a className="btn ghost" href={`/teach/term${q}`}>
          🗓️ {en ? "Term-by-term plan" : "Plan por trimestres"}
        </a>
        <a className="btn ghost" href={`/teach/cover${q}`}>
          🧑‍🏫 {en ? "Cover lessons" : "Clases para sustitutos"}
        </a>
        <a className="btn ghost" href={`/whiteboard${q}`}>
          🏆 {en ? "Whiteboard class mode" : "Modo pizarra digital"}
        </a>
        <a className="btn ghost" href={`/teach/cpd${q}`}>
          🎓 {en ? "A short course for teachers" : "Un curso corto para profes"}
        </a>
        <a className="btn ghost" href={`/make${q}`}>
          ✂️ {en ? "Cut and make: printable speaking pieces" : "Recorta y monta: piezas para hablar"}
        </a>
        <a className="btn ghost" href={`/teach/standards${q}`}>
          ⚖️ {en ? "Marking standards" : "Estandarizar la corrección"}
        </a>
        <a className="btn ghost" href={`/teach/cross${q}`}>
          🔬 {en ? "Cross-curricular phrases" : "Frases para otras asignaturas"}
        </a>
        <a className="btn ghost" href={`/teach/passport${q}`}>
          🛂 {en ? "Year 6 → 7 passport" : "Pasaporte de sexto a primero"}
        </a>
        <a className="btn ghost" href={`/teach/parents-evening${q}`}>
          👨‍👩‍👧 {en ? "Parents' evening phrases" : "Frases para reuniones con familias"}
        </a>
        <a className="btn ghost" href={`/make${q}`}>
          🎟️ {en ? "Exit tickets to print" : "Tickets de salida para imprimir"}
        </a>
        <a className="btn ghost" href={`/teach/cover/run${q}`}>
          ▶ {en ? "Cover lesson from one screen" : "Sustitución desde una pantalla"}
        </a>
        <a className="btn ghost" href={`/slides${q}`}>
          🖥️ {en ? "Lesson slides" : "Diapositivas de lecciones"}
        </a>
        <a className="btn ghost" href={`/workbook/a1${q}`}>
          📗 {en ? "Printable workbooks" : "Cuadernos para imprimir"}
        </a>
        <a className="btn ghost" href="/teach/ks3?c=es">
          🗓️ {en ? "Years 7–9 plan" : "Plan de 7.º a 9.º"}
        </a>
        <a className="btn ghost" href="/teach/assess">
          ⏱️ {en ? "Timed speaking assessment" : "Evaluación oral con tiempo"}
        </a>
        <a className="btn ghost" href="/teach/codes">
          🔢 {en ? "Result codes from pupils" : "Códigos de resultados"}
        </a>
        <a className="btn ghost" href="/teach/starters">
          ⚡ {en ? "Five-minute starters" : "Calentamientos de 5 minutos"}
        </a>
        <a className="btn ghost" href="/teach/mats">
          🗂️ {en ? "Speaking mats to print" : "Tapetes de conversación"}
        </a>
        <a className="btn ghost" href="/teach/heatmap">
          🟩 {en ? "Class heatmap" : "Mapa de la clase"}
        </a>
        {/* 1 Jan 2027: the ninth and tenth sets, and school subjects. */}
        <a className="btn ghost" href={`/subjects${q}`}>
          🎒 {en ? "School subjects in two languages" : "Asignaturas en dos idiomas"}
        </a>
        <a className="btn ghost" href="/subjects/letter">
          ✉️ {en ? "Letter for families (Spanish and English)" : "Carta para las familias"}
        </a>
        <a className="btn ghost" href="/teach/observe">
          👀 {en ? "Lesson observation sheet" : "Hoja de observación"}
        </a>
        <a className="btn ghost" href="/teach/moderate">
          ⚖️ {en ? "Moderation helper" : "Ayuda para moderar notas"}
        </a>
        <a className="btn ghost" href={`/teach/pair-levels${course === "en" ? "?c=en" : ""}`}>
          🎚️ {en ? "Three-level pair cards" : "Tarjetas en tres niveles"}
        </a>
        <a className="btn ghost" href={`/teach/soundboard${course === "en" ? "?c=en" : ""}`}>
          🔊 {en ? "Class soundboard" : "Botonera para la clase"}
        </a>
        <a className="btn ghost" href="/teach/seating">
          🪑 {en ? "Seating plan (seat numbers)" : "Plano de la clase (números)"}
        </a>
        <a className="btn ghost" href="/teach/turns">
          🗣️ {en ? "Speaking turns per seat" : "Turnos de palabra por asiento"}
        </a>
        <a className="btn ghost" href="/teach/vocab-test">
          📝 {en ? "Vocabulary test sheet" : "Hoja de vocabulario"}
        </a>
        <a className="btn ghost" href="/teach/word-of-the-day">
          🌟 {en ? "Word of the day" : "Palabra del día"}
        </a>
        <a className="btn ghost" href="/subjects/word-wall">
          🧱 {en ? "Bilingual word wall" : "Mural bilingüe de palabras"}
        </a>
        <a className="btn ghost" href="/teach/homework-code">
          🔑 {en ? "Homework by code" : "Deberes con código"}
        </a>
        <a className="btn ghost" href={`/teach/pair-cards${course === "en" ? "?c=en" : ""}`}>
          👥 {en ? "Pair-work cards" : "Tarjetas para parejas"}
        </a>
        <a className="btn ghost" href="/teach/cover/subjects">
          📦 {en ? "Cover lesson for a subject topic" : "Clase de guardia por asignatura"}
        </a>
        <a className="btn ghost" href="/teach/topic-card">
          🗓️ {en ? "Topic of the week card" : "Tarjeta del tema de la semana"}
        </a>
        <a className="btn ghost" href="/teach/starter-maker">
          ⏱️ {en ? "Starter from a subject topic" : "Calentamiento de un tema"}
        </a>
        <a className="btn ghost" href="/teach/quiz">
          🙋 {en ? "Seat-code class quiz" : "Concurso por número de asiento"}
        </a>
        <a className="btn ghost" href="/teach/challenge">
          🏁 {en ? "Class challenge week" : "Semana de reto de la clase"}
        </a>
        <a className="btn ghost" href="/teach/term-report">
          📝 {en ? "End-of-term speaking report" : "Informe oral de fin de trimestre"}
        </a>
        <a className="btn ghost" href="/teach/department/overview">
          🏫 {en ? "Department overview (heatmaps)" : "Resumen del departamento (mapas)"}
        </a>
        <a className="btn ghost" href="/teach/department/term">
          🏫 {en ? "Department term pack" : "Paquete trimestral del departamento"}
        </a>
        <a className="btn ghost" href="/teach/assign">
          📌 {en ? "Set an activity (Classroom, Teams)" : "Poner una tarea (Classroom, Teams)"}
        </a>
        <a className="btn ghost" href="/teach/unit/a1/print">
          🖨️ {en ? "Unit packs to print" : "Unidades para imprimir"}
        </a>
        <a className="btn ghost" href="/teach/department-share">
          🏫 {en ? "Share with your department" : "Compartir con el departamento"}
        </a>
        <a className="btn ghost" href="/teach/ambassador">
          🤝 {en ? "Recommend Loop Deck" : "Recomienda Loop Deck"}
        </a>
        <a className="btn ghost" href="/schools/paperwork">
          📄 {en ? "Paperwork for schools" : "Documentación para centros"}
        </a>
        <a className="btn ghost" href={`/teach/department${q}`}>
          🧑‍💼 {en ? "Head of department pack" : "Pack para jefatura"}
        </a>
        <a className="btn ghost" href={`/teach/language-week${q}`}>
          🎉 {en ? "Language week kit" : "Semana de los idiomas"}
        </a>
        <a className="btn ghost" href={`/primary${q}`}>
          🧸 {en ? "Primary units" : "Unidades de primaria"}
        </a>
        <a className="btn ghost" href="/newcomer">
          🎒 {en ? "Newly arrived pupils (English)" : "Alumnos recién llegados (inglés)"}
        </a>
        <a className="btn ghost" href={`/teach/playlist${q}`}>
          📋 {en ? "Class playlist (one QR)" : "Lista para la clase (un QR)"}
        </a>
        <a className="btn ghost" href={`/teach/homework${q}`}>
          📚 {en ? "QR homework sheet" : "Hoja de deberes con QR"}
        </a>
        <a className="btn ghost" href={`/teach/mock${q}`}>
          ⏱️ {en ? "Mock speaking test" : "Simulacro de examen oral"}
        </a>
        <a className="btn ghost" href={`/teach/letter${q}`}>
          ✉️ {en ? "Letter to parents" : "Carta a las familias"}
        </a>
        <a className="btn ghost" href={`/club${q}`}>
          ☕ {en ? "Conversation club kit (adults)" : "Kit de club de conversación (adultos)"}
        </a>
        <a className="btn ghost" href={`/work/hospitality${q}`}>
          🍽️ {en ? "Workplace packs" : "Packs para el trabajo"}
        </a>
        <a className="btn ghost" href={`/teach/builder${q}`}>
          🧱 {en ? "Lesson builder" : "Creador de clases"}
        </a>
        <a className="btn ghost" href={`/teach/pack${q}`}>
          🏫 {en ? "Whole-school pack" : "Pack para todo el centro"}
        </a>
        <a className="btn ghost" href={`/teach/rubric${q}`}>
          📋 {en ? "Speaking rubric (paper)" : "Rúbrica oral (papel)"}
        </a>
        <a className="btn ghost" href={`/teach/log${q}`}>
          📒 {en ? "Teaching log" : "Diario de clase"}
        </a>
        <a className="btn ghost" href="/teach/exchange">
          🤝 {en ? "Exchange classes" : "Clases de intercambio"}
        </a>
        <a className="btn ghost" href={`/taboo${q}`}>
          🚫 {en ? "Say it without the word" : "Dilo sin la palabra"}
        </a>
        <a className="btn ghost" href={`/schools${q}`}>
          🏫 {en ? "Setting up in a school" : "Para empezar en un colegio"}
        </a>
      </p>
      <table className="lplan-t teach-t">
        <thead>
          <tr>
            <th>{en ? "Lesson" : "Lección"}</th>
            <th>{en ? "Level" : "Nivel"}</th>
            <th>{en ? "Board" : "Pizarra"}</th>
            <th>{en ? "Sheet" : "Ficha"}</th>
            <th>{en ? "Plan" : "Plan"}</th>
          </tr>
        </thead>
        <tbody>
          {lessonsFor(course).map((l) => (
            <tr key={l.id}>
              <td>{l.title}</td>
              <td>{l.level}</td>
              <td>
                <a href={`/board/${l.id}`}>🖥️</a>
              </td>
              <td>
                <a href={`/print/${l.id}`}>🖨️</a>
              </td>
              <td>
                <a href={`/plan/${l.id}`}>📝</a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
