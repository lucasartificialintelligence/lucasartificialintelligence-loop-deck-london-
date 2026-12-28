/** Novedades / What's new: newest first. /novedades in Spanish (English course); ?c=es in English (Spanish course). */
import { newsFor, newsHref } from "@/content/news";

export default async function News({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const es = (await searchParams).c === "es";
  const ui = es ? "en" : "es";
  return (
    <>
      <h1>{es ? "What's new" : "Novedades"}</h1>
      {newsFor(es ? "es" : "en").map((n) => (
        <section key={n.date.en} className="card">
          <h3>{n.date[ui]}</h3>
          <ul>
            {n.items.map((x) => (
              <li key={x.en}>{newsHref(x, es ? "es" : "en") ? <a href={newsHref(x, es ? "es" : "en")}>{x[ui]}</a> : x[ui]}</li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
