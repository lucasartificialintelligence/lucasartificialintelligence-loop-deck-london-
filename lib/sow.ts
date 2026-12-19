/**
 * Scheme of work → Loop Deck tasks (19 Dec). A teacher pastes rows of their own plan; each row is matched to scenes by
 * topic, in both languages, with no AI and nothing sent anywhere. The teacher picks, then sets them as class work.
 */
export type SceneIndex = { hack: string; lang: "en" | "es"; title: string; goal: string; body: string };

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9ñ\s]/g, " ");
const STOP = new Set("the and for with your you are was were this that from have has had una uno unos unas los las del con por para que como mas pero sus son esta este estos estas the of to in on at a an y o el la en de un es se lo le mi tu su al unit topic tema unidad term week semana year ano lesson leccion".split(" "));
const words = (s: string) => norm(s).split(/\s+/).filter((w) => w.length > 2 && !STOP.has(w));

/** Topic families: a row mentioning one word looks for the others too (English and Spanish). */
const TOPICS: string[][] = [
  "family familia parents padres mother madre mum mama father padre dad papa brother hermano sister hermana friend friends amigo amigos amiga".split(" "),
  "school colegio instituto escuela class clase teacher profesor exam examen subjects asignaturas homework deberes study estudiar estudio".split(" "),
  "food comida eat comer restaurant restaurante menu carta drink beber bebida cafe tapas paella cook cocinar dinner cena lunch".split(" "),
  "holiday holidays vacaciones travel viajar viaje trip beach playa hotel summer verano".split(" "),
  "town ciudad pueblo city directions direcciones shop tienda market mercado street calle metro taxi bus".split(" "),
  "free time tiempo libre hobbies hobby cinema cine film pelicula music musica sport deporte football futbol party fiesta weekend".split(" "),
  "health salud doctor medico ill enfermo pharmacy farmacia tired cansado".split(" "),
  "work trabajo job jobs empleo future futuro career interview entrevista office oficina".split(" "),
  "home casa house flat piso room habitacion".split(" "),
  "technology tecnologia phone movil internet social redes".split(" "),
  "shopping compras clothes ropa buy comprar price precio euros pounds".split(" "),
  "weather tiempo rain lluvia sun sol hot calor cold frio".split(" "),
  "yesterday ayer past pasado last weekend story historia".split(" "),
  "tomorrow manana future futuro plans planes going".split(" "),
  "opinion opinion opinions think creo better mejor worse peor".split(" "),
].map((t) => t.map(norm));

export function expand(row: string): Set<string> {
  const base = new Set(words(row));
  // Plurals count too: "films" finds "film", "amigos" finds "amigo".
  for (const w of [...base]) if (w.length > 4) base.add(w.replace(/(es|s)$/, ""));
  for (const fam of TOPICS) if (fam.some((w) => base.has(w))) fam.forEach((w) => base.add(w));
  return base;
}

/** The best scenes for one row of a plan: up to `n`, each with a score; nothing below 4 (weak matches are noise). */
export function matchRow(row: string, scenes: SceneIndex[], lang: "en" | "es", n = 3): { hack: string; title: string; score: number }[] {
  const q = expand(row);
  if (!q.size) return [];
  const scored = scenes
    .filter((s) => s.lang === lang)
    .map((s) => {
      const tw = words(s.title);
      const gw = words(s.goal);
      const bw = words(s.body);
      let score = 0;
      for (const w of q) score += (tw.includes(w) ? 3 : 0) + (gw.includes(w) ? 2 : 0) + Math.min(2, bw.filter((x) => x === w).length);
      return { hack: s.hack, title: s.title, score };
    })
    .filter((x) => x.score >= 4)
    .sort((a, b) => b.score - a.score);
  return scored.slice(0, n);
}

/** Rows of a pasted plan (from Excel, Sheets or Word): each line, the first cell as the unit's name. */
export function readPlan(text: string): { unit: string; text: string }[] {
  return text
    .split(/\r?\n/)
    .map((line) => {
      const cells = line.split("\t").map((c) => c.trim()).filter(Boolean);
      return { unit: (cells[0] ?? "").slice(0, 60), text: cells.join(" ") };
    })
    .filter((r) => r.text.length >= 3)
    .slice(0, 40);
}
