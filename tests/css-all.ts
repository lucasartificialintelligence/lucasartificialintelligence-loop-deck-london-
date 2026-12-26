/** All the site's CSS, wherever it lives (26 Dec, #44 split feature styles out of app/globals.css). */
import { readFileSync, readdirSync } from "node:fs";
export const allCss = () => [readFileSync("app/globals.css", "utf8"), ...readdirSync("styles").filter((f) => f.endsWith(".css")).map((f) => readFileSync(`styles/${f}`, "utf8"))].join("\n");
