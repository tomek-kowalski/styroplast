/**
 * Category covers for ranges that have no single picture showing the assortment.
 * Sharp only arranges the client's own product pictures side by side; no product is redrawn or generated.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import type { SiteImage } from "../src/types";
import { ROOT, WP_UPLOADS } from "./lib";

const W = 800, H = 600;
type Placed = { source: string; left: number; top: number; width: number; height: number };
interface Cover { id: string; alt: string; kind: SiteImage["kind"]; build: () => Promise<Buffer> }

/** Product renders share one flat background, so they join without visible seams. */
async function onGraphite(items: Placed[]) {
  const { data } = await sharp(WP_UPLOADS + items[0]!.source).removeAlpha().extract({ left: 4, top: 4, width: 1, height: 1 }).raw().toBuffer({ resolveWithObject: true });
  const background = { r: data[0]!, g: data[1]!, b: data[2]! };
  const layers = await Promise.all(items.map(async ({ source, left, top, width, height }) => ({
    input: await sharp(await sharp(WP_UPLOADS + source).removeAlpha().trim({ background, threshold: 24 }).png().toBuffer()).resize(width, height, { fit: "contain", background }).png().toBuffer(), left, top,
  })));
  return sharp({ create: { width: W, height: H, channels: 3, background } }).composite(layers).png().toBuffer();
}

/** Packshots on white: multiplied onto the site's plaster colour, so their real shadows stay. */
async function onPlaster(items: Placed[]) {
  const layers = await Promise.all(items.map(async ({ source, left, top, width, height }) => ({
    input: await sharp(WP_UPLOADS + source).flatten({ background: "#fff" }).resize(width, height, { fit: "contain", background: "#fff" }).png().toBuffer(), left, top, blend: "multiply" as const,
  })));
  return sharp({ create: { width: W, height: H, channels: 3, background: "#e4e6e5" } }).composite(layers).png().toBuffer();
}

const COVERS: Cover[] = [
  {
    id: "kategoria-postumenty", alt: "Postumenty okrągłe, prostokątne i ryflowane w kilku wysokościach", kind: "photo",
    build: () => sharp(`${WP_UPLOADS}2025/05/IMG_6289-1.webp`).extract({ left: 0, top: 462, width: 1536, height: 1152 }).resize(W, H).png().toBuffer(),
  },
  {
    id: "kategoria-ozdoby", alt: "Ozdoby ze styropianu: śnieżynka, choinka, serce i zając", kind: "render",
    build: () => onGraphite([
      { source: "2023/03/OZD4_big.webp", left: 50, top: 60, width: 330, height: 235 },
      { source: "2023/03/OZD3_big.webp", left: 420, top: 60, width: 330, height: 235 },
      { source: "2023/03/OZD8_big.webp", left: 50, top: 315, width: 330, height: 235 },
      { source: "2023/03/OZD7_big.webp", left: 420, top: 315, width: 330, height: 235 },
    ]),
  },
  {
    id: "kategoria-akcesoria", alt: "Klej do listew Adefix New i taśma odbijająca światło", kind: "photo",
    build: () => onPlaster([
      { source: "2023/03/klej-do-listew-adefix-new-310-ml.jpg", left: 0, top: 0, width: 600, height: 600 },
      { source: "2023/03/tasma_odbijajaca_swiatlo.jpg", left: 300, top: 110, width: 500, height: 490 },
    ]),
  },
];

export async function buildCategoryCovers(): Promise<Record<string, SiteImage & { owner: null }>> {
  const out: Record<string, SiteImage & { owner: null }> = {};
  fs.mkdirSync(path.join(ROOT, "public/images/categories"), { recursive: true });
  for (const c of COVERS) {
    const src = `/images/categories/${c.id}.webp`;
    const info = await sharp(await c.build()).webp({ quality: 82, effort: 5 }).toFile(path.join(ROOT, "public", src));
    out[c.id] = { src, width: info.width, height: info.height, alt: c.alt, kind: c.kind, owner: null };
  }
  return out;
}
