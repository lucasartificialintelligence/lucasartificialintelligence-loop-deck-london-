/**
 * Cut and make (28 Dec): printable, speaking-first classroom pieces, free, grouped by topic. Cubes, spinners,
 * pull-tabs, dominoes, role cards, sorting mats, fortune tellers, flip books, verb wheels, clocks, faces, family trees,
 * body charts, board games, bingo, play money, pocket maps, cards and posters, in both courses.
 */
import type { Metadata } from "next";
import { HOW, PRINTABLES, TOPICS, pagesOf } from "@/content/printables";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Cut and make · Loop Deck", description: "Free printable speaking activities for the classroom, by topic: cubes, spinners, dominoes, role cards, bingo, board games, posters and more." };

export default async function MakeIndex({ searchParams }: { searchParams: Promise<{ c?: string; level?: string }> }) {
  const sp = await searchParams;
  const course = sp.c === "es" ? "es" : "en";
  const ui = course === "es" ? "en" : "es";
  const en = ui === "en";
  const q = course === "es" ? "?c=es" : "";
  const level = sp.level === "A1" || sp.level === "A2" ? sp.level : null;
  const all = PRINTABLES[course].filter((p) => !level || p.level === level);
  const lv = (l: string | null) => `/make${course === "es" ? `?c=es${l ? `&level=${l}` : ""}` : l ? `?level=${l}` : ""}`;
  return (
    <section className="mk-index">
      <h1>✂️ {en ? "Cut and make" : "Recorta y monta"}</h1>
      <p className="lead">
        {en
          ? `${PRINTABLES[course].length} printable classroom pieces you cut, fold and build, and then use to speak: every piece is something you say out loud to a partner. Free to print and copy for your class.`
          : `${PRINTABLES[course].length} piezas para la clase que recortas, doblas y montas, y luego usas para hablar: cada pieza es algo que dices en voz alta a un compañero. Gratis para imprimir y copiar en tu clase.`}
      </p>
      <p className="note">
        {en
          ? "Print at 100% on A4 (US Letter, colour and easy-read are options on each piece). Every sheet has a QR code that opens it on screen, with the voice. Each piece has a lesson plan and a teacher's key for cover lessons."
          : "Imprime al 100 % en A4 (carta EE. UU., color y lectura fácil son opciones de cada pieza). Cada hoja tiene un código QR que la abre en pantalla, con la voz. Cada pieza tiene un plan de clase y una clave para sustitutos."}
      </p>
      <div className="row mk-tools">
        <a className="btn" href={`/make/create${q}`}>
          ✏️ {en ? "Make your own (type your phrases)" : "Crea la tuya (escribe tus frases)"}
        </a>
        <a className="btn ghost" href={`/make/wall${q}`}>
          🧱 {en ? "Class wall: what we can say now" : "Mural de la clase: lo que ya sabemos decir"}
        </a>
      </div>
      <nav className="row mk-filter" aria-label={en ? "Level" : "Nivel"}>
        {[null, "A1", "A2"].map((l) => (
          <a key={l ?? "all"} className={`rp-chip small ${level === l ? "on" : ""}`} href={lv(l)} aria-current={level === l ? "page" : undefined}>
            {l ?? (en ? "All levels" : "Todos los niveles")}
          </a>
        ))}
        <span className="muted small">·</span>
        {TOPICS.filter((t) => all.some((p) => p.topic === t.id)).map((t) => (
          <a key={t.id} className="rp-chip small" href={`#${t.id}`}>
            {t.icon} {t.title[ui]}
          </a>
        ))}
      </nav>
      {TOPICS.map((t) => {
        const items = all.filter((p) => p.topic === t.id);
        if (!items.length) return null;
        return (
          <section key={t.id} id={t.id} className="mk-topic">
            <div className="mk-topic-head">
              <h2>
                {t.icon} {t.title[ui]}
              </h2>
              <a className="btn ghost small" href={`/make/topic/${t.id}${q}`}>
                🖨️ {en ? `Print the whole topic (${items.length})` : `Imprimir todo el tema (${items.length})`}
              </a>
            </div>
            <div className="mk-grid">
              {items.map((p) => (
                <a key={p.id} className="mk-card card" href={`/make/${p.id}${q}`}>
                  <span className="mk-thumb" aria-hidden="true">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/make/thumbs/${p.id}.svg`} alt="" loading="lazy" width={210} height={297} />
                  </span>
                  <strong>
                    {p.icon} {p.title[ui]}
                  </strong>
                  <span className="muted small">
                    <span className="mk-level">{p.level}</span> {en ? `About ${HOW[p.kind].mins} min · ` : `Unos ${HOW[p.kind].mins} min · `}
                    {pagesOf(p) === 1 ? (en ? "1 page" : "1 página") : en ? `${pagesOf(p)} pages` : `${pagesOf(p)} páginas`}
                  </span>
                </a>
              ))}
            </div>
          </section>
        );
      })}
      <p className="note">
        <a href={`/teach${q}`}>{en ? "← More for teachers" : "← Más para profesores"}</a>
      </p>
    </section>
  );
}
