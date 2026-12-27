/**
 * The gift card (27 Dec): our own drawing, the key in big letters, and how to use it. "To" and "From" are lines to
 * write on by hand: nothing about either person is typed, sent or kept. Prints on its own (globals @media print).
 */
export default function GiftCard({ keyText, ui, example, site }: { keyText: string; ui: "en" | "es"; example?: boolean; site: string }) {
  const en = ui === "en";
  return (
    <div className="gift-card" data-example={example ? "1" : undefined}>
      <svg className="gift-art" viewBox="0 0 320 120" aria-hidden="true">
        <rect width="320" height="120" rx="14" fill="#2a2160" />
        {Array.from({ length: 14 }, (_, i) => (
          <circle key={i} cx={12 + i * 23} cy={14 + (i % 3) * 8} r="3" fill={["#f472b6", "#fbbf24", "#34d399", "#60a5fa"][i % 4]} />
        ))}
        <g transform="translate(46 44)">
          <rect x="0" y="20" width="64" height="48" rx="6" fill="#ef4444" stroke="#1b1540" strokeWidth="3" />
          <rect x="-4" y="10" width="72" height="16" rx="4" fill="#f87171" stroke="#1b1540" strokeWidth="3" />
          <rect x="28" y="10" width="8" height="58" fill="#fde047" />
          <path d="M32 10 q-18 -18 -24 -2 q8 6 24 2 q18 -18 24 -2 q-8 6 -24 2" fill="#fde047" stroke="#1b1540" strokeWidth="2.5" />
        </g>
        <g transform="translate(150 26)">
          <rect width="130" height="76" rx="18" fill="#fffaf0" stroke="#1b1540" strokeWidth="3" />
          <path d="M24 74 l-6 18 l20 -16 z" fill="#fffaf0" stroke="#1b1540" strokeWidth="3" />
          <rect x="18" y="68" width="22" height="8" fill="#fffaf0" />
          <text x="65" y="34" textAnchor="middle" fontSize="18" fontWeight="800" fill="#1b1540">
            Hello!
          </text>
          <text x="65" y="58" textAnchor="middle" fontSize="18" fontWeight="800" fill="#7c3aed">
            ¡Hola!
          </text>
        </g>
      </svg>
      <h2>{en ? "A year of Loop Deck Plus" : "Un año de Loop Deck Plus"}</h2>
      <p className="gift-sub">{en ? "Learn to speak English or Spanish out loud, a few minutes a day." : "Aprende a hablar inglés o español en voz alta, unos minutos al día."}</p>
      <div className="gift-lines">
        <span>{en ? "To:" : "Para:"}</span>
        <span className="gift-line" />
        <span>{en ? "From:" : "De:"}</span>
        <span className="gift-line" />
      </div>
      <p className="gift-key-label">{en ? "Your key" : "Tu clave"}</p>
      <p className="gift-key" translate="no">
        {keyText}
      </p>
      {example && <p className="gift-example">{en ? "Example: the real key appears here once it's bought." : "Ejemplo: la clave de verdad sale aquí al comprarla."}</p>}
      <ol className="gift-how">
        <li>{en ? `Open ${site}/unlock on your phone.` : `Abre ${site}/unlock en tu móvil.`}</li>
        <li>{en ? "Type the key. No account, no email." : "Escribe la clave. Sin cuenta, sin correo."}</li>
        <li>{en ? "Choose English or Spanish, and start talking." : "Elige inglés o español, y a hablar."}</li>
      </ol>
      <p className="gift-small">{en ? "For adults (18+). The key works on up to 3 phones." : "Para adultos (18+). La clave funciona en hasta 3 móviles."}</p>
    </div>
  );
}
