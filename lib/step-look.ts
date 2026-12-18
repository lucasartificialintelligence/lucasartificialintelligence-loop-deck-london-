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
  if (/lab-mle|esrs/.test(id)) return { setting: "cafe", icon: "☕" };
  if (/office|month|test/.test(id)) return { setting: "home", icon: "📋" };
  return { setting: "cafe", icon: "🎬" };
}
