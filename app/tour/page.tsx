/** A guided tour (30 Dec, #30): first win → a lesson → real life → the level report → the printables. Not the homepage. */
import type { Metadata } from "next";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "How Loop Deck works · a 5-step tour", description: "Speak from the first minute: a real phrase, a lesson, real-life scenes, a level report and printable classroom pieces." };

export default async function Tour({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  const q = course === "es" ? "?c=es" : "";
  const steps = en
    ? [
        ["⭐", "Say your first phrase", "One real phrase in the first minute: hear it, say it, ding.", `/start?learn=es`],
        ["🎧", "Do a lesson", "The voice asks; you answer out loud; the phone gives an estimate, line by line.", "/spanish/es01"],
        ["🌍", "Live a day in Madrid", "Breakfast, the metro, the market, tapas: eight short spoken scenes.", `/day${q}`],
        ["📊", "See your level report", "Where you are, what it means and your next three steps. Here's a sample.", `/level?c=es&demo=1`],
        ["✂️", "Teach with it", "Free printable speaking pieces, lesson plans and cover lessons for the classroom.", `/make${q}`],
      ]
    : [
        ["⭐", "Di tu primera frase", "Una frase de verdad en el primer minuto: escúchala, dila, ding.", `/start?learn=en`],
        ["🎧", "Haz una lección", "La voz pregunta; contestas en voz alta; el móvil da una estimación, frase a frase.", "/lesson/l01"],
        ["🌍", "Vive un día en Londres", "El desayuno, el metro, el mercado, el pub: ocho escenas habladas cortas.", `/day${q}`],
        ["📊", "Mira tu informe de nivel", "Dónde estás, qué significa y tus tres próximos pasos. Aquí tienes un ejemplo.", `/level?demo=1`],
        ["✂️", "Enseña con él", "Piezas gratis para hablar en clase, planes de clase y clases para sustitutos.", `/make${q}`],
      ];
  return (
    <section className="mk tour">
      <h1>👋 {en ? "How Loop Deck works, in five steps" : "Cómo funciona Loop Deck, en cinco pasos"}</h1>
      <p className="lead">{en ? "Speak 80% of the time. No writing, no homework: hear it, say it, get a clean signal, lock it in, then use it in a real conversation." : "Habla el 80 % del tiempo. Sin escribir, sin deberes: escúchalo, dilo, recibe una señal clara, fíjalo y úsalo en una conversación real."}</p>
      <ol className="tour-steps">
        {steps.map(([icon, h, line, href], i) => (
          <li key={h} className="card">
            <span className="rl-icon" aria-hidden="true">
              {icon}
            </span>
            <div>
              <h2>
                {i + 1}. {h}
              </h2>
              <p>{line}</p>
              <a className="btn small" href={href}>
                {en ? "Try it →" : "Pruébalo →"}
              </a>
            </div>
          </li>
        ))}
      </ol>
      <p className="note">{en ? "Your voice: the 🎙️ listens only when you tap it, and Loop Deck keeps no recordings of your voice. Your progress stays on your device." : "Tu voz: el 🎙️ solo escucha cuando lo pulsas, y Loop Deck no guarda grabaciones de tu voz. Tu progreso se queda en tu dispositivo."}</p>
    </section>
  );
}
