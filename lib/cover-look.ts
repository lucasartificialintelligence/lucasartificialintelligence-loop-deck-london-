/**
 * What each cover shows (27 Dec, the owner: "all the pictures look very similar… no individuality").
 *
 *   place   a scene's own place when it has one; else the place the lesson's title points to (a call, a train, the
 *           kitchen, a shop, the doctor's…); else one picked from the card's number, so cards side by side differ.
 *   layout  picked from the card's number (a phone call when the title is about phoning), so neighbours differ.
 *   cast    two or three people, each built from the lesson's id: skin, hair style and colour, clothes, glasses,
 *           beard, earrings and face. The same lesson always has the same people.
 *   time    morning, sunset or night, for outdoor places.
 */
import type { Setting } from "@/content/roleplays-types";

export type CoverPlace = Setting | "kitchen" | "office" | "station" | "street" | "shop" | "bus" | "beach" | "rain" | "doctor" | "market";
export type Layout = "table" | "phone" | "trio" | "think" | "counter" | "close";
export type Face = "smile" | "laugh" | "surprised" | "worried" | "wink";
export type Cast = {
  skin: string;
  hair: "short" | "long" | "bun" | "curly" | "pony" | "bald" | "bob";
  hairColor: string;
  shirt: string;
  top: "plain" | "stripes" | "collar" | "hood";
  glasses: boolean;
  beard: boolean;
  earrings: boolean;
  face: Face;
};

export const PLACES: CoverPlace[] = ["cafe", "station", "kitchen", "park", "office", "street", "shop", "pub", "beach", "home", "doctor", "market", "bus", "party", "rain", "restaurant"];
export const LAYOUTS: Layout[] = ["table", "phone", "trio", "counter", "think", "close"];

/** Title words → place (both languages). First match wins. */
const RULES: [RegExp, CoverPlace][] = [
  [/\btren|train|estaci[oó]n|station|metro|\btube\b|andén|platform/i, "station"],
  [/autob[uú]s|\bbus\b/i, "bus"],
  [/m[eé]dic|doctor|cl[ií]nica|salud|health|farmac|pharmac|dolor|\bill\b/i, "doctor"],
  [/se me ha (ca[ií]do|roto|olvidado)|dropped|broke|cocin|kitchen|cook|receta|recipe|pass me|p[aá]same|[oó]rdenes|commands/i, "kitchen"],
  [/trabajo|\bwork|oficina|office|jefe|boss|email|correo|reuni[oó]n|meeting|cliente|client|admin|tr[aá]mite/i, "office"],
  [/tienda|\bshop|compr|\bbuy|precio|price|devolver|return it|refund/i, "shop"],
  [/mercado|market|fruta|fruit/i, "market"],
  [/playa|beach|verano|summer|vacacion|holiday|viaj|travel|trip/i, "beach"],
  [/lluev|llueve|rain|weather|el tiempo|fr[ií]o|\bcold\b/i, "rain"],
  [/fiesta|party|cumple|birthday|celebr/i, "party"],
  [/calle|street|direcci|directions|perdid|lost|camino|\bway\b/i, "street"],
  [/caf[eé]|coffee/i, "cafe"],
  [/\bbar\b|\bpub\b|cerveza|\bbeer|\bpint/i, "pub"],
  [/restaur|cena|dinner|camarero|waiter|men[uú]|order|pedir/i, "restaurant"],
  [/\bcasa\b|\bhome\b|piso|\bflat\b|vecino|neighbou?r/i, "home"],
  [/parque|\bpark\b|paseo|walk/i, "park"],
];
const PHONE = /tel[eé]fono|\bphone|llam|\bcall|m[oó]vil|mensaje|message|whatsapp/i;
const THINK = /opini|pienso|\bthink|creo que|decid|plan(es|s)?\b|\bif\b|\bsi\b|ojal|wish|imagin/i;

const SKIN = ["#f5d3b3", "#f2c9a0", "#e0ac7e", "#c68a5e", "#a87652", "#7a4e32"];
const HAIRC = ["#2f2a26", "#5b3a29", "#8b5a2b", "#1f2937", "#b45309", "#d6b370", "#9ca3af", "#7c2d12"];
const SHIRTS = ["#ef4444", "#3b82f6", "#10b981", "#f59e0b", "#8b5cf6", "#14b8a6", "#ec4899", "#f97316", "#0ea5e9", "#84cc16", "#e11d48", "#6366f1"];
const HAIRS: Cast["hair"][] = ["short", "long", "bun", "curly", "pony", "bald", "bob"];
const TOPS: Cast["top"][] = ["plain", "stripes", "collar", "hood"];
const FACES: Face[] = ["smile", "laugh", "surprised", "worried", "wink", "smile"];

/** A small stable hash (FNV-1a) of a string. */
export function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

/** Person k of a lesson: every trait from its own slice of the hash, so people in one picture don't match. */
export function person(id: string, k: number): Cast {
  const r = (salt: string, m: number) => hash(`${id}|${k}|${salt}`) % m;
  const hair = HAIRS[r("hair", HAIRS.length)]!;
  const short = hair === "short" || hair === "bald" || hair === "curly";
  return {
    skin: SKIN[r("skin", SKIN.length)]!,
    hair,
    hairColor: HAIRC[r("hc", HAIRC.length)]!,
    shirt: SHIRTS[r("shirt", SHIRTS.length)]!,
    top: TOPS[r("top", TOPS.length)]!,
    glasses: r("gl", 10) < 3,
    beard: short && r("beard", 10) < 4,
    earrings: !short && r("ear", 10) < 5,
    face: FACES[r("face", FACES.length)]!,
  };
}

export function coverLook(o: { id: string; n: number; setting?: Setting; title?: string }): {
  place: CoverPlace;
  layout: Layout;
  cast: Cast[];
  time: "day" | "dusk" | "night";
} {
  const t = o.title ?? "";
  const byTitle = RULES.find(([re]) => re.test(t))?.[1];
  const place: CoverPlace = o.title ? (byTitle ?? PLACES[(o.n * 5) % PLACES.length]!) : (o.setting ?? PLACES[(o.n * 5) % PLACES.length]!);
  const layout: Layout = PHONE.test(t) ? "phone" : THINK.test(t) && o.n % 2 === 0 ? "think" : LAYOUTS[o.n % LAYOUTS.length]!;
  const cast = [0, 1, 2].map((k) => person(o.id, k));
  // Two people side by side should never be the same shirt or hair.
  if (cast[1]!.shirt === cast[0]!.shirt)
    cast[1] = {
      ...cast[1]!,
      shirt: SHIRTS[(SHIRTS.indexOf(cast[0]!.shirt) + 5) % SHIRTS.length]!,
    };
  if (cast[1]!.hair === cast[0]!.hair)
    cast[1] = {
      ...cast[1]!,
      hair: HAIRS[(HAIRS.indexOf(cast[0]!.hair) + 3) % HAIRS.length]!,
    };
  const time = (["day", "dusk", "night"] as const)[(o.n * 2 + hash(o.id)) % 3]!;
  return { place, layout, cast, time };
}
