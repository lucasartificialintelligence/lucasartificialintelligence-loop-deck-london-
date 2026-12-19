import type { Metadata } from "next";
import PrintButton from "@/components/PrintButton";
import { sheetFor, taskOf } from "@/lib/pair-sheet";
import type { Card } from "@/content/border";

export const metadata: Metadata = { title: "Pair sheet · Loop Deck", robots: { index: false } };

const T = {
  en: { print: "🖨️ Print, or save as PDF", h: "Pair sheet", pupil: "Pupil A: your card", partner: "Pupil B: the other person's script", situation: "The situation", steps: "Your partner starts. At each step:", say: "Say", listen: "One possible answer:", bye: "To finish:", fold: "Fold down the middle: A sees only the left, B only the right. Then swap.", card: "Your travel card", none: "This scene wasn't found. Open the pair sheet from class work or passport control.", honest: "Practice material from Loop Deck. Nothing about your pupils is on this sheet." },
  es: { print: "🖨️ Imprimir o guardar en PDF", h: "Hoja para parejas", pupil: "Alumno A: tu tarjeta", partner: "Alumno B: el guion de la otra persona", situation: "La situación", steps: "Empieza tu pareja. En cada paso:", say: "Di", listen: "Una respuesta posible:", bye: "Para terminar:", fold: "Dobla por la mitad: A solo ve la izquierda y B solo la derecha. Luego cambiad.", card: "Tu tarjeta de viaje", none: "No se ha encontrado la escena. Abre la hoja desde la tarea de clase o el control de pasaportes.", honest: "Material de práctica de Loop Deck. En esta hoja no hay nada sobre tus alumnos." },
};
const LABELS: Record<"en" | "es", Record<keyof Card, string>> = {
  es: { purpose: "Motivo", nights: "Estancia", stay: "Alojamiento", back: "Regreso", bag: "Equipaje" },
  en: { purpose: "Purpose", nights: "Length of stay", stay: "Staying at", back: "Return", bag: "In your bag" },
};

/** /tutor/sheet?s=<scene hack or play id>: one A4 page, pupil's card left, partner's script right. */
export default async function Page({ searchParams }: { searchParams: Promise<{ s?: string }> }) {
  const sheet = sheetFor((await searchParams).s ?? "");
  if (!sheet) return <p className="card">{T.en.none} · {T.es.none}</p>;
  const { play, card, city } = sheet;
  const ui = play.lang === "en" ? "es" : "en";
  const t = T[ui];
  return (
    <div className="pair-sheet" lang={ui}>
      <p className="noprint row">
        <PrintButton label={t.print} /> <span className="note">{t.fold}</span>
      </p>
      <h1>
        {play.icon} {city ?? play.title.replace(/^(In scene|En escena): /, "")}
      </h1>
      <div className="ps-cols">
        <section className="ps-col">
          <h2>{t.pupil}</h2>
          <p>
            <b>{t.situation}:</b> {play.where}. {play.goal}
          </p>
          {card && (
            <div className="ps-card" lang={play.lang}>
              <b>🎫 {t.card}</b>
              {(Object.keys(LABELS[play.lang]) as (keyof Card)[]).map((k) => (
                <p key={k}>
                  <small>{LABELS[play.lang][k]}</small> {card[k]}
                </p>
              ))}
            </div>
          )}
          <p>{t.steps}</p>
          <ol>
            {play.turns.map((tu, i) => (
              <li key={i}>{taskOf(tu.whisper)}</li>
            ))}
          </ol>
        </section>
        <section className="ps-col">
          <h2>{t.partner}</h2>
          <ol>
            {play.turns.map((tu, i) => (
              <li key={i}>
                <span lang={play.lang}>
                  <b>{tu.say}</b>
                </span>
                <br />
                <small>
                  {t.listen} <i lang={play.lang}>{tu.answers[0]}</i>
                </small>
              </li>
            ))}
          </ol>
          <p>
            {t.bye} <b lang={play.lang}>{play.bye}</b>
          </p>
        </section>
      </div>
      <p className="note">{t.honest}</p>
    </div>
  );
}
