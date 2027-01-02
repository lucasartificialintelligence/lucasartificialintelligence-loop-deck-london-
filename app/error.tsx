"use client";
/**
 * When a page crashes in the browser (2 Jan 2027, the owner's screenshot of the built-in "This page couldn't load"):
 * our own screen, in both languages, with a way back that never loses progress (everything is kept on the phone).
 */
export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="mk" style={{ maxWidth: 560, margin: "60px auto", padding: 16 }}>
      <h1>⚠️ Algo ha fallado en esta página · Something went wrong on this page</h1>
      <p>Tu progreso está a salvo en este móvil. Your progress is safe on this phone.</p>
      <p className="small">
        Si el navegador ha traducido la página, desactiva la traducción para Loop Deck y vuelve a intentarlo. If your browser translated the page, turn translation off for Loop Deck and try again.
      </p>
      <p className="row">
        <button className="btn" onClick={() => reset()}>
          ↻ Reintentar · Try again
        </button>
        <button className="btn ghost" onClick={() => history.back()}>
          ← Atrás · Back
        </button>
        <a className="btn ghost" href="/today">
          ☀️ Hoy · Today
        </a>
      </p>
    </section>
  );
}
