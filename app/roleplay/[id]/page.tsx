import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EXTENSIONS, ROLEPLAYS, rolePlay } from "@/content/roleplays";
import { cueFor } from "@/lib/roleplay";
import LessonHero from "@/components/LessonHero";
import RolePlay from "@/components/RolePlay";

export function generateStaticParams() {
  return [...ROLEPLAYS, ...EXTENSIONS].map((r) => ({ id: r.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const r = rolePlay((await params).id);
  return r ? { title: `${r.title} · Loop Deck`, description: r.goal } : {};
}

/** An end-of-level roleplay: the scene's header, what you'll do, and the scene. */
export default async function RolePlayPage({ params }: { params: Promise<{ id: string }> }) {
  const found = rolePlay((await params).id);
  if (!found) notFound();
  // A hack's scene: its toolkit is one real phrase per turn with what it's for (17 Dec: formula chips such as
  // "-ar → -a" didn't tell anyone what to say), and "back" goes to the hack.
  const r = found.hack ? { ...found, toolkit: found.turns.map((t) => ({ say: cueFor(t).examples[0]!, means: cueFor(t).goal })) } : found;
  const es = r.ui === "es";
  const backTo = r.hack ? { href: r.lang === "en" ? `/lesson/${r.hack}` : `/spanish/${r.hack}`, label: es ? "Volver al truco" : "Back to the hack" } : es ? { href: "/", label: "Inicio" } : { href: "/spanish", label: "Spanish" };
  return (
    <div lang={r.ui}>
      <div className="rp-intro">
      <LessonHero
        back={backTo}
        kicker={[r.hack ? (es ? "🎬 Escena" : "🎬 Scene") : es ? "Juego de rol" : "Roleplay", r.where, `~${r.minutes} min`]}
        title={r.title}
        goal=""
        icon={r.icon}
        color="#f472b6"
      />
      <section className="lplan">
        <div className="lplan-goal">
          <strong>🎯 {es ? "Lo que vas a conseguir" : "What you'll achieve"}</strong>
          <p>{r.goal}</p>
        </div>
        <ol className="lplan-steps">
          <li>
            <span className="lplan-i">🧰</span>
            <span>
              <strong>{es ? "1. Mira tu kit" : "1. Look at your toolkit"}</strong>
              <small>{es ? "Las frases que vas a necesitar. Tócalas para oírlas." : "The phrases you'll need. Tap to hear them."}</small>
            </span>
          </li>
          <li>
            <span className="lplan-i">🗣️</span>
            <span>
              <strong>{es ? `2. ${r.turns.length} turnos, a tu ritmo` : `2. ${r.turns.length} turns, at your pace`}</strong>
              <small>{r.hack ? (es ? "Tu acompañante te pregunta; tú pulsas Hablar cuando estés listo. Habrá algún imprevisto." : "Your companion asks; you tap Speak when ready. Expect a curveball.") : es ? "El camarero habla; tú pulsas Hablar cuando estés listo. Habrá algún imprevisto." : "The waiter speaks; you tap Speak when ready. Expect a curveball or two."}</small>
            </span>
          </li>
          <li>
            <span className="lplan-i">✨</span>
            <span>
              <strong>{es ? "3. Tus 3 claves" : "3. Your 3 takeaways"}</strong>
              <small>{es ? "Qué hiciste bien, cómo sonar más natural, y qué guardar para repasar." : "What went well, how to sound more natural, and what to practise."}</small>
            </span>
          </li>
        </ol>
      </section>
      </div>
      <RolePlay play={r} />
    </div>
  );
}
