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
      <p className="note">More lessons are on the way. Your scores stay on this phone.</p>
    </div>
  );
}
