/** "Practise what you heard": the lessons behind a podcast, film or song (20 Dec). Plain links, no tracking. */
import { practiceFor } from "@/content/practice-links";

export default function PracticeLinks({ id }: { id: string }) {
  const links = practiceFor(id);
  if (!links.length) return null;
  const en = id.startsWith("es_"); // the Spanish course is taught in English
  return (
    <section className="pl-box" aria-label={en ? "Practise what you heard" : "Practica lo que has oído"}>
      <h2>🎯 {en ? "Practise what you heard" : "Practica lo que has oído"}</h2>
      <div className="pl-grid">
        {links.map((l) => (
          <a key={l.href} href={l.href} className="pl-card">
            <b>{l.label}</b>
            <small>{l.why}</small>
            <span>{en ? "Practise →" : "Practicar →"}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
