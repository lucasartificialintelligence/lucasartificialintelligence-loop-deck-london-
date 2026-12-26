import { BRAND, ENGLISH_COURSE } from "@/lib/brand";
import type { Metadata } from "next";

export const metadata: Metadata = { title: `Cómo puntuamos tu voz · ${BRAND} ${ENGLISH_COURSE}` };

/** How the on-phone score works, in plain Spanish, so the feedback is trusted and useful. */
export default function HowWeScore() {
  return (
    <>
      <h1>Cómo puntuamos tu voz</h1>
      <p className="note">Todo se calcula en tu móvil. Es una estimación para ayudarte a mejorar, no una nota oficial de ningún examen.</p>
      <section className="card">
        <h3>Las cuatro partes de tu nota</h3>
        <ul>
          <li>
            <strong>Precisión</strong>: cuántas palabras del modelo se oyeron, y cuáles casi. «I'm» y «I am», «gonna» y «going to», «25» y «twenty-five» cuentan igual.
          </li>
          <li>
            <strong>Completo</strong>: si dijiste la frase entera.
          </li>
          <li>
            <strong>Fluidez</strong>: tu ritmo en palabras por segundo (lo natural, de 2 a 4) y las pausas largas. Si estás a 0,85×, el objetivo baja.
          </li>
          <li>
            <strong>Ritmo</strong>: si tu voz sube y baja como la grabación de Londres, o si las sílabas fuertes caen en el golpe.
          </li>
        </ul>
      </section>
      <section className="card">
        <h3>Lo que no te resta</h3>
        <ul>
          <li>Ganar tiempo: «let me think», «hold on, how do you say…», «erm».</li>
          <li>Decir la forma completa en vez de la de Londres (la de Londres suma un pequeño bonus).</li>
          <li>Que el móvil escriba números o la ortografía americana.</li>
        </ul>
      </section>
      <section className="card">
        <h3>Los hábitos del español</h3>
        <p>Marcamos «I have 25 years», la «e» delante de la s, la -s que falta y otros. Algunos se oyen en el texto; la «e» antes de la s y la -s final también se escuchan en el sonido, porque el móvil a veces los corrige al escribir. Marcar un hábito nunca resta puntos: te dice qué practicar.</p>
      </section>
      <section className="card">
        <h3>Lo que no podemos medir (todavía)</h3>
        <p>Un análisis de sonido por sonido (fonemas) necesita un servicio especializado de pago. Si tu nota parece injusta, toca «¿Por qué perdí puntos?» o «Reportar un problema».</p>
      </section>
    </>
  );
}
