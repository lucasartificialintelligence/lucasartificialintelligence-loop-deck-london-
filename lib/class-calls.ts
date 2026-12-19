/** The calls a teacher can set (19 Dec): every hack's 1-minute call, with its short title. Server side (content is big). */
import { EXTENSIONS } from "@/content/roleplays";

export type CallItem = { hack: string; lang: "en" | "es"; title: string };
export const classCalls = (): CallItem[] => EXTENSIONS.filter((r) => r.hack).map((r) => ({ hack: r.hack!, lang: r.lang, title: r.title.replace(/^(In scene|En escena): /, "") }));
