import { BRAND, ENGLISH_COURSE } from "@/lib/brand";
import type { Metadata } from "next";

export const metadata: Metadata = { title: `Privacidad · ${BRAND} ${ENGLISH_COURSE}`, description: "Qué guarda Loop Deck, dónde, y cómo borrarlo. Loop Deck no guarda ni sube grabaciones de tu voz." };

/** What the app keeps, where, and how to delete it: practices, plainly, not legal promises. */
export default function Privacy() {
  return (
    <>
      <h1>Privacidad</h1>
      {/* 1 Jan (review #11): the message first, in human words; the detail follows. */}
      <p className="lead">
        Tú hablas. Tu móvil escucha. Loop Deck guarda la nota en tu móvil, no la grabación.
        <br />
        <span lang="en" className="muted small">You speak. Your phone listens. Loop Deck keeps the score on your phone, not the recording.</span>
      </p>
      <section className="card">
        <h3>Lo corto</h3>
        <ul>
          <li>Loop Deck no guarda ni sube grabaciones de tu voz a sus servidores. Para pasar tu voz a palabras usamos el reconocimiento de voz de tu navegador (en Chrome, el de Google; en Safari, el de Apple), que puede procesarla en sus propios servidores según sus condiciones. La nota se calcula en tu móvil.</li>
          <li>No hay cuentas, ni correo, ni contraseñas.</li>
          <li>No usamos rastreadores ni publicidad.</li>
          {/* 26 Dec (#49): only shown if the owner switches usage counts on. */}
          {process.env.NEXT_PUBLIC_USAGE_COUNTS === "on" && <li>Contamos cuántas veces se abre cada página, por día. Solo la página y el día: sin identificadores, sin cookies y sin tu dirección IP.</li>}
        </ul>
      </section>
      <section className="card">
        <h3>Qué se guarda en tu móvil</h3>
        <ul>
          <li>Tus ajustes, tus notas y tu repaso (en el almacenamiento del navegador).</li>
          <li>Tus grabaciones de la cápsula del tiempo (día 1 y lección 1), solo si las activas tú en Mi progreso. Se quedan en este móvil, en la base de datos del navegador, y nunca se suben.</li>
          <li>Las lecciones que guardes para el metro.</li>
        </ul>
        <p className="note">Lo borras todo en Mi progreso → Borrar todos mis datos. Puedes protegerlo con un PIN y cifrar tus copias con una contraseña.</p>
      </section>
      <section className="card">
        <h3>Qué sale de tu móvil, y solo si lo eliges</h3>
        <ul>
          <li>
            <strong>Compartir mis notas</strong> (desactivado por defecto): los números de cada respuesta, los hábitos marcados, en qué parte te perdiste y los códigos de error del micrófono, con un número al azar de tu móvil que puedes cambiar. Nunca audio, ni palabras, ni tu nombre. Sirve para mejorar las frases que más cuestan. Se borran a los 180 días.
          </li>
          <li>
            <strong>London Mate</strong> (si está activo y lo aceptas): el texto de lo que dices en esa conversación va a un servicio de inteligencia artificial para que te conteste. No se guarda.
          </li>
          <li>
            <strong>Reportar un problema</strong>: lo que escribas, con la lección y la parte.
          </li>
          <li>
            <strong>Comprar</strong> (solo si hay algo a la venta; ahora mismo todo es gratis): el pago lo hace Stripe, que guarda tu recibo; Loop Deck nunca ve tu tarjeta ni guarda tu nombre o tu correo. Guardamos solo una huella de tu código (no el código), qué desbloquea, los créditos que te quedan y un número al azar por dispositivo, distinto del de «Compartir mis notas». Cada respuesta de London Mate con créditos gasta uno; si falla, se devuelve.
          </li>
          <li>
            <strong>Pedir un piloto para un colegio</strong> (solo personal del colegio): tu puesto, el tamaño del colegio, el curso, el trimestre y un correo del trabajo para responderte. Nada sobre ningún alumno. Solo lo usamos para hablar del piloto y lo borramos cuando se decide.
          </li>
        </ul>
      </section>
      <p className="note">¿Preguntas sobre tus datos? Escríbenos con el botón «Reportar un problema».</p>
    </>
  );
}
