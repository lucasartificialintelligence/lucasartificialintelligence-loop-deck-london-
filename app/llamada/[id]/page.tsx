import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EXTENSIONS, sceneFor } from "@/content/roleplays";
import CallFinale from "@/components/CallFinale";

export function generateStaticParams() {
  return EXTENSIONS.filter((r) => r.hack).map((r) => ({ id: r.hack! }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const s = sceneFor((await params).id);
  if (!s) return {};
  return s.ui === "es" ? { title: `Llamada de 1 minuto · ${s.title.replace(/^En escena: /, "")} · Loop Deck` } : { title: `1-minute call · ${s.title.replace(/^In scene: /, "")} · Loop Deck` };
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
        <a href={back}>← {es ? "Volver al truco" : "Back to the hack"}</a>
      </p>
      <h1>{es ? "📞 Llamada de 1 minuto" : "📞 The 1-minute call"}</h1>
      <p className="note">{es ? `Tres frases de «${s.title.replace(/^En escena: /, "")}», de memoria. Solo te damos el principio.` : `Three lines from "${s.title.replace(/^In scene: /, "")}", from memory. You only get the first word or two.`}</p>
      <CallFinale play={s} backHref={back} />
    </div>
  );
}
