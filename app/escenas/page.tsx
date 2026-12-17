import type { Metadata } from "next";
/**
 * Every animated scene in one place (the owner, 17 Dec: "I can't find that video anymore"): the end-of-level dinner,
 * then one scene per hack, in the hacks' order. ?c=es for the Spanish course; the English course by default.
 */
import { EXTENSIONS, ROLEPLAYS } from "@/content/roleplays";
import { EN_TIPS } from "@/content/english-tips";
import { ES_TIPS } from "@/content/spanish-tips";
import { tipLook } from "@/lib/tip-look";

export const metadata: Metadata = { title: "Escenas animadas · Scenes · Loop Deck", description: "Una escena animada por cada truco: practica hablando en una cafetería, un pub, una fiesta o un restaurante." };

const PLACE: Record<string, string> = { restaurant: "🍽️", cafe: "☕", pub: "🍺", home: "🏠", park: "🌳", party: "🎉" };

export default async function Escenas({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const c = (await searchParams).c === "es" ? "es" : "en";
  const es = c === "en"; // the English course has Spanish labels
  const tips = c === "en" ? EN_TIPS : ES_TIPS;
  const scenes = tips.flatMap((l, i) => {
    const s = EXTENSIONS.find((x) => x.hack === l.id);
    return s ? [{ s, n: i + 1, hackTitle: "titleEs" in l ? l.titleEs : l.title }] : [];
  });
  const dinner = ROLEPLAYS.find((r) => r.lang === c)!;
  return (
    <div lang={es ? "es" : "en"}>
      <header className="lhero" style={{ ["--c" as string]: "#f472b6" }}>
        <a className="lhero-back" href={c === "en" ? "/" : "/spanish"}>
          ← {es ? "Inicio" : "Spanish"}
        </a>
        <div className="lhero-main">
          <span className="lhero-icon" aria-hidden="true">
            🎬
          </span>
          <div>
            <div className="lhero-kicker">
              <span>{es ? `${scenes.length + 1} escenas` : `${scenes.length + 1} scenes`}</span>
              <span>{es ? "3 min cada una" : "3 min each"}</span>
            </div>
            <h1>{es ? "Escenas animadas" : "Animated scenes"}</h1>
            <p>{es ? "Una escena por cada truco: tu acompañante (o el camarero) te habla, y tú contestas en voz alta usando el truco. Tú decides cuándo seguir." : "One scene for every hack: your companion (or the waiter) talks to you, and you answer out loud using the hack. You decide when to move on."}</p>
          </div>
        </div>
      </header>
      <a className="scenebanner" href={`/roleplay/${dinner.id}`}>
        <span className="scenebanner-art" aria-hidden="true">
          🍽️
        </span>
        <span className="scenebanner-body">
          <small>{es ? "Final de nivel · 6 min" : "End of level · 6 min"}</small>
          <strong>{dinner.title}</strong>
          <span>{dinner.goal}</span>
        </span>
        <span className="scenebanner-go" aria-hidden="true">
          ▶
        </span>
      </a>
      <ul className="scenegrid">
        {scenes.map(({ s, n, hackTitle }) => {
          const look = tipLook(s.hack!) ?? { icon: "🎬", color: "#f472b6" };
          return (
            <li key={s.id}>
              <a href={`/roleplay/${s.id}`} style={{ ["--c" as string]: look.color }}>
                <span className="scenegrid-icon" aria-hidden="true">
                  {look.icon}
                  <small>{PLACE[s.setting ?? "restaurant"]}</small>
                </span>
                <span className="scenegrid-body">
                  <small>
                    {es ? "Truco" : "Hack"} {n} · {s.where}
                  </small>
                  <strong>{s.title.replace(/^(En escena|In scene): /, "")}</strong>
                  <span>{hackTitle}</span>
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
