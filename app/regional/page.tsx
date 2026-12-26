import type { Metadata } from "next";
import RegionalWords from "@/components/RegionalWords";

export const metadata: Metadata = { title: "Same thing, other places · Lo mismo, en otros sitios · Loop Deck" };

/** Same thing, other places (26 Dec, late, Gemini's dialect lens). ?c=es for the Spanish course. */
export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const es = course === "en";
  return (
    <div lang={es ? "es" : "en"}>
      <header className="lhero" style={{ ["--c" as string]: "#0ea5e9" }}>
        <a className="lhero-back" href={course === "es" ? "/hub/listen?c=es" : "/hub/listen"}>
          ← {es ? "Escuchar y leer" : "Listen and read"}
        </a>
        <div className="lhero-main">
          <span className="lhero-icon" aria-hidden="true">
            🌍
          </span>
          <div>
            <h1>{es ? "Lo mismo, en otros sitios" : "Same thing, other places"}</h1>
            <p>{es ? "Londres dice lift; Nueva York, elevator. Las palabras que vas a oír a gente de otros sitios, para que no te pillen por sorpresa." : "Spain says ordenador; much of Latin America says computadora. The words you'll hear from people from elsewhere, so they don't catch you out."}</p>
          </div>
        </div>
      </header>
      <RegionalWords course={course} />
    </div>
  );
}
