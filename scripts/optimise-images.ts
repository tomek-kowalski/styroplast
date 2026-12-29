/**
 * Deterministic image processing with Sharp: crop, colour balance, resize, WebP. No generative AI is involved.
 * Reads data/image-manifest.json, writes public/images/** and src/data/generated/images.json.
 */
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import type { SiteImage } from "../src/types";
import type { ManifestEntry } from "./audit-images";
import { buildCategoryCovers } from "./category-covers";
import { buildGuideImages } from "./guide-images";
import { treat } from "./studio";
import { GENERATED, MANIFEST, pool, readJson, ROOT, writeJson } from "./lib";

type BadgeResult = { buffer: Buffer; method: string; retouch: boolean };

/**
 * Removes the "HIT!" badge without inventing geometry:
 * - badge clear of the product: painted over with the flat background colour;
 * - badge touching a moulding: cropped away, so the moulding simply runs out of the frame;
 * - badge touching any other object: left as is and reported for manual retouching.
 */
async function removeBadge(source: string): Promise<BadgeResult> {
  const buffer = await sharp(source).removeAlpha().png().toBuffer();
  const { data, info } = await sharp(buffer).raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const at = (x: number, y: number) => (y * w + x) * 3;
  let [x0, y0, x1, y1] = [w, h, 0, 0];
  for (let y = Math.floor(h * 0.4); y < h; y++) for (let x = Math.floor(w * 0.4); x < w; x++) {
    const i = at(x, y);
    if (data[i]! > 110 && data[i + 1]! < 70 && data[i + 2]! < 70 && data[i]! - data[i + 1]! > 60) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
  }
  x0 = Math.max(0, x0 - 6); y0 = Math.max(0, y0 - 6); x1 = Math.min(w - 1, x1 + 6); y1 = Math.min(h - 1, y1 + 6);
  const bg = at(4, 4);
  const background = { r: data[bg]!, g: data[bg + 1]!, b: data[bg + 2]! };
  const isProduct = (x: number, y: number) => data[at(x, y) + 1]! > background.g + 22;
  let touching = 0;
  for (let x = x0; x <= x1; x++) if (isProduct(x, y0)) touching++;
  for (let y = y0; y <= y1; y++) if (isProduct(x0, y)) touching++;
  if (touching === 0) {
    const patch = await sharp({ create: { width: x1 - x0 + 1, height: y1 - y0 + 1, channels: 3, background } }).png().toBuffer();
    return { buffer: await sharp(buffer).composite([{ input: patch, left: x0, top: y0 }]).png().toBuffer(), method: "HIT badge (clear of the product) covered with the flat background colour using Sharp", retouch: false };
  }
  if (/\/(WE|B|Z)\d+_big/.test(source)) return { buffer, method: "Unchanged: HIT badge overlaps the product, needs manual retouching or a new photograph", retouch: true };
  const top = 30, height = 400, width = x0, target = Math.round((height * 4) / 3);
  const cropped = await sharp(buffer).extract({ left: 0, top, width, height }).png().toBuffer();
  return { buffer: await sharp(cropped).extend({ left: Math.max(0, target - width), background }).png().toBuffer(), method: "Cropped with Sharp to exclude the HIT badge; background extended on the empty side, product geometry untouched", retouch: false };
}

async function main() {
  const manifest = readJson<ManifestEntry[]>(MANIFEST);
  const out: Record<string, SiteImage & { owner: string | null }> = {};
  // Approved AI edits have no other source than the file itself, so they are kept as they are.
  const editedList = path.join(ROOT, "data/edited-images.json");
  const edited = new Set(fs.existsSync(editedList) ? readJson<string[]>(editedList) : []);
  await pool(manifest, 6, async (m) => {
    if (edited.has(m.id) && fs.existsSync(path.join(ROOT, m.destination))) {
      const { width, height } = await sharp(path.join(ROOT, m.destination)).metadata();
      m.isAiVisualisation = true; m.status = "processed"; m.processingMethod = "AI image edit from the original render (Codex); shape compared with the original";
      out[m.id] = { src: m.destination.replace(/^public/, ""), width, height, alt: m.alt, kind: m.kind, owner: m.owner };
      return;
    }
    let input: Buffer | string = m.originalPath;
    if (m.coverBadge) {
      const badge = await removeBadge(m.originalPath);
      input = badge.buffer;
      m.processingMethod = badge.method;
      if (badge.retouch) m.note = "HIT badge overlaps the product. Queue for retouching.";
    }
    let img = sharp(input).rotate();
    if (m.crop) img = img.extract(m.crop);
    if (m.tone === "neutralise") img = img.recomb([[0.93, 0, 0], [0, 1.0, 0], [0, 0, 1.09]]).modulate({ saturation: 0.72, brightness: 1.04 });
    if (m.tone === "lift") img = img.modulate({ brightness: 1.08 });
    // Only empty white margins are removed from technical drawings; the drawing itself is untouched.
    if (m.kind === "drawing") img = sharp(await img.flatten({ background: "#fff" }).png().toBuffer()).trim({ background: "#fff", threshold: 14 });
    const dest = path.join(ROOT, m.destination);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    img = img.resize({ width: m.maxWidth, withoutEnlargement: true });
    if (m.owner && m.kind === "render" && m.category === "product") {
      const done = await treat(await img.png().toBuffer());
      m.studio = done.treatment;
      img = sharp(done.buffer);
    }
    const info = await img.webp({ quality: m.kind === "drawing" ? 90 : 80, effort: 4 }).toFile(dest);
    m.status = m.aiPrompt ? "awaiting-ai-approval" : "processed";
    out[m.id] = { src: m.destination.replace(/^public/, ""), width: info.width, height: info.height, alt: m.alt, kind: m.kind, owner: m.owner };
  });
  // Some products share one source picture. Keep a single file and point every entry at it.
  const firstByFile = new Set<string>();
  const firstByHash = new Map<string, ManifestEntry>();
  let bytes = 0;
  for (const m of manifest) {
    if (firstByFile.has(m.destination)) continue; // Already shared by an earlier run.
    firstByFile.add(m.destination);
    const file = path.join(ROOT, m.destination);
    const data = fs.readFileSync(file);
    const hash = createHash("sha256").update(data).digest("hex");
    const first = firstByHash.get(hash);
    if (!first) { firstByHash.set(hash, m); bytes += data.length; continue; }
    fs.rmSync(file);
    m.destination = first.destination;
    out[m.id]!.src = out[first.id]!.src;
  }
  writeJson(MANIFEST, manifest, true);
  writeJson(path.join(GENERATED, "images.json"), { ...Object.fromEntries(manifest.map((m) => [m.id, out[m.id]])), ...(await buildCategoryCovers()), ...(await buildGuideImages()) });
  console.log(`${manifest.length} images in ${firstByHash.size} files, ${(bytes / 1e6).toFixed(1)} MB`);
}
await main();
