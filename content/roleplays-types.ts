/** Roleplay types, shared by the roleplay lists and the per-hack scenes. */
export type Setting = "restaurant" | "cafe" | "pub" | "home" | "park" | "party";
/** Three ways to handle a curveball (17 Dec): polite and patient, direct and firm, or casual with a mate. The other
 *  person answers each one differently (`reply`). */
export type ToneOption = { tone: "polite" | "firm" | "casual"; say: string; means: string; reply: string };
export type RoleTurn = { /** Ways to handle this curveball, each with its own reaction. */ tones?: ToneOption[]; /** Someone cuts in, or asks you to take the floor back (17 Dec: interruption mode). */ cutin?: boolean; /** Who says it: the waiter (default) or your companion. */ by?: "companion"; say: string; means: string; answers: string[]; keys?: string[]; whisper: string; curve?: boolean; /** The companion's gentle aside after the waiter's line (the language learnt). */ aside?: string; /** Branching (19 Dec): one reaction per answer, same order as `answers` (content/branches.ts). */ reacts?: (string | { r: string; then?: string })[] };
export type RolePlay = {
  id: string;
  /** A scene extension of one hack: its toolkit comes from the hack's formula card. */
  hack?: string;
  lang: "en" | "es";
  ui: "en" | "es";
  title: string;
  goal: string;
  where: string;
  /** Where the scene happens (drawn by the scene): the restaurant by default. */
  setting?: Setting;
  minutes: number;
  icon: string;
  toolkit: { say: string; means: string }[];
  turns: RoleTurn[];
  bye: string;
};
