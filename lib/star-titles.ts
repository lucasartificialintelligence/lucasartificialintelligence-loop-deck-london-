/** Names, links and "do it again" actions for the stars library (only loaded on the stars page: it pulls in content). */
import { ALL_LESSONS } from "./lessons-list";
import { esLesson } from "@/content/spanish";
import { episode } from "./podcasts";
import { film } from "@/content/films";
import { lesson as classLesson } from "@/content/classroom";
import { song } from "@/content/karaoke";
import type { Star } from "./stars";

const nice = (path: string) => {
  const p = path.split("?")[0]!.replace(/^\/+/, "").replace(/[-_/]+/g, " ").trim();
  return p ? p[0]!.toUpperCase() + p.slice(1) : path;
};
/** When a title can't be found (an item since renamed or removed), a plain name rather than a code. */
const GENERIC: Record<Star["kind"], { en: string; es: string }> = {
  lesson: { en: "A lesson", es: "Una lección" },
  podcast: { en: "A podcast episode", es: "Un episodio de pódcast" },
  film: { en: "A short film", es: "Un corto" },
  class: { en: "A classroom lesson", es: "Una clase" },
  song: { en: "A karaoke song", es: "Una canción" },
  lab: { en: "A practice lab", es: "Un laboratorio" },
  route: { en: "Directions", es: "Directions" },
};
const ACTION: Record<Star["kind"], { en: string; es: string }> = {
  lesson: { en: "🔁 Again", es: "🔁 Repetir" },
  podcast: { en: "▶ Replay", es: "▶ Volver a oír" },
  film: { en: "▶ Watch again", es: "▶ Volver a ver" },
  class: { en: "✅ Quick check", es: "✅ Comprobación" },
  song: { en: "🎤 Sing again", es: "🎤 Cantar otra vez" },
  lab: { en: "🔁 Again", es: "🔁 Repetir" },
  route: { en: "🧭 Drive again", es: "🧭 Conducir otra vez" },
};

export function starInfo(s: Star): { title: string; href: string; action: string } {
  const ui = s.c === "es" ? "en" : "es";
  const es = s.c === "es";
  const action = ACTION[s.kind][ui];
  const named = (t: string | undefined | null, href: string) => ({ title: t || GENERIC[s.kind][ui], href, action });
  switch (s.kind) {
    case "lesson": {
      const e = esLesson(s.id);
      if (e) return named(e.title, `/spanish/${s.id}`);
      const l = ALL_LESSONS.find((x) => x.id === s.id);
      return named(l ? (es ? l.title : (l.titleEs ?? l.title)) : null, `/lesson/${s.id}`);
    }
    case "podcast":
      return named(episode(s.id)?.title, `/podcasts/${s.id}`);
    case "film":
      return named(film(s.id)?.title, `/cine/${s.id}`);
    case "class":
      return named(classLesson(s.id)?.title, `/classroom/${s.id}?check=1`);
    case "song":
      return named(song(s.id)?.title, `/karaoke/${s.id}`);
    case "lab":
      return named(nice(s.id), s.id);
    case "route":
      return named(es ? `${s.id} routes driven` : `${s.id} rutas hechas`, es ? "/direcciones?c=es" : "/direcciones");
  }
}
