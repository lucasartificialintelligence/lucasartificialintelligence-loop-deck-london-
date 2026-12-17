import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ROLEPLAYS, rolePlay } from "@/content/roleplays";
import LessonHero from "@/components/LessonHero";
import RolePlay from "@/components/RolePlay";

export function generateStaticParams() {
  return ROLEPLAYS.map((r) => ({ id: r.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const r = rolePlay((await params).id);
  return r ? { title: `${r.title} · Loop Deck`, description: r.goal } : {};
}

/** An end-of-level roleplay: the scene's header, what you'll do, and the scene. */
export default async function RolePlayPage({ params }: { params: Promise<{ id: string }> }) {
  const r = rolePlay((await params).id);
  if (!r) notFound();
  const es = r.ui === "es";
  return (
    <div lang={r.ui}>
      <LessonHero
        back={es ? { href: "/", label: "Inicio" } : { href: "/spanish", label: "Spanish" }}
        kicker={[es ? "Juego de rol" : "Roleplay", r.where, `~${r.minutes} min`]}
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
              <small>{es ? "El camarero habla; tú pulsas Hablar cuando estés listo. Habrá algún imprevisto." : "The waiter speaks; you tap Speak when ready. Expect a curveball or two."}</small>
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
      <RolePlay play={r} />
    </div>
  );
}
