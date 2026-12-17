/**
 * The pocket cheat sheet at the end of a B1–B2 lesson (17 Dec): three lines you can reuse tonight — the core formula,
 * how it sounds natural or fast, and the one trap to watch (Ojo).
 */
import type { Recap } from "@/lib/types";

export default function PocketRecap({ recap, ui }: { recap: Recap; ui: "en" | "es" }) {
  const es = ui === "es";
  return (
    <section className="recap" aria-label={es ? "Chuleta de bolsillo" : "Pocket cheat sheet"}>
      <h2>🗒️ {es ? "Chuleta de bolsillo" : "Pocket cheat sheet"}</h2>
      <ol>
        <li>
          <b>{es ? "La fórmula" : "The formula"}</b>
          <span>{recap.formula}</span>
        </li>
        <li>
          <b>{es ? "Suena natural" : "Sound natural"}</b>
          <span>{recap.natural}</span>
        </li>
        <li className="ojo">
          <b>👀 Ojo</b>
          <span>{recap.ojo}</span>
        </li>
      </ol>
    </section>
  );
}
