/** Writes public/make/thumbs/<id>.svg for every cut-and-make piece. Run: npx tsx scripts/gen-make-thumbs.ts */
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { PRINTABLES } from "../content/printables";
import { thumbSvg } from "../lib/make-thumb";

const dir = "public/make/thumbs";
mkdirSync(dir, { recursive: true });
const keep = new Set<string>();
for (const p of [...PRINTABLES.es, ...PRINTABLES.en]) {
  writeFileSync(`${dir}/${p.id}.svg`, thumbSvg(p));
  keep.add(`${p.id}.svg`);
}
for (const f of readdirSync(dir)) if (!keep.has(f)) rmSync(`${dir}/${f}`);
console.log(`${keep.size} thumbnails`);
