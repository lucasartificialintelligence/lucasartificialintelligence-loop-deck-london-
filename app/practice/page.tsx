import { BOSSES, CHECKS, GRAMMAR_LESSONS, LABS, PACKS, RESCUES } from "@/lib/lessons-list";
import { GRAMMAR_TRACK } from "@/content/curriculum";
import PhraseRequest from "@/components/PhraseRequest";
import RecentlyAdded from "@/components/RecentlyAdded";

/**
 * Práctica: everything beside the twelve core modules. The placement check, the spoken checkpoints, the London Life
 * packs, the labs (Track C),
 * and Track B, sentence architecture by ear (modules 13–24).
 */
export default function Practice() {
  const [placement, ...checkpoints] = CHECKS;
  const ready = new Map(GRAMMAR_LESSONS.map((l) => [l.module, l]));
  return (
    <>
      <h1>Práctica</h1>
      <p className="note">Lo que va aparte de los doce módulos: por dónde empezar, pruebas de calle, laboratorios cortos y la segunda parte del curso.</p>

      <section className="card">
        <h3>¿Lo necesitas ya? Rescate en 3 minutos</h3>
        <div className="row">
          {RESCUES.map((r) => (
            <a key={r.id} className="btn ghost" href={`/lesson/${r.id}`}>
              {r.titleEs}
            </a>
          ))}
        </div>
      </section>

      <section className="card">
        <h3>¿Por dónde empiezo?</h3>
        <p className="note">{placement!.goalEs}</p>
        <a className="btn" href={`/lesson/${placement!.id}`}>
          ▶ Prueba de nivel ({placement!.minutes} min)
        </a>
      </section>

      <section className="card">
        <h3>Pruebas de la semana y del mes</h3>
        <p className="note">Hechas con tus propias lecciones y tu repaso. Al final ves cuánto has subido.</p>
        <div className="row">
          <a className="btn" href="/test/week">
            Prueba de la semana
          </a>
          <a className="btn ghost" href="/test/month">
            Prueba del mes
          </a>
          <a className="btn ghost" href="/tap">
            Modo tocar (sin hablar)
          </a>
        </div>
      </section>

      <h2>Pruebas de calle</h2>
      <ul className="links">
        {checkpoints.map((l) => (
          <li key={l.id}>
            <a href={`/lesson/${l.id}`}>
              <strong>{l.titleEs}</strong>
              <small>{l.goalEs}</small>
            </a>
          </li>
        ))}
      </ul>

      <h2>Vida en Londres</h2>
      <p className="note">Escenas cortas para tu vida nueva: llegar, el piso, el trabajo y salir. Si te quedas en blanco, te susurro cómo empezar.</p>
      <ul className="links">
        {PACKS.map((l) => (
          <li key={l.id}>
            <a href={`/lesson/${l.id}`}>
              <strong>{l.titleEs}</strong>
              <small>
                {l.minutes} min · {l.goalEs}
              </small>
            </a>
          </li>
        ))}
      </ul>

      <h2>Laboratorios</h2>
      <p className="note">De 5 a 8 minutos: un sonido, un hábito o el oído, a fondo. Cuando quieras.</p>
      <ul className="links">
        {LABS.map((l) => (
          <li key={l.id}>
            <a href={`/lesson/${l.id}`}>
              <strong>{l.titleEs}</strong>
              <small>
                {l.minutes} min · {l.goalEs}
              </small>
            </a>
          </li>
        ))}
      </ul>

      <h2>A tu medida</h2>
      <ul className="links">
        <li>
          <a href="/playlist?min=15">
            <strong>Lista de 15 minutos</strong>
            <small>Lo que toca repasar, tu sonido más flojo y oído, cortado a 15 minutos (o a 5, o a 30).</small>
          </a>
        </li>
        <li>
          <a href="/practice/mias">
            <strong>Mis frases</strong>
            <small>Escribe las frases que tú necesitas (en español y en inglés) y practícalas como una lección.</small>
          </a>
        </li>
      </ul>

      <h2>Jefes finales</h2>
      <p className="note">Seis minutos de frases difíciles para un solo hábito. Saca un 80 en todas y ese hábito es tuyo.</p>
      <ul className="links">
        {BOSSES.map((l) => (
          <li key={l.id}>
            <a href={`/lesson/${l.id}`}>
              <strong>{l.titleEs}</strong>
              <small>
                {l.minutes} min · {l.goalEs}
              </small>
            </a>
          </li>
        ))}
      </ul>

      <h2>Parte 2: construir frases</h2>
      <p className="note">Módulos 13–24: cómo se unen las frases en inglés, de oído, sin nombres de gramática.</p>
      <ol className="modules">
        {GRAMMAR_TRACK.map((m) => {
          const l = ready.get(m.n);
          return l ? (
            <li key={m.n}>
              <a href={`/lesson/${l.id}`}>
                <span className="n">{m.n}</span>
                <span>
                  <strong>{l.titleEs}</strong>
                  <small>{l.title}</small>
                </span>
              </a>
            </li>
          ) : (
            <li key={m.n} className="soon">
              <div>
                <span className="n">{m.n}</span>
                <span>
                  <strong>{m.titleEs}</strong>
                  <small>
                    {m.title} · próximamente{m.street ? " · simulación en la calle" : ""}
                  </small>
                </span>
              </div>
            </li>
          );
        })}
      </ol>

      <RecentlyAdded course="en" />
      <PhraseRequest />

      <p className="note" style={{ marginTop: 24 }}>
        ¿Das clase? <a href="/tutor">Resultados de tus alumnos en diapositivas →</a>
      </p>
    </>
  );
}
