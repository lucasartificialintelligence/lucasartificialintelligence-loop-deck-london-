/**
 * "Say it in a sentence" (1 Jan, #15): after each isolated sound pair, the same sound inside a real line, so the
 * sound survives normal speech. Keyed by the mix-up id.
 */
export const IN_A_SENTENCE: Record<string, [line: string, gloss: string]> = {
  "r-rr": ["Pero el perro no quiere salir.", "But the dog doesn't want to go out."],
  "caro-carro": ["El carro es muy caro.", "The cart is very expensive."],
  "pelo-pero": ["Tengo el pelo largo, pero lo corto mañana.", "I've got long hair, but I'm cutting it tomorrow."],
  "papa-papa": ["Mi papá compra papas en el mercado.", "My dad buys potatoes at the market."],
  "casa-caza": ["En mi casa no se habla de caza.", "In my house we don't talk about hunting."],
  "hola-ola": ["¡Hola! Mira qué ola tan grande.", "Hi! Look at that big wave."],
  "jamon-amon": ["Yo escribo la jota así.", "I write the letter j like this."],
  "vaca-baca": ["La vaca está al lado del coche, no en la baca.", "The cow is next to the car, not on the roof rack."],
  "ship-sheep": ["There's a sheep on the ship.", "Hay una oveja en el barco."],
  "live-leave": ["I live here, but I leave at six.", "Vivo aquí, pero me voy a las seis."],
  "full-fool": ["Don't be a fool, the bus is full.", "No seas tonto, el autobús está lleno."],
  "think-sink": ["I think the sink is blocked.", "Creo que el fregadero está atascado."],
  "yet-jet": ["The jet hasn't landed yet.", "El avión aún no ha aterrizado."],
  "chair-share": ["Can we share this chair?", "¿Podemos compartir esta silla?"],
  "bat-bad": ["That's a bad bat.", "Ese bate es malo."],
  spain: ["I'm from Spain, and I study in Spain.", "Soy de España y estudio en España."],
};
