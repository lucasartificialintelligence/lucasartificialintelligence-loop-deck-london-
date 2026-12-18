/**
 * The top of a sounds or alphabet session (18 Dec, the owner: "the same here"): the session's animated cover beside its
 * title and what it is, like the picture cards on the list pages.
 */
import type { ReactNode } from "react";

export default function SessionHero({ cover, back, title, children }: { cover: ReactNode; back: ReactNode; title: string; children?: ReactNode }) {
  return (
    <header className="sessionhero">
      <div className="sessionhero-cover">{cover}</div>
      <div className="sessionhero-body">
        <p className="note">{back}</p>
        <h1>{title}</h1>
        <div className="sessionhero-text">{children}</div>
      </div>
    </header>
  );
}
