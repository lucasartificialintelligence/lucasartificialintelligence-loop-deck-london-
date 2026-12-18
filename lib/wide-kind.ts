/** Which long banner a conversation gets, from its title (18 Dec). Kept out of the .tsx so tests can import it. */
export type WideKind = "cafe" | "flat" | "street" | "party" | "shop" | "bridge";

export function wideKindFor(title: string): WideKind {
  const t = title.toLowerCase();
  if (/caf[eé]|coffee|order/.test(t)) return "cafe";
  if (/flat|piso|live|vives/.test(t)) return "flat";
  if (/way|camino|direction|help/.test(t)) return "street";
  if (/small talk|chat|mix|charla/.test(t)) return "party";
  if (/shop|pharmacy|tienda|farmacia/.test(t)) return "shop";
  if (/speech|fast|catch|r[aá]pido|bridge/.test(t)) return "bridge";
  return "cafe";
}
