/**
 * A compact grid of lesson cards (27 Dec): for the Spanish course's packs, rescues, tests, labs and boss battles, so
 * fifty lessons don't become fifty identical full-width rows. Each card has its own cover (lib/cover-look.ts), picked
 * from its title and goal, so no two neighbours look alike.
 */
import SceneCover from "@/components/SceneCover";
import type { EsLesson } from "@/lib/spanish";
import "@/styles/feat-gift.css";

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export default function LessonGrid({ lessons, icon, start = 1 }: { lessons: EsLesson[]; icon: string; start?: number }) {
  return (
    <div className="lgrid">
      {lessons.map((l, i) => (
        <a key={l.id} href={`/spanish/${l.id}`} className="lgrid-card">
          <SceneCover n={start + i} icon={icon} id={`lg${l.id}`} title={`${l.title} ${l.goal}`} />
          <span className="lgrid-body">
            <strong>{cap(l.title.replace(/^(Lab|Boss battle|Pack|Rescue): /, ""))}</strong>
            <small>{l.goal}</small>
            <span className="lgrid-meta">
              <span>~{l.minutes} min</span>
              <b>▶ Play</b>
            </span>
          </span>
        </a>
      ))}
    </div>
  );
}
