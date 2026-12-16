import { listLessons } from "@/lib/lessons";

export const dynamic = "force-dynamic";

/** Home: the twelve modules, the method in three lines, and where to start. */
export default async function Home() {
  const lessons = await listLessons();
  const first = lessons.find((l) => l.ready);
  return (
    <>
      <h1>Habla inglés de Londres. Sin apuntes.</h1>
      <p className="note">Auriculares puestos, móvil en el bolsillo. Escuchas, piensas y respondes en voz alta. Tu respuesta se comprueba en tu móvil y te decimos una sola cosa para mejorar.</p>
      {first && (
        <p>
          <a className="btn" href={`/lesson/${first.id}`}>
            ▶ Empezar: {first.titleEs}
          </a>
        </p>
      )}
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
    </>
  );
}
