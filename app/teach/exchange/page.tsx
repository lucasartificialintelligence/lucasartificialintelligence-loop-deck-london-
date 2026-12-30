/** Exchange-class pair scripts (30 Dec, second 30 #16): the same scene in Spanish and in English, side by side. */
import type { Metadata } from "next";
import { Exchange } from "@/components/TeacherMore";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Exchange classes · Clases de intercambio · Loop Deck" };

export default function Page() {
  return (
    <section className="mk-index">
      <h1>🤝 Exchange classes · Clases de intercambio</h1>
      <p className="lead">The same real-life scene for a class in Spain learning English and a class in the UK learning Spanish. · La misma escena para una clase en España que aprende inglés y otra en el Reino Unido que aprende español.</p>
      <Exchange />
    </section>
  );
}
