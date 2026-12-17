/**
 * What this activity is for and what's about to happen (the owner, 17 Dec: "the activities also need an explanation
 * beforehand… what they're going to be achieving"). The goal in one line, then three steps with the real numbers: how
 * many sentences you'll say and roughly how long it takes. `ui` is the learner's own language.
 */
export default function LessonPlan({ ui, goal, prompts, minutes, hasCard }: { ui: "en" | "es"; goal: string; prompts: number; minutes: number; hasCard: boolean }) {
  const t =
    ui === "es"
      ? {
          title: "Lo que vas a conseguir",
          goal: "Al terminar:",
          steps: [
            hasCard ? { i: "📖", h: "Mira la fórmula", p: "Un minuto con la tarjeta: las frases clave y los errores típicos." } : { i: "👂", h: "Escucha", p: "Oyes cómo se dice, a ritmo tranquilo." },
            { i: "🗣️", h: `Di ${prompts} frases`, p: "Oyes la frase en español y la dices en inglés, en voz alta, tras el pitido." },
            { i: "✅", h: "Comprueba y repite", p: "Oyes la respuesta buena y tu nota. Las que fallen vuelven a salir." },
          ],
          time: `Unos ${minutes} minutos`,
        }
      : {
          title: "What you'll achieve",
          goal: "By the end:",
          steps: [
            hasCard ? { i: "📖", h: "Read the formula", p: "A minute with the card: the key phrases and the usual mistakes." } : { i: "👂", h: "Listen", p: "Hear how it's said, at an easy pace." },
            { i: "🗣️", h: `Say ${prompts} sentences`, p: "You hear the English and say it in Spanish, out loud, after the chime." },
            { i: "✅", h: "Check and repeat", p: "You hear the right answer and your score. The ones you miss come back." },
          ],
          time: `About ${minutes} minutes`,
        };
  return (
    <section className="lplan" aria-label={t.title}>
      <div className="lplan-goal">
        <strong>🎯 {t.title}</strong>
        <p>
          <b>{t.goal}</b> {goal}
        </p>
        <small>⏱️ {t.time}</small>
      </div>
      <ol className="lplan-steps">
        {t.steps.map((s, k) => (
          <li key={s.h}>
            <span className="lplan-i" aria-hidden="true">
              {s.i}
            </span>
            <span>
              <strong>
                {k + 1}. {s.h}
              </strong>
              <small>{s.p}</small>
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
