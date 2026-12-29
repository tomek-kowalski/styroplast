/**
 * Category pictures, 4:3, 800 x 600. Two are the client's own photographs, cropped here; the others are photographs
 * generated with Codex from the real products and approved by the owner. Those exist only as files and are never rebuilt.
 * Run: npm run images:covers
 */
import path from "node:path";
import sharp from "sharp";
import type { SiteImage } from "../src/types";
import { GENERATED, readJson, ROOT, writeJson } from "./lib";

const DIR = path.join(ROOT, "public/images");
type Crop = { file: string; left: number; top: number; width: number; brightness: number; saturation: number; lift: number };
const COVERS: { id: string; alt: string; crop?: Crop }[] = [
  { id: "kategoria-elewacyjna", alt: "Biała willa z balkonem na kolumnach", crop: { file: "original/willa-ogrod.webp", left: 0.06, top: 0.04, width: 0.84, brightness: 1.03, saturation: 0.88, lift: 4 } },
  { id: "kategoria-otuliny", alt: "Połówki otulin z grafitowego styropianu", crop: { file: "original/otuliny-stos.webp", left: 0, top: 0, width: 1, brightness: 1.12, saturation: 0.6, lift: 14 } },
  { id: "kategoria-wewnetrzna", alt: "Jasny salon z gzymsem sufitowym i ramami z listew ściennych" },
  { id: "kategoria-deska", alt: "Deska elewacyjna w kolorze drewna pod okapem domu" },
  { id: "kategoria-ksztaltki", alt: "Styropianowe kształtki z równymi nacięciami" },
  { id: "kategoria-postumenty", alt: "Postumenty okrągłe i prostokątne w jasnej galerii" },
  { id: "kategoria-ozdoby", alt: "Śnieżynka, choinka, serce i zając ze styropianu" },
  { id: "kategoria-akcesoria", alt: "Klej do listew Adefix i taśma odbijająca światło" },
  { id: "kategoria-listwy-przysufitowe", alt: "Listwa przysufitowa w narożniku pokoju" },
  { id: "kategoria-led-sufit", alt: "Listwa z ukrytą taśmą LED oświetlającą sufit" },
  { id: "kategoria-led-sciana", alt: "Listwa z ukrytą taśmą LED oświetlającą ścianę" },
  { id: "kategoria-listwy-karniszowe", alt: "Listwa maskująca karnisz nad lnianą zasłoną" },
  { id: "kategoria-listwy-mdf", alt: "Biała listwa przypodłogowa przy dębowej podłodze" },
  { id: "kategoria-pilastry", alt: "Drzwi wejściowe między dwoma pilastrami" },
  { id: "kategoria-zestawy-pilastrow", alt: "Pilaster z bazą, trzonem i głowicą na elewacji" },
  { id: "kategoria-bazy-pilastrow", alt: "Baza pilastra na kamiennym cokole" },
  { id: "kategoria-glowice-pilastrow", alt: "Głowica pilastra pod gzymsem" },
  { id: "kategoria-trzony-pilastrow", alt: "Ryflowane trzony pilastrów na elewacji" },
  { id: "kategoria-bazy-kolumn", alt: "Baza kolumny na tarasie" },
  { id: "kategoria-glowice-kolumn", alt: "Głowica kolumny podpierająca balkon" },
  { id: "kategoria-podokienniki", alt: "Profil podokienny pod parapetem" },
  { id: "kategoria-wsporniki", alt: "Rząd ozdobnych wsporników pod balkonem" },
  { id: "kategoria-litery", alt: "Litery A, B i C ze styropianu" },
  { id: "kategoria-komunijne", alt: "Gołąb, kielich i krzyż ze styropianu" },
  { id: "kategoria-wielkanocne", alt: "Zając, kaczka i bocian ze styropianu" },
  { id: "kategoria-bozonarodzeniowe", alt: "Gwiazda, choinka, śnieżynka i bałwan ze styropianu" },
  { id: "kategoria-walentynki", alt: "Dwa serca ze styropianu" },
];

async function photograph(c: Crop) {
  const img = sharp(path.join(DIR, c.file));
  const m = await img.metadata();
  const w = Math.round(c.width * m.width), h = Math.min(Math.round((w * 3) / 4), m.height);
  const base = await img.extract({ left: Math.round(c.left * m.width), top: Math.min(Math.round(c.top * m.height), m.height - h), width: w, height: h }).resize(800, 600).png().toBuffer();
  const toned = await sharp(base).modulate({ brightness: c.brightness, saturation: c.saturation }).png().toBuffer();
  return sharp(toned).linear([1, 0.99, 0.968].map((g) => (g * (250 - c.lift)) / 255), [c.lift, c.lift, c.lift]);
}

export async function buildCategoryCovers(): Promise<Record<string, SiteImage & { owner: null }>> {
  const out: Record<string, SiteImage & { owner: null }> = {};
  for (const c of COVERS) {
    const src = `/images/categories/${c.id}.webp`, file = path.join(ROOT, "public", src);
    if (c.crop) await (await photograph(c.crop)).webp({ quality: 80, effort: 5 }).toFile(file);
    const { width, height } = await sharp(file).metadata();
    out[c.id] = { src, width, height, alt: c.alt, kind: "photo", owner: null };
  }
  return out;
}
if (process.argv[1]?.includes("category-covers")) {
  const file = path.join(GENERATED, "images.json");
  writeJson(file, { ...readJson<Record<string, unknown>>(file), ...(await buildCategoryCovers()) });
  console.log(`${COVERS.length} category pictures`);
}
