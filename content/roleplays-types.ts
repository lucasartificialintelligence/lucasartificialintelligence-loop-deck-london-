/** Roleplay types, shared by the roleplay lists and the per-hack scenes. */
export type Setting = "restaurant" | "cafe" | "pub" | "home" | "park" | "party";
export type RoleTurn = { /** Who says it: the waiter (default) or your companion. */ by?: "companion"; say: string; means: string; answers: string[]; keys?: string[]; whisper: string; curve?: boolean; /** The companion's gentle aside after the waiter's line (the language learnt). */ aside?: string };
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
