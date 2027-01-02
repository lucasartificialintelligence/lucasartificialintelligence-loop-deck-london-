/** A newcomer's first week (2 Jan 2027, the eleventh set). */
import type { Metadata } from "next";
import { FirstWeek } from "@/components/Eleventh";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "A newcomer's first week · Loop Deck" };

export default function Page() {
  return (
    <section className="mk" lang="es">
      <h1>Tu primera semana en un colegio inglés</h1>
      <p className="lead">Un objetivo por día, con las frases para conseguirlo, y una tarjeta para tu compañero.</p>
      <FirstWeek />
    </section>
  );
}
