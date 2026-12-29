/**
 * The eight category covers: 4:3, 800 x 600, one grade. They are built from pictures already in public/images,
 * so the shop shows its real assortment. Sharp only crops, arranges and corrects tone; nothing is generated.
 * Run: npm run images:covers
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import type { SiteImage } from "../src/types";
import { GENERATED, readJson, ROOT, writeJson } from "./lib";

const W = 800, H = 600;
const PUBLIC = path.join(ROOT, "public/images");
interface Cover { id: string; alt: string; kind: SiteImage["kind"]; grade?: { brightness: number; saturation: number; lift: number }; build: () => Promise<Buffer> }

/** Crop given as fractions of the source: left, top, width. Height follows from 4:3. */
const crop = (file: string, left: number, top: number, width: number) => async () => {
  const img = sharp(path.join(PUBLIC, file));
  const m = await img.metadata();
  const w = Math.round(width * m.width), h = Math.min(Math.round((w * 3) / 4), m.height);
  return img.extract({ left: Math.round(left * m.width), top: Math.min(Math.round(top * m.height), m.height - h), width: w, height: h }).resize(W, H).png().toBuffer();
};

/** Slope of the studio backdrop in studio.ts. Dividing it out makes four pictures share one even backdrop. */
const slope = (x: number, y: number) => 1 - 0.055 * y - 0.03 * x;
async function decorations() {
  const names = ["ozdoba-bozonarodzeniowa-ozd4-1", "ozdoba-bozonarodzeniowa-ozd3-1", "ozdoba-walentynkowa-ozd8-1", "ozdoba-wielkanocna-ozd7-1"];
  const w = W / 2, h = H / 2, out = Buffer.alloc(W * H * 3);
  for (const [n, name] of names.entries()) {
    const tile = await sharp(path.join(PUBLIC, "products", `${name}.webp`)).resize(w, h, { fit: "cover" }).removeAlpha().raw().toBuffer();
    const left = (n % 2) * w, top = Math.floor(n / 2) * h;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) for (let c = 0; c < 3; c++)
      out[((top + y) * W + left + x) * 3 + c] = Math.min(255, Math.round((tile[(y * w + x) * 3 + c]! / slope(x / w, y / h)) * slope((left + x) / W, (top + y) / H)));
  }
  return sharp(out, { raw: { width: W, height: H, channels: 3 } }).png().toBuffer();
}

/** Packshot on white whose cut-off shadow fades out before the edge of the picture. */
async function pack(name: string, size: number) {
  const img = await sharp(path.join(PUBLIC, "technical", `${name}.webp`)).flatten({ background: "#fff" }).linear(1.04, 0).resize(size, size, { fit: "contain", background: "#fff" }).toBuffer({ resolveWithObject: true });
  const m = await sharp(path.join(PUBLIC, "technical", `${name}.webp`)).metadata();
  const iw = Math.round(size * Math.min(1, m.width / m.height)), ih = Math.round(size * Math.min(1, m.height / m.width)), x = (size - iw) / 2, y = (size - ih) / 2, e = size * 0.045;
  const keep = Buffer.from(`<svg width="${size}" height="${size}"><defs><filter id="f" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="${e / 2.2}"/></filter></defs><rect x="${x + e}" y="${y - e * 2}" width="${iw - 2 * e}" height="${ih + e}" fill="#fff" filter="url(#f)"/></svg>`);
  const faded = await sharp(img.data).ensureAlpha().composite([{ input: keep, blend: "dest-in" }]).png().toBuffer();
  return sharp(faded).flatten({ background: "#fff" }).png().toBuffer();
}

const COVERS: Cover[] = [
  { id: "kategoria-wewnetrzna", alt: "Hol z listwami ściennymi i gzymsem", kind: "photo", grade: { brightness: 1.08, saturation: 0.9, lift: 6 }, build: crop("original/hol-panele.webp", 0, 0.03, 1) },
  { id: "kategoria-elewacyjna", alt: "Biała willa z balkonem na kolumnach", kind: "photo", grade: { brightness: 1.03, saturation: 0.88, lift: 4 }, build: crop("original/willa-ogrod.webp", 0.06, 0.04, 0.84) },
  { id: "kategoria-deska", alt: "Deska elewacyjna w kolorze drewna w narożniku budynku", kind: "photo", grade: { brightness: 1.14, saturation: 0.88, lift: 6 }, build: crop("original/deska-naroznik.webp", 0.06, 0.04, 0.84) },
  { id: "kategoria-ksztaltki", alt: "Styropianowe kształtki z regularnymi nacięciami", kind: "photo", grade: { brightness: 1, saturation: 0.75, lift: 12 }, build: crop("original/ksztaltki-wzory.webp", 0.04, 0.08, 0.9) },
  { id: "kategoria-otuliny", alt: "Połówki otulin z grafitowego styropianu", kind: "photo", grade: { brightness: 1.12, saturation: 0.6, lift: 14 }, build: crop("original/otuliny-stos.webp", 0, 0, 1) },
  { id: "kategoria-postumenty", alt: "Postumenty okrągłe, prostokątne i ryflowane w kilku wysokościach", kind: "photo", grade: { brightness: 1.02, saturation: 0.8, lift: 10 }, build: crop("products/postument-prostokatny-5.webp", 0, 0.225, 1) },
  { id: "kategoria-ozdoby", alt: "Ozdoby ze styropianu: śnieżynka, choinka, serce i zając", kind: "render", build: decorations },
  { id: "kategoria-akcesoria", alt: "Klej do listew Adefix New i taśma odbijająca światło", kind: "photo", build: async () => {
    return sharp({ create: { width: W, height: H, channels: 3, background: "#ece8e1" } }).composite([{ input: await pack("klej-do-listew-adefix-new-1", 480), left: 60, top: 60, blend: "multiply" }, { input: await pack("tasma-odbijajaca-swiatlo-1", 290), left: 430, top: 215, blend: "multiply" }]).png().toBuffer();
  } },
];

export async function buildCategoryCovers(): Promise<Record<string, SiteImage & { owner: null }>> {
  const out: Record<string, SiteImage & { owner: null }> = {};
  fs.mkdirSync(path.join(PUBLIC, "categories"), { recursive: true });
  for (const c of COVERS) {
    let img = sharp(await c.build());
    // One look for all photographs: lifted blacks, calmer colour and the warm white of the studio backdrop.
    if (c.grade) img = sharp(await img.modulate({ brightness: c.grade.brightness, saturation: c.grade.saturation }).png().toBuffer()).linear([1, 0.99, 0.968].map((g) => (g * (250 - c.grade!.lift)) / 255), [c.grade.lift, c.grade.lift, c.grade.lift]);
    const src = `/images/categories/${c.id}.webp`;
    const info = await img.webp({ quality: 80, effort: 5 }).toFile(path.join(ROOT, "public", src));
    out[c.id] = { src, width: info.width, height: info.height, alt: c.alt, kind: c.kind, owner: null };
  }
  return out;
}
if (process.argv[1]?.includes("category-covers")) {
  const file = path.join(GENERATED, "images.json");
  writeJson(file, { ...readJson<Record<string, unknown>>(file), ...(await buildCategoryCovers()) });
  console.log(`${COVERS.length} category covers`);
}
