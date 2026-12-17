/**
 * The top of a lesson page (the owner, 17 Dec: "how can we improve the layout and design when entering the course
 * boxes"). The hack's own icon and chapter colour, so the page matches the card you tapped, then the title and goal.
 */
export default function LessonHero({ back, kicker, title, goal, icon = "🎧", color = "#8d7bff" }: { back: { href: string; label: string }; kicker: string[]; title: string; goal: string; icon?: string; color?: string }) {
  return (
    <header className="lhero" style={{ ["--c" as string]: color }}>
      <a className="lhero-back" href={back.href}>
        ← {back.label}
      </a>
      <div className="lhero-main">
        <span className="lhero-icon" aria-hidden="true">
          {icon}
        </span>
        <div>
          <div className="lhero-kicker">
            {kicker.map((k) => (
              <span key={k}>{k}</span>
            ))}
          </div>
          <h1>{title}</h1>
          {goal && <p>{goal}</p>}
        </div>
      </div>
    </header>
  );
}

/** What comes next, as a card with its own icon rather than a small link. */
export function NextCard({ href, label, title, icon = "→", color = "#8d7bff" }: { href: string; label: string; title: string; icon?: string; color?: string }) {
  return (
    <a className="lnext" href={href} style={{ ["--c" as string]: color }}>
      <span className="lnext-icon" aria-hidden="true">
        {icon}
      </span>
      <span className="lnext-body">
        <small>{label}</small>
        <strong>{title}</strong>
      </span>
      <span className="lnext-go" aria-hidden="true">
        →
      </span>
    </a>
  );
}
