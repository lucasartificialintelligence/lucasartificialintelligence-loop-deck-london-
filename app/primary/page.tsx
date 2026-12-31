/** Primary (31 Dec, #13): teacher-led, picture-led units with an original song and a game. No child accounts. */
import type { Metadata } from "next";
import { PRIMARY } from "@/content/more-4";
import { SayLine } from "@/components/More2";
import PrintNow from "@/components/PrintNow";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Primary · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk-index">
      <h1>🧸 {en ? "Primary: for the teacher to lead" : "Primaria: para que la dirija el maestro"}</h1>
      <p className="lead">{en ? "Six picture units for ages 5–11. The teacher runs them on the board: tap a picture to hear the word, sing the short song, play the game. Children don't use accounts or the microphone." : "Seis unidades con dibujos para 5–11 años. La maestra las usa en la pizarra: toca un dibujo para oír la palabra, cantad la canción corta y jugad. Los niños no usan cuentas ni el micrófono."}</p>
      <div className="mk-grid">
        {PRIMARY[course].map((u) => (
          <section key={u.id} className="card primary-unit">
            <h2>
              {u.icon} {u.title}
            </h2>
            <ul className="pics" lang={course}>
              {u.words.map(([pic, w]) => (
                <li key={w}>
                  <span className="pic" aria-hidden="true">
                    {pic}
                  </span>
                  <SayLine text={w} course={course} />
                </li>
              ))}
            </ul>
            <p>
              <b>🎵 {en ? "Song" : "Canción"}</b>
            </p>
            <p lang={course} className="song">
              {u.song.map((l) => (
                <span key={l}>
                  {l}
                  <br />
                </span>
              ))}
            </p>
            <p>
              <b>🎲 {en ? "Game" : "Juego"}:</b> {u.game}
            </p>
          </section>
        ))}
      </div>
      <p className="noprint">
        <PrintNow label={en ? "Print the units" : "Imprime las unidades"} />
      </p>
      <p className="note">{en ? "Original songs written for Loop Deck, to chant to any simple tune or clap along." : "Canciones originales escritas para Loop Deck, para recitar con cualquier melodía sencilla o con palmas."}</p>
    </section>
  );
}
