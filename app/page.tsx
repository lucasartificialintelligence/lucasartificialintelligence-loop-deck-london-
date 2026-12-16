import { listLessons } from "@/lib/lessons";
import Continue from "@/components/Continue";
import { RESCUES } from "@/lib/lessons-list";

export const dynamic = "force-dynamic";

/**
 * Home: one path. A big Continue button takes most of the screen; three-minute rescues for right now sit under it; the
 * twelve modules are folded away. Labs, tests, results and London Mate live in Práctica and Mi progreso.
 */
export default async function Home() {
  const lessons = await listLessons();
  return (
    <>
      <h1>Habla inglés de Londres. Sin apuntes.</h1>
      <p className="note">Auriculares puestos, móvil en el bolsillo. Escuchas, piensas y respondes en voz alta. Tu respuesta se comprueba en tu móvil y te decimos una sola cosa para mejorar.</p>
      <Continue />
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
    </>
  );
}
