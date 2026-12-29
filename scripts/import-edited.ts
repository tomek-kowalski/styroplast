/**
 * Brings product pictures edited by an AI image model into the shop. Usage: tsx scripts/import-edited.ts <list.json>
 * The list holds { id, file } pairs that a person has already compared with the original for shape.
 * Ids are remembered in data/edited-images.json, so images:build keeps these files.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import type { SiteImage } from "../src/types";
import type { ManifestEntry } from "./audit-images";
import { GENERATED, MANIFEST, pool, readJson, ROOT, writeJson } from "./lib";

const LIST = path.join(ROOT, "data/edited-images.json");
const BACKDROP = [238, 234, 227]; // Studio backdrop in studio.ts.
const manifest = readJson<ManifestEntry[]>(MANIFEST);
const images = readJson<Record<string, SiteImage>>(path.join(GENERATED, "images.json"));
const edited = new Set(fs.existsSync(LIST) ? readJson<string[]>(LIST) : []);
await pool(readJson<{ id: string; file: string }[]>(process.argv[2]!), 4, async ({ id, file }) => {
  const entry = manifest.find((m) => m.id === id);
  if (!entry) throw new Error(`Unknown image: ${id}`);
  const base = await sharp(file).flatten({ background: "#fff" }).resize(800, 600, { fit: "cover" }).toColourspace("srgb").png().toBuffer();
  const corner = async (left: number) => (await sharp(await sharp(base).extract({ left, top: 8, width: 60, height: 40 }).png().toBuffer()).stats()).channels.map((c) => c.mean);
  const [a, b] = await Promise.all([corner(8), corner(732)]);
  // One backdrop tone across the catalogue; a gentle gain per channel, never more than 6%.
  const gain = BACKDROP.map((v, c) => Math.min(1.06, Math.max(0.94, v / Math.max(a[c]!, b[c]!))));
  // The product is neutral, the backdrop warm: only warm pixels are toned, so white foam stays white.
  const { data, info: size } = await sharp(base).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const n = size.width * size.height, warmth = Buffer.alloc(n), warm = Math.max(4, (a[0]! + b[0]! - a[2]! - b[2]!) / 2);
  for (let i = 0; i < n; i++) warmth[i] = Math.round(255 * Math.min(1, Math.max(0, (data[i * 3]! - data[i * 3 + 2]!) / warm)));
  const weight = await sharp(warmth, { raw: { width: size.width, height: size.height, channels: 1 } }).blur(2.5).extractChannel(0).raw().toBuffer();
  for (let i = 0; i < n; i++) for (let c = 0; c < 3; c++) { const w = weight[i]! / 255; data[i * 3 + c] = Math.min(255, Math.round(data[i * 3 + c]! * (gain[c]! * w + 1.03 * (1 - w)))); }
  const info = await sharp(data, { raw: { width: size.width, height: size.height, channels: 3 } }).webp({ quality: 84, effort: 5 }).toFile(path.join(ROOT, entry.destination));
  for (const m of manifest.filter((x) => x.destination === entry.destination)) {
    edited.add(m.id);
    m.processingMethod = "AI image edit from the original render (Codex); shape compared with the original";
    m.isAiVisualisation = true; m.status = "processed";
    images[m.id] = { ...images[m.id]!, width: info.width, height: info.height };
  }
});
writeJson(LIST, [...edited].sort(), true);
writeJson(MANIFEST, manifest, true);
writeJson(path.join(GENERATED, "images.json"), images);
console.log(`${edited.size} edited pictures in the catalogue`);
