import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Continue from "@/components/Continue";

/**
 * Landing pages for learners from each country: the same course, with the London habit most worth watching from that
 * Spanish (as the course's own interference predictor sees it, framed as a tendency, never a rule) and the lab for it.
 */
const PAISES: Record<string, { nombre: string; tip: string; lab: string; labEs: string }> = {
  mexico: { nombre: "México", tip: "decir «speak» o «street» sin una e delante (no «espeak»)", lab: "boss-s", labEs: "Jefe final: la s sin e" },
  colombia: { nombre: "Colombia", tip: "la s inicial sin e delante y la t cortada de Londres", lab: "lab-cuts", labEs: "Cortes de garganta" },
  argentina: { nombre: "Argentina", tip: "las vocales que se deslizan del inglés (no, day, my)", lab: "lab-l", labEs: "La l oscura y las vocales que se deslizan" },
  uruguay: { nombre: "Uruguay", tip: "las vocales que se deslizan del inglés (no, day, my)", lab: "lab-l", labEs: "La l oscura y las vocales que se deslizan" },
  peru: { nombre: "Perú", tip: "la s inicial sin e delante (speak, Spain)", lab: "boss-s", labEs: "Jefe final: la s sin e" },
  chile: { nombre: "Chile", tip: "la -s final que en inglés siempre suena (she works, it's)", lab: "lab-traps", labEs: "Trampas del español" },
  venezuela: { nombre: "Venezuela", tip: "la -s final que en inglés siempre suena (she works, it's)", lab: "lab-traps", labEs: "Trampas del español" },
  ecuador: { nombre: "Ecuador", tip: "la s inicial sin e delante (speak, Spain)", lab: "boss-s", labEs: "Jefe final: la s sin e" },
  bolivia: { nombre: "Bolivia", tip: "la s inicial sin e delante (speak, Spain)", lab: "boss-s", labEs: "Jefe final: la s sin e" },
  "republica-dominicana": { nombre: "República Dominicana", tip: "la -s final que en inglés siempre suena", lab: "lab-traps", labEs: "Trampas del español" },
  cuba: { nombre: "Cuba", tip: "la -s final que en inglés siempre suena", lab: "lab-traps", labEs: "Trampas del español" },
  espana: { nombre: "España", tip: "las vocales débiles (la schwa): a cup of tea suena «uh cup uv tea»", lab: "lab-schwa", labEs: "La schwa" },
};

export function generateStaticParams() {
  return Object.keys(PAISES).map((pais) => ({ pais }));
}

export async function generateMetadata({ params }: { params: Promise<{ pais: string }> }): Promise<Metadata> {
  const p = PAISES[(await params).pais];
  return p ? { title: `Inglés de Londres desde ${p.nombre} · Loop Deck`, description: `Aprende a entender y hablar el inglés de Londres desde ${p.nombre}: audio con auriculares, respondes en voz alta y tu móvil te corrige. Gratis y sin cuenta.` } : {};
}

export default async function Para({ params }: { params: Promise<{ pais: string }> }) {
  const p = PAISES[(await params).pais];
  if (!p) notFound();
  return (
    <>
      <h1>Inglés de Londres desde {p.nombre}</h1>
      <p className="note">Lecciones de audio con auriculares: escuchas, respondes en voz alta y tu móvil te corrige. Gratis, sin cuenta y sin apuntes.</p>
      <Continue />
      <section className="card">
        <h3>Algo en lo que fijarte</h3>
        <p>Muchos hablantes de {p.nombre} (no todos) tienden a necesitar práctica extra con {p.tip}. El curso detecta los hábitos del español en cada respuesta y te dice cuál trabajar primero.</p>
        <p>
          <a className="btn ghost" href={`/lesson/${p.lab}`}>
            Prueba: {p.labEs} →
          </a>
        </p>
      </section>
      <p className="note">
        Otros países: {Object.entries(PAISES).map(([k, v], i) => (
          <span key={k}>
            {i ? " · " : ""}
            <a href={`/para/${k}`}>{v.nombre}</a>
          </span>
        ))}
      </p>
    </>
  );
}
