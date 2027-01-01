import type { Metadata } from "next";
import CourseGoal from "@/components/CourseGoal";
import TryOne from "@/components/TryOne";
import { listLessons } from "@/lib/lessons";
import Continue from "@/components/Continue";
import DirectionSwitch from "@/components/DirectionSwitch";
import FoundationPath from "@/components/FoundationPath";
import { EN_TIPS, EN_TIP_CHAPTERS } from "@/content/english-tips";
import { sceneFor } from "@/content/roleplays";
import TipList from "@/components/TipList";
import Horizon from "@/components/Horizon";
import TroubleCard from "@/components/TroubleCard";
import { RESCUES } from "@/lib/lessons-list";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Loop Deck · Inglés de Londres sin apuntes",
  description: "Aprende a entender y hablar el inglés británico de Londres: audio con auriculares, respondes en voz alta y tu móvil te corrige. Gratis, sin cuenta.",
  openGraph: { title: "Loop Deck · Inglés de Londres", description: "Sin escribir. Sin deberes. Solo habla en tu trayecto: inglés de Londres, en voz alta.", type: "website", locale: "es_ES" },
};

/** Questions people search for, answered (structured data for search engines). */
const FAQ = [
  ["¿Cómo entender el inglés británico rápido?", "Escuchando frases reales de Londres a velocidad de calle, luego despacio para ver cómo se juntan las palabras, y otra vez rápido. Loop Deck lo hace en cada lección."],
  ["¿Necesito cuenta o pagar?", "No. Las lecciones son gratis y no hace falta cuenta. Tu progreso se guarda en tu móvil."],
  ["¿Mi voz se graba en un servidor?", "No. Tu respuesta se comprueba en tu propio móvil y no se envía."],
  ["¿Sirve para la pronunciación del inglés de Londres?", "Sí: practica la t de Londres, la schwa, el ritmo y las formas como gonna y wanna, con nota y consejo en cada respuesta."],
];

/**
 * Home: one path. A big Continue button takes most of the screen; three-minute rescues for right now sit under it; the
 * twelve modules are folded away. Labs, tests, results and London Mate live in Práctica and Mi progreso.
 */
export default async function Home() {
  const lessons = await listLessons();
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }) }} />
      <DirectionSwitch current="es_to_en" follow />
      <section className="homehero">
        <span className="homehero-pill">🎧 Solo habla · inglés de Londres</span>
        {/* 1 Jan: the front door sells the outcome first (owner approved). */}
        <h1>
          Sin escribir. Sin deberes. <span className="grad">Solo habla en tu trayecto.</span>
        </h1>
        <p>Inglés de Londres: lo oyes, lo dices en voz alta y tu móvil te da una estimación de qué tal. Diez minutos al día, de camino al trabajo.</p>
        <div className="homehero-cta">
          <a className="btn big" href="/start?learn=en">
            ▶ Empieza por aquí
          </a>
          <a className="btn ghost" href="#base">
            Ver el camino ↓
          </a>
        </div>
        <ul className="homehero-proof">
          <li>
            <b>🎧 Manos libres</b>
            <span>Con cascos, sin mirar la pantalla: en el bus, andando, cocinando.</span>
          </li>
          <li>
            <b>🗣️ Cada respuesta la dices tú</b>
            <span>En voz alta y de memoria. Nada de tocar la opción correcta para pasar.</span>
          </li>
          <li>
            <b>🔁 Tus errores vuelven</b>
            <span>Las frases que fallas salen otra vez, hasta que te salen bien.</span>
          </li>
        </ul>
        <div className="homehero-chips">
          <span>8 pasos</span>
          <span>{EN_TIPS.length} trucos</span>
          <span>Gratis, sin cuenta</span>
        </div>
      </section>
      {/* 1 Jan (#40): try it before anything else is asked. */}
      <TryOne learn="en" />
      <CourseGoal course="en" compact />
      <TroubleCard lang="en" />
      <div className="sechead" id="base">
        <span className="sechead-icon">🗺️</span>
        <div>
          <h2>Los primeros pasos</h2>
          <p>De cero a tu primera conversación, en 8 pasos.</p>
        </div>
      </div>
      <FoundationPath lang="en" />
      <div className="sechead" id="trucos">
        <span className="sechead-icon">⚡</span>
        <div>
          <h2>Trucos y consejos para principiantes</h2>
          <p>Atajos de un minuto.<span className="swipehint"> Desliza cada fila.</span> Mejor después del paso 5.</p>
        </div>
      </div>
      <TipList
        ui="es"
        order={EN_TIPS.map((l) => l.id)}
        chapters={EN_TIP_CHAPTERS.map((c) => ({
          title: c.title,
          tag: c.tag,
          icon: c.icon,
          color: c.color,
          items: c.ids.map((n) => {
            const l = EN_TIPS[n - 1]!;
            return { id: l.id, n, href: `/lesson/${l.id}`, title: l.titleEs, summary: l.goalEs, minutes: l.minutes, scene: !!sceneFor(l.id) };
          }),
        }))}
      />
      {/* One door (18 Dec, the spec review): the path is the way in; every other tool waits in this drawer. */}
      <details className="extras">
        <summary>
          <strong>🧰 Extras</strong>
          <small>Escenas, tus trampas, modo trayecto, frases clave, 60 segundos, la cena y el rescate</small>
        </summary>
        <div className="dailypair">
          <a className="lnext" href="/leer" style={{ ["--c" as string]: "#34d399" }}>
            <span className="lnext-icon" aria-hidden="true">📖</span>
            <span className="lnext-body">
              <small>3 niveles · 21 historias</small>
              <strong>Lee a la vez: lee historias en voz alta, el móvil te sigue</strong>
            </span>
            <span className="lnext-go" aria-hidden="true">→</span>
          </a>
          <a className="lnext" href="/direcciones" style={{ ["--c" as string]: "#f59e0b" }}>
            <span className="lnext-icon" aria-hidden="true">🧭</span>
            <span className="lnext-body">
              <small>3 niveles · un mapa que se mueve</small>
              <strong>Indicaciones: síguelas y luego dalas en voz alta</strong>
            </span>
            <span className="lnext-go" aria-hidden="true">→</span>
          </a>
          <a className="lnext" href="/hotseat" style={{ ["--c" as string]: "#ef4444" }}>
            <span className="lnext-icon" aria-hidden="true">⏱️</span>
            <span className="lnext-body">
              <small>Avanzado · C1–C2</small>
              <strong>Reto de 60 segundos: un tema, un minuto sin parar</strong>
            </span>
            <span className="lnext-go" aria-hidden="true">→</span>
          </a>
          <a className="lnext" href="/escenas" style={{ ["--c" as string]: "#f472b6" }}>
            <span className="lnext-icon" aria-hidden="true">🎬</span>
            <span className="lnext-body">
              <small>Una escena por truco</small>
              <strong>Escenas animadas: practica cada truco hablando</strong>
            </span>
            <span className="lnext-go" aria-hidden="true">→</span>
          </a>
          <a className="lnext" href="/calentamiento" style={{ ["--c" as string]: "#fb923c" }}>
            <span className="lnext-icon" aria-hidden="true">🔥</span>
            <span className="lnext-body">
              <small>Cada día · 5 min</small>
              <strong>Tus trampas: solo las frases que más se te resisten</strong>
            </span>
            <span className="lnext-go" aria-hidden="true">→</span>
          </a>
          <a className="lnext" href="/playlist?min=20" style={{ ["--c" as string]: "#38bdf8" }}>
            <span className="lnext-icon" aria-hidden="true">🎧</span>
            <span className="lnext-body">
              <small>Manos libres · 10–30 min</small>
              <strong>Sesión de trayecto: con cascos, sin mirar la pantalla</strong>
            </span>
            <span className="lnext-go" aria-hidden="true">→</span>
          </a>
          <a className="lnext" href="/frases" style={{ ["--c" as string]: "#fbbf24" }}>
            <span className="lnext-icon" aria-hidden="true">⭐</span>
            <span className="lnext-body">
              <small>Tu guía de bolsillo</small>
              <strong>Mis frases clave: las que guardaste en las escenas</strong>
            </span>
            <span className="lnext-go" aria-hidden="true">→</span>
          </a>
          <a className="lnext" href="/sesenta" style={{ ["--c" as string]: "#a78bfa" }}>
            <span className="lnext-icon" aria-hidden="true">⏱️</span>
            <span className="lnext-body">
              <small>1 minuto · sin preparar</small>
              <strong>60 segundos: situaciones rápidas, en voz alta</strong>
            </span>
            <span className="lnext-go" aria-hidden="true">→</span>
          </a>
          <a className="lnext rpcard" href="/roleplay/dinner-en" style={{ ["--c" as string]: "#f472b6" }}>
            <span className="lnext-icon" aria-hidden="true">🎭</span>
            <span className="lnext-body">
              <small>Final de nivel · juego de rol</small>
              <strong>Salir a cenar en Londres: pide, sal del paso y paga</strong>
            </span>
            <span className="lnext-go" aria-hidden="true">→</span>
          </a>
        </div>
        <section className="rescue">
          <h3>¿Lo necesitas ya? Rescate en 3 minutos</h3>
          <div className="row">
            {RESCUES.map((r) => (
              <a key={r.id} className="btn ghost" href={`/lesson/${r.id}`}>
                {r.titleEs}
              </a>
            ))}
          </div>
        </section>
      </details>

      <Horizon lang="en" />
      <p className="note">Auriculares puestos, móvil en el bolsillo. Escuchas, piensas y respondes en voz alta. Tu respuesta se comprueba en tu móvil y te decimos una sola cosa para mejorar.</p>
      <Continue />
      <p className="note">
        ¿Primera vez? <a href="/lesson/welcome">Escucha la bienvenida (2 min)</a>: cómo funciona y qué decir si te pierdes.
      </p>
      <p className="note privacy">🔒 Loop Deck no guarda grabaciones de tu voz. Sin cuentas. Sin rastreo.</p>
      <details className="card">
        <summary>Los 12 módulos</summary>
      <ol className="modules">
        {lessons.map((l) =>
          l.ready && l.id ? (
            <li key={l.module}>
              <a href={`/lesson/${l.id}`}>
                <span className="n">{l.module}</span>
                <span>
                  <strong>{l.titleEs}</strong>
                  <small>
                    {l.title}
                    {l.street ? " · simulación en la calle" : ""}
                  </small>
                </span>
              </a>
            </li>
          ) : (
            <li key={l.module} className="soon">
              <div>
                <span className="n">{l.module}</span>
                <span>
                  <strong>{l.titleEs}</strong>
                  <small>{l.title} · próximamente</small>
                </span>
              </div>
            </li>
          ),
        )}
      </ol>
      </details>
      <p className="note footer">
        <a href="/privacidad">Privacidad</a> · <a href="/como-puntuamos">Cómo puntuamos</a> · <a href="/novedades">Novedades</a> · <a href="/sound-check">Prueba de sonido</a> · <a href="/para/mexico">Por países</a>
      </p>
    </>
  );
}
