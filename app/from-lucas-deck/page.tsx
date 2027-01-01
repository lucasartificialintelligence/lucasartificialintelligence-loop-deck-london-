/**
 * From Lucas Deck (1 Jan, the seventh set #29): the landing page for links from lucasdeck.com. Lucas Deck explains;
 * Loop Deck does the work. ?to=es goes straight to the Spanish course choice.
 */
import type { Metadata } from "next";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "From Lucas Deck · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ to?: string }> }) {
  const to = (await searchParams).to;
  return (
    <section className="mk">
      <h1>👋 Welcome from Lucas Deck · Bienvenido desde Lucas Deck</h1>
      <p className="lead">Lucas Deck explains the method; Loop Deck is where you practise. No sign-up: choose your course and start speaking.</p>
      <div className="mk-grid">
        <a className={`mk-card card ${to === "en" ? "on" : ""}`} href="/start?learn=en" lang="es">
          <span className="rl-icon" aria-hidden="true">🇬🇧</span>
          <strong>Quiero aprender inglés</strong>
          <span className="muted small">Sin escribir. Sin deberes. Solo habla en tu trayecto.</span>
        </a>
        <a className={`mk-card card ${to === "es" ? "on" : ""}`} href="/start?learn=es">
          <span className="rl-icon" aria-hidden="true">🇪🇸</span>
          <strong>I want to learn Spanish</strong>
          <span className="muted small">No writing. No homework. Just speak on your commute.</span>
        </a>
      </div>
      <p className="note">
        For lucasdeck.com: link here as <code>/from-lucas-deck</code>, or <code>/from-lucas-deck?to=es</code> and <code>?to=en</code> to highlight one course.
      </p>
    </section>
  );
}
