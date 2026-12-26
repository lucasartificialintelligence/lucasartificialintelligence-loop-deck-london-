/**
 * The bar on every Advanced speaking lab (21 Dec): which unit you're in, which skill of how many, and the way on, so
 * each lab reads as part of one module rather than a loose page.
 */
import { placeOf } from "@/content/advanced-module";
import AdvIntro from "./AdvIntro";

export default function ModuleBar({ href, course }: { href: string; course: "en" | "es" }) {
  const p = placeOf(href);
  if (!p) return null;
  const ui = course === "es" ? "en" : "es";
  const q = course === "es" ? "?c=es" : "";
  const u = p.here.unit;
  const inUnit = u.steps.length;
  return (
    <>
    <nav className="modbar" aria-label={ui === "en" ? "Advanced speaking" : "Inglés avanzado"}>
      <a className="modbar-home" href={`/advanced${q}`}>
        🎓 {ui === "en" ? "Advanced speaking" : "Inglés avanzado"}
      </a>
      <span className="modbar-where">
        {u.icon} {ui === "en" ? "Unit" : "Unidad"} {u.n}: <b>{u.title[ui]}</b> · {p.here.final ? (ui === "en" ? "final challenge" : "reto final") : `${ui === "en" ? "skill" : "habilidad"} ${p.here.k + 1} ${ui === "en" ? "of" : "de"} ${inUnit}`}
      </span>
      <span className="modbar-dots" aria-hidden="true">
        {u.steps.map((s, k) => (
          <i key={s.href} className={k === p.here.k ? "on" : k < p.here.k ? "past" : ""} />
        ))}
      </span>
      <span className="modbar-nav">
        {p.prev && (
          <a href={`${p.prev.href}${q}`} title={p.prev.name[ui]}>
            ←
          </a>
        )}
        {p.next && (
          <a className="modbar-next" href={`${p.next.href}${q}`}>
            {ui === "en" ? "Next" : "Siguiente"}: {p.next.name[ui]} →
          </a>
        )}
      </span>
    </nav>
    <AdvIntro href={href} course={course} />
    </>
  );
}
