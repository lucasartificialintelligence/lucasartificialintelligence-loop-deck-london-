import type { Metadata } from "next";
import DirectionSwitch from "@/components/DirectionSwitch";
import { ES_LESSONS } from "@/content/spanish";
import { FOUNDATION_STEPS } from "@/content/spanish-foundation";
import { DIRECTIONS } from "@/lib/spanish";

export const metadata: Metadata = { title: "Loop Deck: Spanish", description: "Speak real Spanish out loud: audio lessons for English speakers, checked on your phone. Sounds first, then the alphabet, then the building blocks, then conversation. Free, no account." };

/**
 * The English → Spanish track's home: the eight-step foundation first (sounds, alphabet, building blocks, then the first
 * conversation), and the conversations after it. English on the page, Spanish in your ears and your mouth.
 */
export default function SpanishHome() {
  const d = DIRECTIONS.en_to_es;
  return (
    <div lang="en">
      <DirectionSwitch current="en_to_es" />
      <h1>Speak Spanish. Out loud.</h1>
      <p className="note">{d.tagline} Headphones on: you hear it in English, say it in Spanish, and your phone checks it. Spanish from Spain.</p>
      <a className="card startcard" href="/start?learn=es">
        <strong>New here? Start here →</strong>
        <small>Pick your level and what you want out of it. From zero, we go step by step: sounds first, then letters, then small building blocks.</small>
      </a>
      <h2>The foundation: 8 steps</h2>
      <p className="note">From zero to your first conversation, one small step at a time.</p>
      <ol className="links">
        {FOUNDATION_STEPS.map((s) => (
          <li key={s.n}>
            <a href={s.href}>
              <strong>
                {s.n}. {s.title}
              </strong>
              <small>{s.note}</small>
            </a>
          </li>
        ))}
      </ol>
      <h2>Conversations</h2>
      <ul className="links">
        {ES_LESSONS.map((l) => (
          <li key={l.id}>
            <a href={`/spanish/${l.id}`}>
              <strong>
                {l.module}. {l.title}
              </strong>
              <small>
                {l.minutes} min · {l.goal}
              </small>
            </a>
          </li>
        ))}
      </ul>
      <p className="note">More conversations are on the way. Your scores stay on this phone.</p>
    </div>
  );
}
