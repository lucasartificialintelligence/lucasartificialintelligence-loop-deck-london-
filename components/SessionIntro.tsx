import { HOOK, HOW, HOW_T, NO_REC } from "@/lib/howto";

/** Under a sounds or alphabet session's title (18 Dec): one line, a privacy badge, and "How it works" folded away. */
export default function SessionIntro({ ui, kind, other }: { ui: "en" | "es"; kind: "sounds" | "letters"; other?: { href: string; label: string } }) {
  return (
    <div className="sintro">
      <p className="sintro-hook">{HOOK[ui][kind]}</p>
      <div className="sintro-row">
        <span className="sintro-badge">{NO_REC[ui]}</span>
        <details className="sintro-how">
          <summary>? {HOW_T[ui]}</summary>
          <ol>
            {HOW[ui][kind].map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </details>
        {other && (
          <a className="sintro-other" href={other.href}>
            {other.label}
          </a>
        )}
      </div>
    </div>
  );
}
