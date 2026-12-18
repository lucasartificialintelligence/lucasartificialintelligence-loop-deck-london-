/** Steps that share a skill get their own twist on its picture (18 Dec: three identical covers in a row looked flat). */
export type Variant = "clock" | "speed" | "curve" | "three" | "no" | "wish" | "scales" | "turn" | "ladder" | "repair" | "interrupt" | "dial" | "blind" | "radar" | "audit" | "dialect" | "base";
export function variantOf(href: string): Variant {
  const h = href.split("?")[0]!;
  if (/hotseat/.test(h)) return "clock";
  if (/esrs|lab-mle/.test(h)) return "speed";
  if (/gauntlet/.test(h)) return "curve";
  if (/esa2|ena2/.test(h)) return "no";
  if (/esa3|ena3/.test(h)) return "wish";
  if (/esa4|ena4/.test(h)) return "scales";
  if (/pivot/.test(h)) return "turn";
  if (/ladder/.test(h)) return "ladder";
  if (/interrupt/.test(h)) return "interrupt";
  if (/tone/.test(h)) return "dial";
  if (/blind/.test(h)) return "blind";
  if (/radar/.test(h)) return "radar";
  if (/audit/.test(h)) return "audit";
  if (/dialects/.test(h)) return "dialect";
  if (/repair/.test(h)) return "repair";
  if (/esa1|ena1/.test(h)) return "three";
  return "base";
}
