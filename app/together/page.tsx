/** Learning together at home (30 Dec, second 30 #11): ideas for a grandparent and a child, or any two generations. */
import type { Metadata } from "next";
import { TOGETHER } from "@/content/more-2";
import { SayLine } from "@/components/More2";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Learning together · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk-index">
      <h1>👵🧒 {en ? "Learning together" : "Aprender juntos"}</h1>
      <p className="lead">{en ? "Six ways for two generations to practise at home: a grandparent and a grandchild, a parent and a child. The adult sets it up; no accounts for children." : "Seis formas de practicar en casa entre dos generaciones: abuelos y nietos, padres e hijos. El adulto lo prepara; no hay cuentas para niños."}</p>
      <div className="mk-grid">
        {TOGETHER[course].map((t) => (
          <section key={t.title} className="card">
            <h2>
              {t.icon} {t.title}
            </h2>
            <p>{t.how}</p>
            <ul lang={course}>
              {t.say.map((s) => (
                <li key={s}>
                  <SayLine text={s} course={course} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <p className="note">{en ? "Pieces to print for the table: the question cube and the bingo cards in Cut and make." : "Para imprimir y jugar en la mesa: el cubo de preguntas y los bingos de Recorta y monta."}</p>
    </section>
  );
}
