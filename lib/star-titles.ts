/** Names and links for the stars in the achievements library (only loaded on the stars page: it pulls in content). */
import { ALL_LESSONS } from "./lessons-list";
import { ES_LESSONS } from "@/content/spanish";
import { episode } from "./podcasts";
import { film } from "@/content/films";
import { lesson as classLesson } from "@/content/classroom";
import { song } from "@/content/karaoke";
import type { Star } from "./stars";

const nice = (path: string) => {
  const p = path.split("?")[0]!.replace(/^\/+/, "").replace(/[-_/]+/g, " ").trim();
  return p ? p[0]!.toUpperCase() + p.slice(1) : path;
};

export function starInfo(s: Star): { title: string; href: string } {
  const es = s.c === "es";
  switch (s.kind) {
    case "lesson": {
      const e = ES_LESSONS.find((x) => x.id === s.id);
      if (e) return { title: e.title, href: `/spanish/${s.id}` };
      const l = ALL_LESSONS.find((x) => x.id === s.id);
      return { title: l ? (es ? l.title : (l.titleEs ?? l.title)) : s.id, href: `/lesson/${s.id}` };
    }
    case "podcast":
      return { title: episode(s.id)?.title ?? s.id, href: `/podcasts/${s.id}` };
    case "film":
      return { title: film(s.id)?.title ?? s.id, href: `/cine/${s.id}` };
    case "class":
      return { title: classLesson(s.id)?.title ?? s.id, href: `/classroom/${s.id}` };
    case "song":
      return { title: song(s.id)?.title ?? s.id, href: `/karaoke/${s.id}` };
    case "lab":
      return { title: nice(s.id), href: s.id };
    case "route":
      return { title: es ? `${s.id} routes driven` : `${s.id} rutas hechas`, href: es ? "/direcciones?c=es" : "/direcciones" };
  }
}
