import type { Metadata } from "next";
import TryOne from "@/components/TryOne";
import CourseGoal from "@/components/CourseGoal";
import DirectionSwitch from "@/components/DirectionSwitch";
import FoundationPath from "@/components/FoundationPath";
import Horizon from "@/components/Horizon";
import TroubleCard from "@/components/TroubleCard";
import { ES_LESSONS } from "@/content/spanish";
import { ES_SPEECH } from "@/content/spanish-conversations";
import WideScene, { wideKindFor } from "@/components/WideScene";
import { ES_TIPS, ES_TIP_CHAPTERS } from "@/content/spanish-tips";
import { ES_LIFE } from "@/content/spanish-life";
import { ES_PACKS, ES_RESCUES, ES_STREET_TESTS } from "@/content/spanish-rescue-packs";
import { ES_LABS } from "@/content/spanish-labs";
import { ES_CONVOS_MORE } from "@/content/spanish-convos-more";
import LessonGrid from "@/components/LessonGrid";
import { ES_BOSSES, ES_LABS_2 } from "@/content/spanish-labs2";
import { sceneFor } from "@/content/roleplays";
import TipList from "@/components/TipList";

export const metadata: Metadata = { title: "Loop Deck: Spanish", description: "No writing. No homework. Just speak on your commute: Spanish from Spain, out loud, checked on your phone. Sounds first, then the alphabet, then the building blocks, then real conversations. Free, no account." };

/**
 * The English → Spanish track's home (Gemini, 17 Dec): the foundation as the path to the first conversation; real
 * speech as the bridge; then real-life scenes to practise any time, each saying what it trains; your trouble spots;
 * and where it all leads. English on the page, Spanish in your ears and your mouth.
 */
export default function SpanishHome() {
  // The conversations as long moving banners (18 Dec): the place across the card, then what you'll do.
  const convo = (l: typeof ES_SPEECH, i?: number) => (
    <a key={l.id} href={`/spanish/${l.id}`} className="convocard">
      <span className="convocard-art">
        <WideScene kind={i ? wideKindFor(l.title) : "bridge"} id={l.id} n={i ?? 0} />
      </span>
      <span className="convocard-body">
        <span className="convocard-num">{i ?? "⚡"}</span>
        <strong>{l.title}</strong>
        <small>{l.goal}</small>
        {l.trains && <small className="fmeta">Trains: {l.trains}</small>}
        <span className="convocard-go">
          <span>~{l.minutes} min</span>
          <b>▶ Play</b>
        </span>
      </span>
    </a>
  );
  return (
    <div lang="en">
      <DirectionSwitch current="en_to_es" />
      <section className="homehero es">
        <span className="homehero-pill">🎧 Just speak · Spanish from Spain</span>
        {/* 1 Jan: the front door sells the outcome first (owner approved). */}
        <h1>
          No writing. No homework. <span className="grad">Just speak on your commute.</span>
        </h1>
        <p>Spanish from Spain: you hear it, you say it out loud, and your phone gives you an estimate of how you did. Ten minutes a day, on the way to work.</p>
        <div className="homehero-cta">
          <a className="btn big" href="/start?learn=es">
            ▶ Start here
          </a>
          <a className="btn ghost" href="#foundation">
            See the path ↓
          </a>
        </div>
        <ul className="homehero-proof">
          <li>
            <b>🎧 Hands-free</b>
            <span>Earphones in, no need to look at the screen: on the bus, walking, cooking.</span>
          </li>
          <li>
            <b>🗣️ You say every answer</b>
            <span>Out loud, from memory. No tapping the right option to get through.</span>
          </li>
          <li>
            <b>🔁 Your mistakes come back</b>
            <span>The sentences you miss come round again until you get them right.</span>
          </li>
        </ul>
        <div className="homehero-chips">
          <span>8 steps</span>
          <span>{ES_TIPS.length} hacks</span>
          <span>Free, no account</span>
        </div>
      </section>
      <TryOne learn="es" />
      <CourseGoal course="es" compact />
      <TroubleCard lang="es" />
      <div className="sechead" id="foundation">
        <span className="sechead-icon">🗺️</span>
        <div>
          <h2>The foundation</h2>
          <p>From zero to your first conversation, in 8 steps.</p>
        </div>
      </div>
      <FoundationPath lang="es" />
      <div className="sechead" id="tips">
        <span className="sechead-icon">⚡</span>
        <div>
          <h2>Hints &amp; tips for beginners</h2>
          <p>One-minute shortcuts.<span className="swipehint"> Swipe each row.</span></p>
        </div>
      </div>
      <TipList
        ui="en"
        order={ES_TIPS.map((l) => l.id)}
        chapters={ES_TIP_CHAPTERS.map((c) => ({
          title: c.title,
          tag: c.tag,
          icon: c.icon,
          color: c.color,
          items: c.ids.map((id) => {
            const l = ES_TIPS.find((x) => x.id === id)!;
            return { id, n: ES_TIPS.indexOf(l) + 1, href: `/spanish/${id}`, title: l.title, summary: l.goal, minutes: l.minutes, scene: !!sceneFor(id) };
          }),
        }))}
      />
      {/* One door (18 Dec, the spec review): the path is the way in; every other tool waits in this drawer. */}
      <details className="extras">
        <summary>
          <strong>🧰 Extras</strong>
          <small>Scenes, your traps, commute mode, clutch phrases, 60 seconds and the dinner</small>
        </summary>
        <div className="dailypair">
          <a className="lnext" href="/leer?c=es" style={{ ["--c" as string]: "#34d399" }}>
            <span className="lnext-icon" aria-hidden="true">📖</span>
            <span className="lnext-body">
              <small>3 levels · 21 stories</small>
              <strong>Read along: read short stories out loud, the phone follows</strong>
            </span>
            <span className="lnext-go" aria-hidden="true">→</span>
          </a>
          <a className="lnext" href="/direcciones?c=es" style={{ ["--c" as string]: "#f59e0b" }}>
            <span className="lnext-icon" aria-hidden="true">🧭</span>
            <span className="lnext-body">
              <small>3 levels · a moving town map</small>
              <strong>Directions: follow them, then give them out loud</strong>
            </span>
            <span className="lnext-go" aria-hidden="true">→</span>
          </a>
          <a className="lnext" href="/hotseat?c=es" style={{ ["--c" as string]: "#ef4444" }}>
            <span className="lnext-icon" aria-hidden="true">⏱️</span>
            <span className="lnext-body">
              <small>Advanced · C1–C2</small>
              <strong>60-second hot seat: one topic, a minute without stopping</strong>
            </span>
            <span className="lnext-go" aria-hidden="true">→</span>
          </a>
          <a className="lnext" href="/escenas?c=es" style={{ ["--c" as string]: "#f472b6" }}>
            <span className="lnext-icon" aria-hidden="true">🎬</span>
            <span className="lnext-body">
              <small>A scene for every hack</small>
              <strong>Animated scenes: practise every hack by talking</strong>
            </span>
            <span className="lnext-go" aria-hidden="true">→</span>
          </a>
          <a className="lnext" href="/calentamiento?c=es" style={{ ["--c" as string]: "#fb923c" }}>
            <span className="lnext-icon" aria-hidden="true">🔥</span>
            <span className="lnext-body">
              <small>Every day · 5 min</small>
              <strong>Your traps: only the sentences you keep missing</strong>
            </span>
            <span className="lnext-go" aria-hidden="true">→</span>
          </a>
          <a className="lnext" href="/spanish/trayecto" style={{ ["--c" as string]: "#38bdf8" }}>
            <span className="lnext-icon" aria-hidden="true">🎧</span>
            <span className="lnext-body">
              <small>Hands-free · 10–30 min</small>
              <strong>Commute session: earphones in, eyes off the screen</strong>
            </span>
            <span className="lnext-go" aria-hidden="true">→</span>
          </a>
          <a className="lnext" href="/frases?c=es" style={{ ["--c" as string]: "#fbbf24" }}>
            <span className="lnext-icon" aria-hidden="true">⭐</span>
            <span className="lnext-body">
              <small>Your field guide</small>
              <strong>My clutch phrases: the ones you saved in the scenes</strong>
            </span>
            <span className="lnext-go" aria-hidden="true">→</span>
          </a>
          <a className="lnext" href="/sesenta?c=es" style={{ ["--c" as string]: "#a78bfa" }}>
            <span className="lnext-icon" aria-hidden="true">⏱️</span>
            <span className="lnext-body">
              <small>1 minute · no prep</small>
              <strong>60 seconds: quick situations, out loud</strong>
            </span>
            <span className="lnext-go" aria-hidden="true">→</span>
          </a>
          <a className="lnext rpcard" href="/roleplay/dinner-es" style={{ ["--c" as string]: "#f472b6" }}>
            <span className="lnext-icon" aria-hidden="true">🎭</span>
            <span className="lnext-body">
              <small>End of level · roleplay</small>
              <strong>Going out for dinner in Spain: order, cope, and pay</strong>
            </span>
            <span className="lnext-go" aria-hidden="true">→</span>
          </a>
        </div>
      </details>

      <h2>The bridge: real speech</h2>
      <p className="note">Native speakers link words and talk fast. Learn to catch the key words and slow people down.</p>
      <div className="convolist">{convo(ES_SPEECH)}</div>
      <h2 id="conversations">Conversations</h2>
      <p className="note">Real-life scenes to practise any time once you have the basics. Some turns show two or three ways to answer, so you learn to steer the conversation.</p>
      <div className="convolist">{ES_LESSONS.map((l, i) => convo(l, i + 1))}</div>
      <LessonGrid lessons={ES_CONVOS_MORE} icon="💬" start={53} />
      {/* 26 Dec (#27): the Spanish counterparts of the London Life packs */}
      <h2 id="life">Life in Spain</h2>
      <p className="note">Renting a flat, the health centre, a job interview and the town hall: what to say in each moment.</p>
      <div className="convolist">{ES_LIFE.map((l, i) => convo(l, i + 1))}</div>
      {/* 27 Dec (growth #9): the Spanish course catches up with the English one */}
      <h2 id="packs">Life packs</h2>
      <p className="note">Arriving, flatmates, making plans, small talk, shops, video calls and joining in a conversation you overhear.</p>
      <LessonGrid lessons={ES_PACKS} icon="🧳" />
      <h2 id="rescue">Rescue lessons</h2>
      <p className="note">For the moments that go wrong: the chemist's, a lost bag, your round at the bar, calling 112 and a cancelled train.</p>
      <LessonGrid lessons={ES_RESCUES} icon="🛟" start={8} />
      <h2 id="street-tests">Street tests</h2>
      <p className="note">Twelve moments in a row with no tips. See what sticks.</p>
      <LessonGrid lessons={ES_STREET_TESTS} icon="🏁" start={13} />
      <h2 id="labs">Labs</h2>
      <p className="note">Short, focused practice on one sound or one habit of real Spain Spanish: the r and rr, the jota, linking words, softeners, fast street speech and more.</p>
      <LessonGrid lessons={[...ES_LABS, ...ES_LABS_2]} icon="🔬" start={16} />
      <h2 id="bosses">Boss battles</h2>
      <p className="note">One sound, harder and faster. Try one when a lab feels easy.</p>
      <LessonGrid lessons={ES_BOSSES} icon="👾" start={47} />
      <Horizon lang="es" />
    </div>
  );
}
