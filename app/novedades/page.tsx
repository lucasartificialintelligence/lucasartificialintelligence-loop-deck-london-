/** Novedades: what's new, newest first. */
const NEWS: { date: string; items: string[] }[] = [
  { date: "16 dic 2026", items: ["Los 12 módulos completos, con la historia de Ana y Diego.", "Modo bolsillo, barra para el pulgar y «Guardar para el metro».", "Prueba de sonido de 30 segundos.", "Las notas entienden «I'm» = «I am», números y precios.", "Repaso inteligente: lo que fallas vuelve en la misma sesión.", "Rescate rápido de 3 minutos, laboratorios de 5 minutos y London Mate."] },
];

export default function News() {
  return (
    <>
      <h1>Novedades</h1>
      {NEWS.map((n) => (
        <section key={n.date} className="card">
          <h3>{n.date}</h3>
          <ul>
            {n.items.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
