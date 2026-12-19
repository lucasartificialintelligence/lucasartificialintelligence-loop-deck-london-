import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EXTENSIONS, sceneFor } from "@/content/roleplays";
import CallFinale from "@/components/CallFinale";
import { callPlan, relatedScenes } from "@/lib/call";
import { MEANS } from "@/content/scene-meanings";

export function generateStaticParams() {
  return EXTENSIONS.filter((r) => r.hack).map((r) => ({ id: r.hack! }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const s = sceneFor((await params).id);
  if (!s) return {};
  return s.ui === "es" ? { title: `Llamada · ${s.title.replace(/^En escena: /, "")} · Loop Deck` } : { title: `Call · ${s.title.replace(/^In scene: /, "")} · Loop Deck` };
}

/** The 1-minute call for a hack (18 Dec): three lines of its scene, from memory, as a call with a drawn character. */
export default async function CallPage({ params }: { params: Promise<{ id: string }> }) {
  const id = (await params).id;
  const s = sceneFor(id);
  if (!s) notFound();
  const back = s.lang === "en" ? `/lesson/${id}` : `/spanish/${id}`;
  const es = s.ui === "es";
  return (
    <div lang={s.ui}>
      <p className="note">
        <a href={back}>← {es ? "Volver al truco" : "Back to the hack"}</a> · <a href={`/dictado/${id}`}>{es ? "✍️ Dictado de esta escena" : "✍️ Dictation of this scene"}</a>
      </p>
      <h1>{es ? "📞 La llamada" : "📞 The call"}</h1>
      <p className="note">{es ? `«${s.title.replace(/^En escena: /, "")}» como llamada. 1 minuto: tres frases. 3 minutos: la escena entera. 5 minutos: y dos más.` : `"${s.title.replace(/^In scene: /, "")}" as a call. 1 minute: three lines. 3 minutes: the whole scene. 5 minutes: two more on top.`}</p>
      {(() => {
        const plans = { 1: callPlan(s, 1), 3: callPlan(s, 3), 5: callPlan(s, 5, relatedScenes(s, EXTENSIONS)) };
        // What each model answer means, for saving it to your clutch phrases from the call (18 Dec).
        const means: Record<string, string> = {};
        for (const t of [...plans[1], ...plans[3], ...plans[5]]) {
          const a = t.answers[0]!;
          means[a] = MEANS[s.lang][a] ?? t.whisper.split(":")[0]!;
        }
        return <CallFinale play={s} backHref={back} plans={plans} means={means} />;
      })()}
    </div>
  );
}
