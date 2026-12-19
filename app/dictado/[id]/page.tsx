import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EXTENSIONS, sceneFor } from "@/content/roleplays";
import Dictation from "@/components/Dictation";
import { dictationLines } from "@/lib/dictation";

export function generateStaticParams() {
  return EXTENSIONS.filter((r) => r.hack).map((r) => ({ id: r.hack! }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const s = sceneFor((await params).id);
  if (!s) return {};
  return { title: `${s.ui === "es" ? "Dictado" : "Dictation"} · ${s.title.replace(/^(In scene|En escena): /, "")} · Loop Deck` };
}

/** Dictation of a hack's scene (19 Dec): hear each line, type it, see it word by word. */
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const id = (await params).id;
  const s = sceneFor(id);
  if (!s) notFound();
  const es = s.ui === "es";
  return (
    <div lang={s.ui}>
      <p className="note">
        <a href={`/llamada/${id}`}>← {es ? "La llamada" : "The call"}</a>
      </p>
      <h1>{es ? "✍️ Dictado" : "✍️ Dictation"}</h1>
      <p className="note">{s.title.replace(/^(In scene|En escena): /, "")}</p>
      <Dictation id={id} lang={s.lang} ui={s.ui} lines={dictationLines(s.turns)} />
    </div>
  );
}
