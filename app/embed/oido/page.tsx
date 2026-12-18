"use client";
/**
 * The embeddable ear quiz (for blogs and newsletters, in an iframe): four fast London lines, each heard once or twice,
 * and what it means picked from three. Nothing is stored or sent. Embed with:
 *   <iframe src="https://<this site>/embed/oido" width="100%" height="420" style="border:0"></iframe>
 */
import { useEffect, useState } from "react";

const ITEMS: { line: string; options: string[]; right: number }[] = [
  { line: "Can I get a tea with milk to take away?", options: ["¿Me pones un té con leche para llevar?", "¿Me das un vaso de agua?", "¿Dónde está la salida?"], right: 0 },
  { line: "D'you wanna grab something to eat?", options: ["¿Has comido ya?", "¿Quieres pillar algo de comer?", "¿Me pasas la comida?"], right: 1 },
  { line: "Bills are extra, about eighty a month.", options: ["Las facturas son unas dieciocho al mes.", "El alquiler es de ochenta a la semana.", "Las facturas van aparte, unas ochenta al mes."], right: 2 },
  { line: "Sorry, you're breaking up. Can you say that again?", options: ["Perdona, se corta. ¿Lo repites?", "Perdona, me tengo que ir.", "Lo siento, hemos terminado."], right: 0 },
];

export default function EarQuiz() {
  const [k, setK] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  useEffect(() => {
    document.body.classList.add("embed");
    return () => document.body.classList.remove("embed");
  }, []);
  const play = () => {
    if (typeof speechSynthesis === "undefined") return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(ITEMS[k]!.line.replace(/'/g, ""));
    u.lang = "en-GB";
    u.rate = 1.1;
    const v = speechSynthesis.getVoices().find((x) => x.lang === "en-GB");
    if (v) u.voice = v;
    speechSynthesis.speak(u);
  };
  const done = k >= ITEMS.length;
  const it = ITEMS[Math.min(k, ITEMS.length - 1)]!;
  return (
    <section className="card embedquiz">
      <h3>¿Entiendes el inglés de Londres?</h3>
      {done ? (
        <>
          <p className="bigstat">
            {score}/{ITEMS.length}
          </p>
          <p>{score === ITEMS.length ? "¡Oído de londinense!" : score >= 2 ? "Vas bien. Con práctica, lo pillas todo." : "Es normal: el inglés de Londres va rápido. Se entrena."}</p>
          <a className="btn" href="/" target="_blank" rel="noreferrer">
            Entrena el oído gratis en Loop Deck →
          </a>
        </>
      ) : (
        <>
          <p className="note">
            {k + 1} de {ITEMS.length}. Escucha (con sonido) y elige qué significa.
          </p>
          <button className="btn" onClick={play}>
            ▶ Escuchar
          </button>
          <div className="choices">
            {it.options.map((o, i) => (
              <button
                key={o}
                className={`btn ghost ${picked === null ? "" : i === it.right ? "ok" : i === picked ? "bad" : ""}`}
                disabled={picked !== null}
                onClick={() => {
                  setPicked(i);
                  if (i === it.right) setScore((s) => s + 1);
                }}
              >
                {o}
              </button>
            ))}
          </div>
          {picked !== null && (
            <>
              <p className="note">Decía: «{it.line}»</p>
              <button
                className="btn"
                onClick={() => {
                  setK(k + 1);
                  setPicked(null);
                }}
              >
                Siguiente
              </button>
            </>
          )}
        </>
      )}
    </section>
  );
}
