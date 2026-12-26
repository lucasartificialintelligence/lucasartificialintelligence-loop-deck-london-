/**
 * Every named character's sex, so their voice always matches who they are (26 Dec, #18: the owner, "I don't want to hear
 * the man's voice" for a woman teacher). Films, podcasts, storybooks and the teachers. Invented names only.
 */
export const SEX_OF: Record<string, "f" | "m"> = {
  // Films
  Lucía: "f", Tom: "m", Priya: "f", Diego: "m", Carmen: "f", Ben: "m", Paco: "m", Sam: "m", Emma: "f", Ollie: "m", Sofía: "f", Mateo: "m", Grace: "f", Marta: "f",
  // Podcasts
  Dani: "m",
  // Storybooks (the narrator reads in a woman's voice)
  Nina: "f", Grandad: "m",
  // Teachers
  Ellie: "f",
};
export const sexOf = (name: string | undefined): "f" | "m" | undefined => (name ? SEX_OF[name] : undefined);
