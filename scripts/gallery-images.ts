/**
 * Gallery photographs from styroplast.pl/galeria/. Reads data/gallery-sources.json and the WordPress library (read only),
 * writes public/images/gallery/** and src/data/generated/gallery.json. Resized and re-encoded with Sharp, nothing else.
 * Left out on purpose: photographs of church and school events that show crowds and children, not products.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { GENERATED, pool, readJson, ROOT, WP_UPLOADS, writeJson } from "./lib";

const sections = readJson<Record<string, { source: string; group: string }[]>>(path.join(ROOT, "data/gallery-sources.json"));
const out: Record<string, { src: string; width: number; height: number; group: string }[]> = {};
const dir = path.join(ROOT, "public/images/gallery");
fs.rmSync(dir, { recursive: true, force: true });
fs.mkdirSync(dir, { recursive: true });
let bytes = 0, files = 0;
for (const [slug, list] of Object.entries(sections)) {
  const rows: (typeof out)[string] = [];
  await pool(list, 6, async ({ source, group }, i) => {
    const src = `/images/gallery/${slug}-${String(i + 1).padStart(3, "0")}.webp`;
    const info = await sharp(WP_UPLOADS + source).rotate().resize({ width: 960, height: 960, fit: "inside", withoutEnlargement: true }).webp({ quality: 72, effort: 5 }).toFile(path.join(ROOT, "public", src));
    rows[i] = { src, width: info.width, height: info.height, group };
    bytes += info.size; files++;
  });
  out[slug] = rows;
}
writeJson(path.join(GENERATED, "gallery.json"), out);
console.log(`${files} photographs, ${(bytes / 1e6).toFixed(1)} MB`);
