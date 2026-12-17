import type { Metadata } from "next";
import DirectionSwitch from "@/components/DirectionSwitch";
import { ES_LESSONS } from "@/content/spanish";
import { DIRECTIONS } from "@/lib/spanish";

export const metadata: Metadata = { title: "Loop Deck: Conversational Spanish", description: "Speak real Spanish out loud: audio lessons for English speakers, checked on your phone. Free, no account." };

/** The English → Spanish track's home: English on the page, Spanish in your ears and your mouth. */
export default function SpanishHome() {
  const d = DIRECTIONS.en_to_es;
  return (
    <div lang="en">
      <DirectionSwitch current="en_to_es" />
      <h1>Speak Spanish. Out loud.</h1>
      <p className="note">{d.tagline} Headphones on: you hear it in English, say it in Spanish, and your phone checks it. Spanish from Spain.</p>
      <a className="card startcard" href="/start?learn=es">
        <strong>New here? Start here →</strong>
        <small>Pick your level and what you want out of it. From zero, we go slowly: the alphabet first, one letter at a time.</small>
      </a>
      <ul className="links">
        <li>
          <a href="/alphabet/es">
            <strong>0. The Spanish alphabet</strong>
            <small>Five short sessions · vowels first, then every letter, slowly</small>
          </a>
        </li>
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
      <p className="note">More lessons are on the way. Your scores stay on this phone.</p>
    </div>
  );
}
