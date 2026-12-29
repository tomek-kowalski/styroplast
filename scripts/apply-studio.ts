/** Applies the studio treatment to product renders already in public/images. Each picture is treated once; the manifest records it. */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import type { ManifestEntry } from "./audit-images";
import { MANIFEST, pool, readJson, ROOT, writeJson } from "./lib";
import { treat } from "./studio";

const manifest = readJson<ManifestEntry[]>(MANIFEST);
const byFile = Map.groupBy(manifest.filter((m) => m.owner && m.kind === "render" && m.category === "product" && !m.studio), (m) => m.destination);
const count = { studio: 0, daylight: 0 };
await pool([...byFile], 6, async ([destination, entries]) => {
  const file = path.join(ROOT, destination);
  const { buffer, treatment } = await treat(fs.readFileSync(file));
  await sharp(buffer).webp({ quality: 82, effort: 5 }).toFile(file);
  for (const m of entries) m.studio = treatment;
  count[treatment]++;
});
writeJson(MANIFEST, manifest, true);
console.log(count);
