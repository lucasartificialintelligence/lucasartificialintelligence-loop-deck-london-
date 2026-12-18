/**
 * The picture for a step on the path (18 Dec, the owner: "the same for here as well, for the intermediates"): where
 * the step's scene happens and its hack's icon, so each step can show an animated scene cover.
 */
import { EXTENSIONS, ROLEPLAYS } from "@/content/roleplays";
import type { Setting } from "@/content/roleplays-types";
import { tipLook } from "./tip-look";

export type StepLook = { setting: Setting; icon: string };

export function stepLook(href: string): StepLook {
  const id = href.split("?")[0]!.split("/").pop() ?? "";
  if (href.startsWith("/roleplay/")) {
    const r = [...ROLEPLAYS, ...EXTENSIONS].find((x) => x.id === id);
    const icon = r?.hack ? (tipLook(r.hack)?.icon ?? r.icon) : id.startsWith("gauntlet") ? "⚡" : (r?.icon ?? "🍽️");
    return { setting: r?.setting ?? (id.startsWith("gauntlet") ? "cafe" : "restaurant"), icon };
  }
  const scene = EXTENSIONS.find((x) => x.hack === id);
  const look = tipLook(id);
  if (scene || look) return { setting: scene?.setting ?? "cafe", icon: look?.icon ?? scene?.icon ?? "🎬" };
  // The C1–C2 path (18 Dec).
  const adv: Record<string, StepLook> = {
    hotseat: { setting: "party", icon: "⏱️" },
    briefing: { setting: "home", icon: "📨" },
    pivot: { setting: "pub", icon: "↪️" },
    ladder: { setting: "home", icon: "🪜" },
    interrupt: { setting: "party", icon: "✋" },
    tone: { setting: "home", icon: "🎚️" },
    blind: { setting: "cafe", icon: "🙊" },
    radar: { setting: "party", icon: "📡" },
    audit: { setting: "home", icon: "🧾" },
    dialects: { setting: "park", icon: "🌍" },
    repair: { setting: "cafe", icon: "🩹" },
    esa1: { setting: "home", icon: "🎭" },
    ena1: { setting: "home", icon: "🎭" },
    esa2: { setting: "cafe", icon: "🙅" },
    ena2: { setting: "cafe", icon: "🙅" },
    esa3: { setting: "park", icon: "🌠" },
    ena3: { setting: "park", icon: "🌠" },
    esa4: { setting: "pub", icon: "⚖️" },
    ena4: { setting: "pub", icon: "⚖️" },
    practice: { setting: "home", icon: "🎯" },
    "3": { setting: "home", icon: "👄" },
    es03: { setting: "party", icon: "💬" },
    es02: { setting: "home", icon: "🏠" },
    "lab-reply": { setting: "pub", icon: "⚡" },
    "lab-blackout": { setting: "cafe", icon: "🌀" },
    "boss-th": { setting: "home", icon: "👅" },
  };
  if (adv[id]) return adv[id]!;
  if (/lab-mle|esrs/.test(id)) return { setting: "cafe", icon: "☕" };
  if (/office|month|test/.test(id)) return { setting: "home", icon: "📋" };
  return { setting: "cafe", icon: "🎬" };
}
