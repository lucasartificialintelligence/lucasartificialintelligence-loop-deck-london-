/** An assignment from a teacher (31 Dec, the sixth set #16): instructions, a due date and a Start button. */
import type { Metadata } from "next";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Your task · Loop Deck", robots: { index: false } };

export default async function Page({ searchParams }: { searchParams: Promise<{ u?: string; t?: string; d?: string }> }) {
  const sp = await searchParams;
  const u = typeof sp.u === "string" && /^\/[a-z0-9/_?=&.,-]{0,120}$/i.test(sp.u) && !sp.u.startsWith("//") ? sp.u : "/";
  const t = String(sp.t ?? "").slice(0, 200);
  const d = /^\d{4}-\d{2}-\d{2}$/.test(String(sp.d)) ? sp.d! : "";
  const es = u.includes("c=es");
  return (
    <section className="mk" lang={es ? "en" : "es"}>
      <h1>📌 {es ? "Your task" : "Tu tarea"}</h1>
      {t && <p className="card lead">{t}</p>}
      {d && <p>{es ? "Due" : "Para el"}: <b>{new Date(`${d}T12:00:00`).toLocaleDateString(es ? "en-GB" : "es-ES", { weekday: "long", day: "numeric", month: "long" })}</b></p>}
      <p><a className="btn" href={u}>▶️ {es ? "Start" : "Empezar"}</a></p>
      <p className="note">{es ? "No sign-in needed. Your teacher can't see your voice; Loop Deck keeps no recordings of it." : "No hace falta iniciar sesión. Tu profe no puede oír tu voz; Loop Deck no guarda grabaciones de ella."}</p>
    </section>
  );
}
