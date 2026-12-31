/** Which Spanish should I learn? (31 Dec, language packs #34) */
import type { Metadata } from "next";
import { WHICH } from "@/content/pack-tools";
import { DestinationPicker } from "@/components/PackTools";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Which Spanish should I learn? · Loop Deck" };

const ES = [
  ["Aún no lo sabes", "Sigue con el curso (español de España) y prueba paquetes", "Casi todo sirve en todas partes; los paquetes añaden lo que cambia."],
  ["Te mudas a un país o lo visitas", "El paquete de ese país, junto con el curso", "Aprende pronto su «tú», sus palabras y sus sonidos."],
  ["Vas a viajar por América Latina", "Primero México, Colombia y Perú", "Acentos claros y muy entendidos, y ustedes, que sirve en toda América."],
  ["Vas a Argentina o Uruguay", "Argentina o Uruguay, y el entrenador de vos", "El vos y el sonido «sh» cambian mucho el habla diaria."],
  ["Vas a estar en el Caribe", "Cuba, República Dominicana, Puerto Rico o Venezuela", "Los sonidos caen rápido: practica la escucha a velocidad real."],
  ["Trabajas con hispanohablantes en el Reino Unido o EE. UU.", "Los paquetes de México y Colombia, y ustedes", "Muchos hispanohablantes que conocerás son de América."],
];

export default async function Page({ searchParams }: { searchParams: Promise<{ ui?: string }> }) {
  const ui = (await searchParams).ui === "es" ? "es" : "en";
  const es = ui === "es";
  return (
    <section className="mk" lang={ui}>
      <p><a href={es ? "/spanish-world?ui=es" : "/spanish-world"}>← {es ? "El español en el mundo" : "Spanish around the world"}</a></p>
      <h1>🧭 {es ? "¿Qué español aprendo?" : "Which Spanish should I learn?"}</h1>
      <p className="lead">{es ? "Respuesta corta: cualquiera sirve. Todos los hispanohablantes se entienden. Lo que cambia es el acento, algunas palabras y cómo se dice «tú»." : "Short answer: any of them. Spanish speakers everywhere understand each other. What changes is the accent, some words and how people say \"you\"."}</p>
      <table className="log">
        <thead><tr><th>{es ? "Si…" : "If…"}</th><th>{es ? "Empieza por" : "Start with"}</th><th>{es ? "Por qué" : "Why"}</th></tr></thead>
        <tbody>
          {WHICH.map((w, k) => (
            <tr key={w.if}><td>{es ? ES[k]![0] : w.if}</td><td><b>{es ? ES[k]![1] : w.go}</b></td><td>{es ? ES[k]![2] : w.why}</td></tr>
          ))}
        </tbody>
      </table>
      <DestinationPicker ui={ui} />
    </section>
  );
}
