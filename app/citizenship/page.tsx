import type { Metadata } from "next";
import CivicsQuiz from "@/components/CivicsQuiz";
import ExamTalk from "@/components/ExamTalk";
import CitizenTabs from "@/components/CitizenTabs";
import { FACTS } from "@/content/citizenship";

export const metadata: Metadata = { title: "Living there for good · Loop Deck" };

const T = {
  es: { h: "🇬🇧 Vivir en el Reino Unido para siempre", intro: "Práctica para las pruebas de la residencia permanente y la ciudadanía británica: el test «Life in the UK» y el inglés B1 para hablar y escuchar. Gratis y sin cuenta. Tus respuestas se quedan en este móvil, y Loop Deck no guarda grabaciones de tu voz.", facts: "Cómo son las pruebas", checked: "Comprobado en las páginas oficiales el", civics: "🏛️ Test «Life in the UK»", talk: "🗣️ Inglés B1: hablar y escuchar", honest: "Loop Deck no tiene relación con el Home Office. Esto es práctica, no asesoramiento legal: antes de reservar, comprueba en GOV.UK qué pruebas te tocan, las fechas y los precios." },
  en: { h: "🇪🇸 Living in Spain for good", intro: "Practice for Spanish nationality by residence: the CCSE test on Spain's constitution and society, and Spanish speaking at A2 (DELE A2 style). Free, no account. Your answers stay on this phone, and Loop Deck keeps no recordings of your voice.", facts: "What the tests are like", checked: "Checked on the official pages on", civics: "🏛️ The CCSE test", talk: "🗣️ Spanish A2: speaking", honest: "Loop Deck isn't connected to the Instituto Cervantes or the Spanish government. This is practice, not legal advice: before you book, check with the Instituto Cervantes which tests you need, the dates and the fees." },
};

/** /citizenship: English course (UK: Life in the UK + B1). ?c=es: Spanish course (Spain: CCSE + DELE A2 style). */
export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const c = (await searchParams).c === "es" ? "es" : "en";
  const ui = c === "en" ? "es" : "en";
  const t = T[ui];
  return (
    <div className="citizen" lang={ui}>
      <h1>{t.h}</h1>
      <p className="note">{t.intro}</p>
      <section className="card civ-facts">
        <h2>{t.facts}</h2>
        <div className="civ-fact-grid">
          {FACTS[c].map((f) => (
            <div key={f.name}>
              <h3>{f.name}</h3>
              <ul>
                {f.lines.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
              <p className="note">
                {t.checked} {f.checked}:{" "}
                {f.sources.map((s, i) => (
                  <span key={s.href}>
                    {i > 0 && " · "}
                    <a href={s.href} target="_blank" rel="noopener noreferrer">
                      {s.label}
                    </a>
                  </span>
                ))}
              </p>
            </div>
          ))}
        </div>
      </section>
      <p className="note">
        <a href={c === "es" ? "/revision?c=es&kind=citizenship" : "/revision?kind=citizenship"}>{ui === "es" ? "📅 Haz un plan de repaso hasta tu examen" : "📅 Make a revision timetable up to your test"}</a>
      </p>
      <CitizenTabs labels={[t.civics, t.talk]} test={<CivicsQuiz c={c} />} talk={<ExamTalk c={c} />} />
      <p className="note">{t.honest}</p>
    </div>
  );
}
