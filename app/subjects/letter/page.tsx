/** A letter for families, in Spanish and English (1 Jan 2027, the tenth set #13): what the subject pages are. Printable. */
import type { Metadata } from "next";
import PrintButton from "@/components/PrintButton";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Letter for families · Loop Deck" };

export default function Page() {
  return (
    <section className="mk">
      <p className="no-print">
        <PrintButton label="🖨️ Print / Imprimir" />
      </p>
      <article lang="es" className="card">
        <h1>Carta para las familias</h1>
        <p>Estimada familia:</p>
        <p>En clase usamos Loop Deck para ayudar a su hijo o hija a seguir las asignaturas en inglés: matemáticas, ciencias, historia y geografía. Para cada tema hay palabras clave y frases cortas que se escuchan y se dicen en voz alta, en inglés y en español.</p>
        <p>En casa puede abrir la página de asignaturas en el móvil o el ordenador. Es gratis y no hace falta crear una cuenta. La aplicación no pide ni guarda el nombre de nadie, y Loop Deck no guarda grabaciones de la voz de nadie.</p>
        <p>Con cinco minutos al día, antes o después de clase, es suficiente. Si tiene alguna pregunta, hable con el profesor o la profesora.</p>
        <p>Un saludo cordial.</p>
      </article>
      <article lang="en" className="card">
        <h2>Letter for families</h2>
        <p>Dear family,</p>
        <p>In class we use Loop Deck to help your child follow their subjects in English: maths, science, history and geography. Each topic has key words and short sentences to hear and say out loud, in English and Spanish.</p>
        <p>At home you can open the subjects page on a phone or computer. It's free and needs no account. The app doesn't ask for or keep anyone's name, and Loop Deck keeps no recordings of anyone's voice.</p>
        <p>Five minutes a day, before or after lessons, is plenty. If you have any questions, please speak to the teacher.</p>
        <p>Kind regards.</p>
      </article>
      <p className="small muted no-print">Address: lucasartificialintelligence-loop-de.vercel.app/subjects</p>
    </section>
  );
}
