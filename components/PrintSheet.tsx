/** A printable sheet for each Classroom lesson (26 Dec, #36): the board, the new examples, the questions, then the answers. */
import { moreChecks, type Lesson } from "@/content/classroom";

export default function PrintSheet({ l }: { l: Lesson }) {
  const ui = l.lang === "es" ? "en" : "es";
  const qs = [...l.checks, ...moreChecks(l)].slice(0, 12);
  const en = ui === "en";
  return (
    <article className="printsheet" lang={ui}>
      <p className="noprint">
        <button type="button" className="btn" data-print>
          🖨️ {en ? "Print" : "Imprimir"}
        </button>
      </p>
      <h1>{l.title}</h1>
      <p className="ps-name">{en ? "Name / seat: ________________   Date: ________" : "Nombre / puesto: ________________   Fecha: ________"}</p>
      <section className="ps-board">
        {l.board.map((c) => (
          <div key={c.label}>
            <h2>{c.label}</h2>
            <ul lang={l.lang}>
              {c.rows.map((r) => (
                <li key={r.id}>
                  {r.t} <small lang={ui}>— {r.tr}</small>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
      {l.extra?.length ? (
        <section>
          <h2>{en ? "More examples: which side?" : "Más ejemplos: ¿de qué lado?"}</h2>
          <ol lang={l.lang}>
            {l.extra.map((x, k) => (
              <li key={k}>
                {x.t} <small lang={ui}>({x.tr})</small> ☐ {l.board[0]!.label.split(":")[0]} ☐ {l.board[1]?.label.split(":")[0]}
              </li>
            ))}
          </ol>
        </section>
      ) : null}
      <section>
        <h2>{en ? "Questions" : "Preguntas"}</h2>
        <ol>
          {qs.map((c, k) => (
            <li key={k}>
              <span lang={l.lang}>{c.q}</span>
              <br />
              {c.o.map((o, j) => (
                <span key={j} className="ps-opt">
                  ☐ {o}
                </span>
              ))}
            </li>
          ))}
        </ol>
      </section>
      <section>
        <h2>{en ? "Your own line" : "Tu frase"}</h2>
        <p className="ps-lines">______________________________________________________________</p>
        <p className="ps-lines">______________________________________________________________</p>
      </section>
      <section className="ps-answers">
        <h2>{en ? "Answers (for the teacher)" : "Soluciones (para el profesor)"}</h2>
        <ol>
          {qs.map((c, k) => (
            <li key={k}>
              <b>{c.o[c.a]}</b> — {c.why}
            </li>
          ))}
        </ol>
      </section>
    </article>
  );
}
