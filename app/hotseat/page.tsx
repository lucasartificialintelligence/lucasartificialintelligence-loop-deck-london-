import type { Metadata } from "next";
import ModuleBar from "@/components/ModuleBar";
import HotSeat from "@/components/HotSeat";

export const metadata: Metadata = { title: "60-second hot seat · Reto de 60 segundos · Loop Deck" };

/** The 60-second hot seat (18 Dec): the C1–C2 path's speaking sprint. ?c=es for the Spanish course. */
export default async function HotSeatPage({ searchParams }: { searchParams: Promise<{ c?: string; p?: string }> }) {
  const sp = await searchParams;
  const course = sp.c === "es" ? "es" : "en";
  // A topic of your own (19 Dec, the revision timetable): ?p=… becomes the prompt, with no model answer.
  const own = (sp.p ?? "").replace(/\s+/g, " ").trim().slice(0, 160);
  const es = course === "en";
  return (
    <div lang={es ? "es" : "en"}>
      <header className="lhero" style={{ ["--c" as string]: "#ef4444" }}>
        <a className="lhero-back" href={course === "es" ? "/advanced?c=es" : "/advanced"}>
          ← {es ? "Inglés avanzado" : "Advanced speaking"}
        </a>
        <div className="lhero-main">
          <span className="lhero-icon" aria-hidden="true">
            ⏱️
          </span>
          <div>
            <h1>{es ? "Reto de 60 segundos" : "60-second hot seat"}</h1>
            <p>
              {es
                ? "Nivel avanzado. Un tema al azar, diez segundos para pensar y un minuto hablando sin parar. Después: tu velocidad, los conectores que usaste y las muletillas del español que se te colaron."
                : "Advanced. A random topic, ten seconds to think, then a minute of talking without stopping. Afterwards: your speed, the joining phrases you used, and any English fillers that slipped in."}
            </p>
          </div>
        </div>
      </header>
      <ModuleBar href="/hotseat" course={course} />
      <HotSeat course={course} prompts={own ? [{ prompt: own, model: "" }] : undefined} keyPrefix={own ? `own:${own.toLowerCase()}` : undefined} />
    </div>
  );
}
