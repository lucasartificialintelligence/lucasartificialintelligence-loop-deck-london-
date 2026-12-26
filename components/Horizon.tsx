/**
 * Where this goes (Gemini, 17 Dec: a clear horizon beyond A1–A2, with honest expectations). Three stages, each with
 * a rough CEFR band: a guide to the level, never a certificate or a test result.
 */
import type { AlphaLang } from "@/lib/alphabet";

const STAGES: Record<AlphaLang, { band: string; title: string; line: string; href?: string; soon?: boolean }[]> = {
  es: [
    { band: "A1", title: "Foundation", line: "Sounds, letters and building blocks, to your first conversation.", href: "#foundation" },
    { band: "A2", title: "Everyday confidence", line: "Real scenes: the café, a flat, the way, the shop, small talk.", href: "#conversations" },
    { band: "B1+", title: "Natural conversations", line: "Longer, faster, less predictable exchanges, answered in your own words.", href: "/natural?c=es" },
  ],
  en: [
    { band: "A1", title: "La base", line: "Sonidos, letras y bloques básicos, hasta tu primera conversación.", href: "#base" },
    { band: "A2", title: "Seguridad en el día a día", line: "Módulos 1 a 4 y las escenas de Vida en Londres.", href: "/lesson/l01" },
    { band: "B1+", title: "Conversación natural", line: "Módulos 5 a 12, los laboratorios y el inglés rápido de Londres.", href: "/practice" },
  ],
};

export default function Horizon({ lang }: { lang: AlphaLang }) {
  const en = lang === "es";
  return (
    <section className="horizon" lang={en ? "en" : "es"}>
      <h2>{en ? "Where this goes" : "Hasta dónde llegas"}</h2>
      <div className="horizon-row">
        {STAGES[lang].map((s, i) => {
          const inner = (
            <>
              <span className="hband">{s.band}</span>
              <strong>{s.title}</strong>
              <small>{s.line}</small>
            </>
          );
          return s.href ? (
            <a key={i} href={s.href} className="hstage">
              {inner}
            </a>
          ) : (
            <div key={i} className={`hstage${s.soon ? " soon" : ""}`}>
              {inner}
            </div>
          );
        })}
      </div>
      <p className="note">{en ? "The levels are a rough guide, not a certificate." : "Los niveles son una guía aproximada, no un certificado."}</p>
    </section>
  );
}
