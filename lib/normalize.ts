/**
 * Making a transcript and a target comparable before scoring, so nobody loses points for what speech recognition
 * writes differently from the script:
 *
 *   contractions   I'm = I am, it's = it is, can't = cannot, I've = I have, won't = will not…
 *   London forms   gonna = going to, wanna = want to, gotta = got to, hafta = have to, innit = isn't it, 'cos = because
 *   numbers        25 = twenty five, £2.50 = two pound fifty, 99p = ninety nine p, 7:30 = seven thirty
 *   spelling       color = colour, practice = practise, favorite = favourite, center = centre…
 *
 * Applied to both sides, so a full form is never marked down and a London form is never marked wrong. Whether the
 * London form was actually used is decided separately, on the raw words (lib/score.ts).
 */

const ONES = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
const TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];

/** 0–9999 in words; years like 1990 and 2019 the way they're said ("nineteen ninety", "twenty nineteen"). */
export function numberWords(n: number): string {
  if (!Number.isFinite(n) || n < 0 || n > 9999 || !Number.isInteger(n)) return String(n);
  if (n < 20) return ONES[n]!;
  if (n < 100) return `${TENS[Math.floor(n / 10)]}${n % 10 ? ` ${ONES[n % 10]}` : ""}`;
  if (n >= 1100 && n < 2000 && n % 100 !== 0) return `${numberWords(Math.floor(n / 100))} ${n % 100 < 10 ? `oh ${ONES[n % 100]}` : numberWords(n % 100)}`;
  if (n >= 2010 && n < 2100) return `twenty ${numberWords(n % 100)}`;
  if (n < 1000) return `${ONES[Math.floor(n / 100)]} hundred${n % 100 ? ` and ${numberWords(n % 100)}` : ""}`;
  return `${numberWords(Math.floor(n / 1000))} thousand${n % 1000 ? ` ${n % 1000 < 100 ? "and " : ""}${numberWords(n % 1000)}` : ""}`;
}

const CONTRACTIONS: [RegExp, string][] = [
  [/\bcan't\b/g, "cannot"],
  [/\bcan not\b/g, "cannot"],
  [/\bwon't\b/g, "will not"],
  [/\bshan't\b/g, "shall not"],
  [/\bain't\b/g, "is not"],
  [/\b(\w+)n't\b/g, "$1 not"],
  [/\bi'm\b/g, "i am"],
  [/\b(you|we|they)'re\b/g, "$1 are"],
  [/\b(i|you|we|they)'ve\b/g, "$1 have"],
  [/\b(i|you|we|they|he|she|it)'ll\b/g, "$1 will"],
  [/\b(i|you|we|they|he|she)'d\b/g, "$1 would"],
  [/\b(it|that|there|what|where|who|he|she|here)'s\b/g, "$1 is"],
  [/\blet's\b/g, "let us"],
];
const LONDON: [RegExp, string][] = [
  [/\bgonna\b/g, "going to"],
  [/\bwanna\b/g, "want to"],
  [/\bgotta\b/g, "got to"],
  [/\bhafta\b/g, "have to"],
  [/\bgimme\b/g, "give me"],
  [/\blemme\b/g, "let me"],
  [/\bdunno\b/g, "do not know"],
  [/\binnit\b/g, "is not it"],
  [/\b'?cos\b/g, "because"],
  [/\bcuz\b/g, "because"],
  [/\bya\b/g, "you"],
  [/\bd'you\b/g, "do you"],
];
const SPELLING: [RegExp, string][] = [
  [/\bcolor(s?)\b/g, "colour$1"],
  [/\bfavorite(s?)\b/g, "favourite$1"],
  [/\bcenter(s?)\b/g, "centre$1"],
  [/\btheater(s?)\b/g, "theatre$1"],
  [/\bneighbor(s?)\b/g, "neighbour$1"],
  [/\bhonor\b/g, "honour"],
  [/\borganize(d?)\b/g, "organise$1"],
  [/\brealize(d?)\b/g, "realise$1"],
  [/\bapologize\b/g, "apologise"],
  [/\bpractice\b/g, "practise"],
  [/\btraveling\b/g, "travelling"],
  [/\bcanceled\b/g, "cancelled"],
  [/\bmom\b/g, "mum"],
  [/\bokay\b/g, "ok"],
];

/** Lower case, numbers and prices in words, contractions and London forms expanded, UK spelling. */
export function canonical(text: string): string {
  let s = ` ${text.toLowerCase().replace(/[’‘`]/g, "'")} `;
  // Prices and times before the general punctuation goes.
  s = s.replace(/£\s?(\d+)\.(\d{2})/g, (_, a: string, b: string) => ` ${numberWords(+a)} pound ${+b ? numberWords(+b) : ""} `);
  s = s.replace(/£\s?(\d+)/g, (_, a: string) => ` ${numberWords(+a)} pound `);
  s = s.replace(/\b(\d+)p\b/g, (_, a: string) => ` ${numberWords(+a)} p `);
  s = s.replace(/\b(\d{1,2}):(\d{2})\b/g, (_, h: string, m: string) => ` ${numberWords(+h)} ${+m === 0 ? "" : +m < 10 ? `oh ${numberWords(+m)}` : numberWords(+m)} `);
  s = s.replace(/\b(\d+)\.(\d{2})\b/g, (_, a: string, b: string) => ` ${numberWords(+a)} ${numberWords(+b)} `);
  s = s.replace(/\b(\d+)(st|nd|rd|th)\b/g, (_, a: string) => ` ${numberWords(+a)} `);
  s = s.replace(/\b\d+\b/g, (a) => ` ${numberWords(+a)} `);
  s = s.replace(/\bpounds\b/g, "pound");
  s = s.replace(/-/g, " ");
  for (const [re, to] of [...CONTRACTIONS, ...LONDON, ...SPELLING]) s = s.replace(re, to);
  return s
    .replace(/[^a-z0-9' ]+/g, " ")
    .replace(/'/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** The London forms a raw transcript actually used (for the street bonus). */
export const LONDON_FORM = /\b(gonna|wanna|gotta|hafta|innit|gimme|lemme|dunno|cos|ya)\b/i;
