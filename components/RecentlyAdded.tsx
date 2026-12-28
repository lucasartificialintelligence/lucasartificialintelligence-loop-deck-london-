/** "Recently added" (28 Dec, Gemini): the newest few things, beside the phrase-request form, so a request visibly leads somewhere. */
import "@/styles/feat-goal.css";
import { newsFor, newsHref } from "@/content/news";

export default function RecentlyAdded({ course, max = 4 }: { course: "en" | "es"; max?: number }) {
  const ui = course === "es" ? "en" : "es";
  const latest = newsFor(course)[0];
  if (!latest) return null;
  return (
    <section className="card recent-added">
      <h3>
        🆕 {ui === "en" ? "Recently added" : "Añadido hace poco"} <small className="muted">· {latest.date[ui]}</small>
      </h3>
      <ul>
        {latest.items.slice(0, max).map((x) => {
          const h = newsHref(x, course);
          return <li key={x.en}>{h ? <a href={h}>{x[ui]}</a> : x[ui]}</li>;
        })}
      </ul>
      <p className="note">
        <a href={course === "es" ? "/novedades?c=es" : "/novedades"}>{ui === "en" ? "Everything new →" : "Todas las novedades →"}</a>
      </p>
    </section>
  );
}
