import type { Metadata } from "next";
import DirectionSwitch from "@/components/DirectionSwitch";
import FoundationPath from "@/components/FoundationPath";
import Horizon from "@/components/Horizon";
import TroubleCard from "@/components/TroubleCard";
import { ES_LESSONS } from "@/content/spanish";
import { ES_SPEECH } from "@/content/spanish-conversations";
import { ES_TIPS, ES_TIP_CHAPTERS } from "@/content/spanish-tips";
import TipList from "@/components/TipList";
import { DIRECTIONS } from "@/lib/spanish";

export const metadata: Metadata = { title: "Loop Deck: Spanish", description: "Speak real Spanish out loud: audio lessons for English speakers, checked on your phone. Sounds first, then the alphabet, then the building blocks, then real conversations. Free, no account." };

/**
 * The English → Spanish track's home (Gemini, 17 Dec): the foundation as the path to the first conversation; real
 * speech as the bridge; then real-life scenes to practise any time, each saying what it trains; your trouble spots;
 * and where it all leads. English on the page, Spanish in your ears and your mouth.
 */
export default function SpanishHome() {
  const d = DIRECTIONS.en_to_es;
  const scene = (l: typeof ES_SPEECH, i?: number) => (
    <a key={l.id} href={`/spanish/${l.id}`} className="fstep">
      <span className="fnum">{i ?? "⚡"}</span>
      <span className="fbody">
        <strong>{l.title}</strong>
        <small>{l.goal}</small>
        {l.trains && <small className="fmeta">Trains: {l.trains}</small>}
        <small className="fmeta">~{l.minutes} min</small>
      </span>
    </a>
  );
  return (
    <div lang="en">
      <DirectionSwitch current="en_to_es" />
      <h1>Speak Spanish. Out loud.</h1>
      <p className="note">{d.tagline} Headphones on: you hear it in English, say it in Spanish, and your phone checks it. Spanish from Spain.</p>
      <a className="card startcard" href="/start?learn=es">
        <strong>New here? Start here →</strong>
        <small>Pick your level and what you want out of it. From zero, we go step by step: sounds first, then letters, then small building blocks.</small>
      </a>
      <TroubleCard lang="es" />
      <h2 id="foundation">The foundation: 8 steps</h2>
      <p className="note">From zero to your first conversation, one small step at a time.</p>
      <FoundationPath lang="es" />
      <h2 id="tips">Hints &amp; tips for beginners</h2>
      <p className="note">Quick hacks that unlock a lot with a little. Best once you've done step 5, Being and going.</p>
      <TipList
        ui="en"
        order={ES_TIPS.map((l) => l.id)}
        chapters={ES_TIP_CHAPTERS.map((c) => ({
          title: c.title,
          tag: c.tag,
          items: c.ids.map((id) => {
            const l = ES_TIPS.find((x) => x.id === id)!;
            return { id, n: ES_TIPS.indexOf(l) + 1, href: `/spanish/${id}`, title: l.title, summary: l.goal, minutes: l.minutes };
          }),
        }))}
      />
      <h2>The bridge: real speech</h2>
      <p className="note">Native speakers link words and talk fast. Learn to catch the key words and slow people down.</p>
      <div className="fstage">{scene(ES_SPEECH)}</div>
      <h2 id="conversations">Conversations</h2>
      <p className="note">Real-life scenes to practise any time once you have the basics. Some turns show two or three ways to answer, so you learn to steer the conversation.</p>
      <div className="fstage">{ES_LESSONS.map((l, i) => scene(l, i + 1))}</div>
      <Horizon lang="es" />
    </div>
  );
}
