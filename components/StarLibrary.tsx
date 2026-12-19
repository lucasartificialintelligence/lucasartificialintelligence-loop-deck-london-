"use client";
/**
 * The star map and the achievements library (19 Dec). A star for each thing finished, ten to a row, a reward at the end
 * of every row; below, the shelf of rewards and everything you've done, newest first, each one a link to do it again.
 * Counted from what's already on this phone; nothing sent, no names, and a star is never taken away.
 */
import { useEffect, useState } from "react";
import { PER_MAP, PER_REWARD, SEEN_KEY, myStars, rewardAt, type Course, type Kind, type Star } from "@/lib/stars";
import { starInfo } from "@/lib/star-titles";

const T = {
  en: {
    title: "⭐ My stars",
    map: "My Big Star Map",
    how: "You earn a star for each thing you finish: a lesson, a podcast, a film, a class, a song, a lab, three Directions routes.",
    keep: "Missing a day never takes a star away. They're yours to keep.",
    rewardAt: (n: number) => `Reward at ${n} stars`,
    total: (n: number) => (n === 1 ? "1 star so far" : `${n} stars so far`),
    next: (left: number, name: string) => `${left} more for your next reward: ${name}`,
    shelf: "🏆 My rewards",
    none: "Your first reward comes at 10 stars.",
    library: "📚 Everything I've done",
    empty: "No stars yet: your first one is a single lesson away.",
    start: "Start a lesson →",
    print: "🖨️ Print my star map",
    mapN: (n: number) => `Map ${n}`,
    again: "Do it again",
    kinds: { lesson: "Lessons", podcast: "Podcasts", film: "Short films", class: "Classroom", song: "Karaoke songs", lab: "Labs and practice", route: "Directions" } as Record<Kind, string>,
    earlier: "earlier",
    note: "Your stars are counted on this phone from what you've finished. Nothing is sent anywhere.",
  },
  es: {
    title: "⭐ Mis estrellas",
    map: "Mi gran mapa de estrellas",
    how: "Ganas una estrella por cada cosa que terminas: una lección, un pódcast, un corto, una clase, una canción, un laboratorio, tres rutas de Directions.",
    keep: "Saltarte un día nunca te quita una estrella. Son tuyas para siempre.",
    rewardAt: (n: number) => `Premio a las ${n} estrellas`,
    total: (n: number) => (n === 1 ? "1 estrella por ahora" : `${n} estrellas por ahora`),
    next: (left: number, name: string) => `Te faltan ${left} para el próximo premio: ${name}`,
    shelf: "🏆 Mis premios",
    none: "Tu primer premio llega a las 10 estrellas.",
    library: "📚 Todo lo que he hecho",
    empty: "Aún no tienes estrellas: la primera está a una lección.",
    start: "Empieza una lección →",
    print: "🖨️ Imprimir mi mapa",
    mapN: (n: number) => `Mapa ${n}`,
    again: "Repetir",
    kinds: { lesson: "Lecciones", podcast: "Pódcasts", film: "Cortos", class: "Clase", song: "Canciones de karaoke", lab: "Laboratorios y práctica", route: "Directions" } as Record<Kind, string>,
    earlier: "antes",
    note: "Tus estrellas se cuentan en este móvil a partir de lo que has terminado. No se envía nada.",
  },
};
const KIND_ICON: Record<Kind, string> = { lesson: "🎧", podcast: "🎙️", film: "🎬", class: "🧑‍🏫", song: "🎤", lab: "🧪", route: "🧭" };
const ORDER: Kind[] = ["lesson", "class", "podcast", "film", "song", "lab", "route"];

function StarShape({ n, on, big, fresh }: { n: number; on: boolean; big: boolean; fresh: boolean }) {
  return (
    <span className={`sm-star ${on ? "on" : ""} ${big ? "sm-ten" : ""} ${fresh ? "fresh" : ""}`} aria-label={`${n}${on ? " ⭐" : ""}`}>
      <svg viewBox="-50 -50 100 100" aria-hidden>
        <path d="M0 -42 L12 -14 L42 -13 L18 6 L26 36 L0 19 L-26 36 L-18 6 L-42 -13 L-12 -14 Z" strokeWidth="4" strokeLinejoin="round" />
      </svg>
      <b>{n}</b>
    </span>
  );
}

export default function StarLibrary({ course }: { course: Course }) {
  const ui = course === "es" ? "en" : "es";
  const t = T[ui];
  const [stars, setStars] = useState<Star[] | null>(null);
  const [fresh, setFresh] = useState(0);
  const [page, setPage] = useState(0);

  useEffect(() => {
    const mine = myStars().filter((s) => s.c === course);
    setStars(mine);
    setPage(Math.max(0, Math.floor(Math.max(0, mine.length - 1) / PER_MAP)));
    try {
      const seen = JSON.parse(localStorage.getItem(SEEN_KEY) ?? "{}") as Record<string, number>;
      setFresh(Math.max(0, mine.length - (seen[course] ?? 0)));
      localStorage.setItem(SEEN_KEY, JSON.stringify({ ...seen, [course]: mine.length }));
    } catch {
      /* private mode */
    }
  }, [course]);

  if (!stars) return <h1>{t.title}</h1>;
  const n = stars.length;
  const nextAt = (Math.floor(n / PER_REWARD) + 1) * PER_REWARD;
  const maps = Math.max(1, Math.ceil((n + 1) / PER_MAP));
  const base = page * PER_MAP;
  const rewards = Array.from({ length: Math.floor(n / PER_REWARD) }, (_, k) => {
    const at = (k + 1) * PER_REWARD;
    return { r: rewardAt(at), when: stars[at - 1]!.at };
  });
  const byKind = ORDER.map((k) => ({ k, list: stars.filter((s) => s.kind === k).reverse() })).filter((g) => g.list.length);
  const date = (at: string) => (at ? new Date(at).toLocaleDateString(ui === "es" ? "es-ES" : "en-GB", { day: "numeric", month: "short" }) : t.earlier);

  return (
    <>
      <div className="stars-head no-print">
        <h1>{t.title}</h1>
        <p className="stars-total">
          <b>{t.total(n)}</b>
          <span>{t.next(nextAt - n, `${rewardAt(nextAt).icon} ${rewardAt(nextAt)[ui]}`)}</span>
        </p>
      </div>

      <section className="sm-map" aria-label={t.map}>
        <div className="sm-banner">
          <span aria-hidden>⭐</span>
          <h2>{t.map}</h2>
          <span aria-hidden>⭐</span>
        </div>
        <p className="sm-how">{t.how}</p>
        <p className="sm-keep">{t.keep}</p>
        {maps > 1 && (
          <div className="sm-pages no-print">
            {Array.from({ length: maps }, (_, k) => (
              <button key={k} className={`btn ghost ${k === page ? "on" : ""}`} onClick={() => setPage(k)}>
                {t.mapN(k + 1)}
              </button>
            ))}
          </div>
        )}
        {Array.from({ length: PER_MAP / PER_REWARD }, (_, row) => {
          const end = base + (row + 1) * PER_REWARD;
          const r = rewardAt(end);
          const got = n >= end;
          return (
            <div key={row} className={`sm-row ${got ? "got" : ""}`}>
              <h3>
                {t.rewardAt(end)}: <span>{r.icon} {r[ui]}</span> {got && "✓"}
              </h3>
              <div className="sm-stars">
                {Array.from({ length: PER_REWARD }, (_, k) => {
                  const num = base + row * PER_REWARD + k + 1;
                  return <StarShape key={num} n={num} on={num <= n} big={k === PER_REWARD - 1} fresh={num <= n && num > n - fresh} />;
                })}
              </div>
            </div>
          );
        })}
        <p className="sm-foot">{t.keep}</p>
      </section>
      <p className="no-print">
        <button className="btn ghost" onClick={() => window.print()}>
          {t.print}
        </button>
      </p>

      <section className="stars-shelf no-print">
        <h2>{t.shelf}</h2>
        {rewards.length ? (
          <div className="shelf-row">
            {rewards.map(({ r, when }) => (
              <div key={r.at} className="trophy">
                <span className="trophy-icon">{r.icon}</span>
                <b>{r[ui]}</b>
                <small>
                  {r.at} ⭐ · {date(when)}
                </small>
              </div>
            ))}
          </div>
        ) : (
          <p className="note">{t.none}</p>
        )}
      </section>

      <section className="stars-lib no-print">
        <h2>{t.library}</h2>
        {!n && (
          <p>
            {t.empty} <a href={course === "es" ? "/spanish" : "/start"}>{t.start}</a>
          </p>
        )}
        <div className="lib-grid">
          {byKind.map(({ k, list }) => (
            <div key={k} className="lib-group">
              <h3>
                {KIND_ICON[k]} {t.kinds[k]} <span className="lib-n">{list.length}</span>
              </h3>
              <ul>
                {list.map((s) => {
                  const info = starInfo(s);
                  return (
                    <li key={s.key}>
                      <a href={info.href}>⭐ {info.title}</a>
                      <small>{date(s.at)}</small>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
        <p className="note">{t.note}</p>
      </section>
    </>
  );
}
