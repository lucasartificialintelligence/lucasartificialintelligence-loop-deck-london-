import type { Metadata } from "next";
import { BOOKS } from "@/content/storybooks";

export const metadata: Metadata = { title: "Storybooks · Loop Deck" };

const T = {
  en: {
    h: "📚 Animated storybooks in Spanish",
    p: "Picture books to read with a child: in Spanish, with the English a tap away. Read together, or let the phone read aloud while the words light up. No ads, no accounts, nothing saved, no microphone.",
    read: "📖 Read",
    test: "New: the first book. Tell us what you think.",
  },
  es: {
    h: "📚 Cuentos animados en inglés",
    p: "Libros ilustrados para leer con un niño o una niña: en inglés, con el español a un toque. Leed juntos o deja que el móvil lo lea en voz alta mientras se iluminan las palabras. Sin anuncios, sin cuentas, no se guarda nada y no se usa el micrófono.",
    read: "📖 Leer",
    test: "Nuevo: el primer cuento. Cuéntanos qué te parece.",
  },
};

/** /cuentos: English course (books in English); ?c=es: Spanish course (books in Spanish). */
export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const c = (await searchParams).c === "es" ? "es" : "en";
  const t = T[c === "es" ? "en" : "es"];
  return (
    <div className="cuentos">
      <h1>{t.h}</h1>
      <p className="note">{t.p}</p>
      <p className="note">✨ {t.test}</p>
      <div className="cine-list">
        {BOOKS.map((b) => (
          <a key={b.id} className="cine-card card" href={`/cuentos/${b.id}${c === "es" ? "?c=es" : ""}`}>
            <span className="cine-poster" aria-hidden>
              🐶📖
            </span>
            <b lang={c}>{b.title[c]}</b>
            <small>{b.ages}</small>
            <span className="note">{b.blurb[c]}</span>
            <span className="btn">{t.read}</span>
          </a>
        ))}
      </div>
    </div>
  );
}
