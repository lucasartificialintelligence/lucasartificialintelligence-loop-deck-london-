"use client";
/**
 * Today (26 Dec, #29): one page, a 15-minute plan. Your next path step, your review, one thing to listen to and one to
 * say, picked from what you've done on this phone. Nothing is sent anywhere.
 */
import { useEffect, useState } from "react";
import { GOAL_STEPS, GOALS, PROFILE_KEY, pathFor, type Profile } from "@/lib/profile";
import { doneSteps } from "@/lib/where";
import { dueCards } from "@/lib/review";
import { FILMS } from "@/content/films";
import { talksFor } from "@/content/natural";
import { readLabs, labKey } from "@/lib/lab-progress";
import { lastPlace } from "@/lib/resume";

type Card = { icon: string; mins: number; kind: string; title: string; href: string; why: string };
const T = {
  en: { title: "Today", lead: "About fifteen minutes. Do them in order, or pick one.", path: "Next on your path", review: "Your review", listen: "Listen", say: "Say it", nopath: "Choose your path first: it takes a minute.", reviewN: (n: number) => `${n} line${n === 1 ? "" : "s"} waiting`, reviewNone: "Nothing waiting — a quick weekly check instead.", total: (m: number) => `≈ ${m} minutes`, why: { film: "A film you haven't watched yet.", talk: "A conversation to answer in your own words.", path: "The next step for your level and goal." } },
  es: { title: "Hoy", lead: "Unos quince minutos. Hazlo en orden, o elige uno.", path: "Lo siguiente en tu camino", review: "Tu repaso", listen: "Escucha", say: "Habla", nopath: "Primero elige tu camino: es un minuto.", reviewN: (n: number) => `${n} frase${n === 1 ? "" : "s"} esperando`, reviewNone: "No hay nada pendiente: mejor un repaso semanal rápido.", total: (m: number) => `≈ ${m} minutos`, why: { film: "Un corto que aún no has visto.", talk: "Una conversación para contestar con tus palabras.", path: "El siguiente paso para tu nivel y tu meta." } },
};

export default function TodayPlan({ course }: { course: "en" | "es" }) {
  const ui = course === "es" ? "en" : "es";
  const t = T[ui];
  const q = course === "es" ? "?c=es" : "";
  const [cards, setCards] = useState<Card[] | null>(null);
  // 27 Dec (review #38): on a train or in public, no microphone tasks. Remembered on this phone.
  const [quiet, setQuiet] = useState(false);
  useEffect(() => {
    try {
      setQuiet(localStorage.getItem("loopdeck.today.quiet") === "1");
    } catch {
      /* none */
    }
  }, []);
  const toggleQuiet = () => {
    setQuiet((v) => {
      try {
        localStorage.setItem("loopdeck.today.quiet", v ? "0" : "1");
      } catch {
        /* none */
      }
      return !v;
    });
  };
  useEffect(() => {
    const out: Card[] = [];
    let level = "beginner";
    // 26 Dec (#32): what you were in the middle of comes first.
    const lp = lastPlace(course);
    if (lp) out.push({ icon: "↪️", mins: 3, kind: ui === "en" ? "Carry on" : "Sigue", title: lp.phrase ? `${lp.label} · «${lp.phrase}»` : lp.label, href: lp.path, why: ui === "en" ? "You stopped part-way through: back to that exact phrase." : "Lo dejaste a medias: vuelves a esa misma frase." });
    try {
      const p = JSON.parse(localStorage.getItem(PROFILE_KEY) || "null") as Profile | null;
      if (p && p.learn === course) {
        level = p.level;
        const steps = pathFor(p);
        const done = doneSteps(steps.map((s) => s.href));
        const next = steps.find((s) => !done.has(s.href)) ?? steps[0];
        if (next) out.push({ icon: "🧗", mins: 5, kind: t.path, title: next.title, href: next.href, why: t.why.path });
        // 1 Jan 2027 (review: "goal actually changes the path"): the next step for your goal, every day, not only at the end of the path.
        const gsteps = GOAL_STEPS[course][p.goal] ?? [];
        const gdone = doneSteps(gsteps.map((s) => s.href));
        const g = gsteps.find((s) => !gdone.has(s.href)) ?? gsteps[0];
        if (g && g.href !== next?.href) out.push({ icon: "🎯", mins: 4, kind: ui === "en" ? `For your goal: ${GOALS[p.goal].en}` : `Para tu meta: ${GOALS[p.goal].es}`, title: g.title, href: g.href, why: g.note ?? "" });
      } else out.push({ icon: "🧗", mins: 2, kind: t.path, title: t.nopath, href: `/placement${q}`, why: ui === "en" ? "Finds where you start." : "Para saber por dónde empiezas." });
    } catch {
      out.push({ icon: "🧗", mins: 2, kind: t.path, title: t.nopath, href: `/placement${q}`, why: ui === "en" ? "Finds where you start." : "Para saber por dónde empiezas." });
    }
    const due = dueCards(course).length;
    out.push({ icon: "🔁", mins: 3, kind: t.review, title: due ? t.reviewN(due) : t.reviewNone, href: due ? `/review${q}` : `/weekly${q}`, why: due ? (ui === "en" ? "Due to come back today." : "Toca repasarlas hoy.") : ui === "en" ? "Keeps it fresh." : "Para que no se olvide." });
    let films: Record<string, { watched?: string }> = {};
    try {
      films = JSON.parse(localStorage.getItem("loopdeck.films") || "{}");
    } catch {
      /* none */
    }
    const pool = FILMS.filter((f) => f.lang === course && (level === "beginner" ? f.level.startsWith("A") : !f.level.startsWith("A1")));
    const film = pool.find((f) => !films[f.id]?.watched) ?? pool[new Date().getDate() % pool.length]!;
    out.push({ icon: "🎞️", mins: 4, kind: t.listen, title: film.title, href: `/cine/${film.id}${q}`, why: t.why.film });
    const labs = readLabs();
    const talks = talksFor(course);
    const talk = talks.find((c) => !labs[labKey(`/natural${q}`)]) ?? talks[new Date().getDate() % talks.length]!;
    if (quiet) {
      out.push({ icon: "🎧", mins: 3, kind: t.listen, title: ui === "en" ? "Listening room: three lines, fill the gaps" : "Sala de escucha: tres frases, rellena los huecos", href: `/listen${q}`, why: ui === "en" ? "No mic needed." : "Sin micrófono." });
      setCards(out);
      return;
    }
    out.push({ icon: "💬", mins: 3, kind: t.say, title: level === "beginner" ? (ui === "en" ? "Say one of your own: the Classroom" : "Di una tuya: la clase") : talk.title, href: level === "beginner" ? `/classroom${q}` : `/natural${q}`, why: level === "beginner" ? "" : t.why.talk });
    setCards(out);
  }, [course, q, t, ui, quiet]);
  if (!cards) return null;
  return (
    <section className="today">
      <h1>☀️ {t.title}</h1>
      <p>
        {t.lead} <b>{t.total(cards.reduce((a, c) => a + c.mins, 0))}</b>
      </p>
      <p>
        <label className="today-quiet">
          <input type="checkbox" checked={quiet} onChange={toggleQuiet} /> {ui === "en" ? "🚆 No microphone (on a train, or in public)" : "🚆 Sin micrófono (en el tren o en público)"}
        </label>
      </p>
      <p className="row" aria-label={ui === "en" ? "Short, hands-free sessions" : "Sesiones cortas, manos libres"}>
        <span className="small">{ui === "en" ? "Only got a moment? Hands-free:" : "¿Solo tienes un momento? Manos libres:"}</span>
        {[2, 3, 5].map((m) => (
          <a key={m} className="rp-chip small" href={course === "es" ? `/spanish/trayecto?min=${m}` : `/playlist?min=${m}`}>
            {m} min
          </a>
        ))}
      </p>
      <ol className="today-list">
        {cards.map((c, k) => (
          <li key={k}>
            <a href={c.href} className="today-card">
              <span className="hub-pic" aria-hidden>
                {c.icon}
              </span>
              <span>
                <small>
                  {k + 1}. {c.kind} · {c.mins} min
                </small>
                <b>{c.title}</b>
                {c.why && <small className="muted">{c.why}</small>}
              </span>
            </a>
          </li>
        ))}
      </ol>
    </section>
  );
}
