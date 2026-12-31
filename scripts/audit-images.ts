/**
 * Selects the images the redesign needs, inspects each source file and writes data/image-manifest.json.
 * Reads the WordPress media library only; nothing there is written.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import type { ImageKind } from "../src/types";
import { CURATED, type ImageCategory } from "./curated-images";
import { GENERATED, MANIFEST, pool, readJson, SOURCE_URL, WP_UPLOADS, writeJson, ROOT } from "./lib";

export interface ManifestEntry {
  id: string;
  originalPath: string;
  originalUrl: string;
  category: ImageCategory;
  currentDimensions: { width: number; height: number };
  destination: string;
  aspectRatio: string;
  processingMethod: string;
  /** Pixel crop applied by Sharp. */
  crop: { left: number; top: number; width: number; height: number } | null;
  tone: "neutralise" | "lift" | null;
  coverBadge: boolean;
  maxWidth: number;
  aiPrompt: string | null;
  status: "pending" | "processed" | "awaiting-ai-approval";
  nature: "photograph" | "product-render" | "technical-drawing" | "editorial-unverified";
  isAiVisualisation: boolean | "unknown";
  kind: ImageKind;
  alt: string;
  owner: string | null;
  note: string | null;
  /** Light catalogue treatment applied by studio.ts: flat render on a studio backdrop, or a room render relit. */
  studio?: "studio" | "daylight";
}

const PRODUCT_PROMPT = "Create a professional studio product photograph from the supplied reference. Preserve the exact product geometry, profile, cross-section and material. Use a neutral background, soft directional studio lighting, realistic contact shadows and accurate EPS/XPS surface texture. Do not introduce additional product details or alter the shape.";
const interiorSeries = /\/(LW|LG|LD|LK|LM|WL|DD)\d+(-\d+)?_styroplast/;

/** Mean brightness of the four corners, plus share of the saturated red used by the "HIT!" badge. */
async function inspect(file: string) {
  const { data, info } = await sharp(file).flatten({ background: "#fff" }).resize(160, 120, { fit: "fill" }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const px = (x: number, y: number) => { const i = (y * info.width + x) * 3; return [data[i]!, data[i + 1]!, data[i + 2]!] as const; };
  const corners = [px(3, 3), px(156, 3), px(3, 116), px(156, 116)];
  const white = corners.every((c) => Math.min(...c) > 238);
  let red = 0;
  for (let y = 70; y < 120; y++) for (let x = 90; x < 160; x++) { const [r, g, b] = px(x, y); if (r > 150 && g < 60 && b < 60) red++; }
  return { white, badge: red > 120 };
}

const ratio = (w: number, h: number) => { const r = w / h; const known: [string, number][] = [["1:1", 1], ["4:3", 4 / 3], ["3:2", 1.5], ["16:9", 16 / 9], ["3:4", 0.75], ["2:3", 2 / 3]]; return known.find(([, v]) => Math.abs(v - r) < 0.03)?.[0] ?? r.toFixed(2); };

async function entry(id: string, source: string, base: Pick<ManifestEntry, "category" | "alt"> & Partial<ManifestEntry>, dir: string, cropF?: [number, number, number, number]): Promise<ManifestEntry> {
  const file = WP_UPLOADS + source;
  if (!fs.existsSync(file)) throw new Error(`Missing source: ${source}`);
  const { width = 0, height = 0 } = await sharp(file).metadata();
  const crop = cropF ? { left: Math.round(cropF[0] * width), top: Math.round(cropF[1] * height), width: Math.floor(cropF[2] * width), height: Math.floor(cropF[3] * height) } : null;
  return {
    id, originalPath: file, originalUrl: `${SOURCE_URL}/wp-content/uploads/${source}`, currentDimensions: { width, height },
    // New studio photographs use a -foto name (-foto2 when corrected), so image caches cannot serve the earlier picture.
    destination: ["-foto2", "-foto"].map((s) => `public/images/${dir}/${id}${s}.webp`).find((f) => fs.existsSync(path.join(ROOT, f))) ?? `public/images/${dir}/${id}.webp`, aspectRatio: ratio(crop?.width ?? width, crop?.height ?? height),
    processingMethod: "Reused: resized and re-encoded with Sharp", crop, tone: null, coverBadge: false, maxWidth: 1600, aiPrompt: null, status: "pending",
    nature: "photograph", isAiVisualisation: false, kind: "photo", owner: null, note: null, ...base,
  };
}

async function main() {
  const manifest: ManifestEntry[] = [];
  for (const c of CURATED) {
    const edited = Boolean(c.crop || c.tone);
    manifest.push(await entry(c.id, c.source, {
      category: c.category, alt: c.alt, kind: c.kind ?? "photo", maxWidth: c.maxWidth ?? 1600, tone: c.tone ?? null, note: c.note ?? null, aiPrompt: c.ai ?? null,
      nature: c.kind === "drawing" ? "technical-drawing" : c.kind === "render" ? "product-render" : "photograph",
      processingMethod: [c.crop && "Cropped", c.tone && "Colour corrected", !edited && "Reused: resized and re-encoded", "with Sharp"].filter(Boolean).join(" "),
    }, c.kind === "drawing" ? "technical" : edited ? "enhanced" : "original", c.crop));
  }

  const products = readJson<{ slug: string; name: string; code: string | null; sources: string[] }[]>(path.join(GENERATED, "products.json"));
  const hits: string[] = [];
  const rows: ManifestEntry[][] = products.map(() => []);
  await pool(products, 8, async (p, pi) => {
    for (const [i, source] of p.sources.entries()) {
      // The 2000 px "in room" renders carry a large watermark over the moulding itself.
      if (/\/(LW|LG|LD|LK|LM|WL|DD)\d+(-\d+)?\.webp$/.test(`/${source.split("/").pop()}`)) continue;
      if (i > 5) continue;
      const file = WP_UPLOADS + source;
      const { white, badge } = await inspect(file);
      const meta = await sharp(file).metadata();
      // Remaining "in room" renders with the watermark over the product, and skirting renders whose crop would cut the skirting.
      if (meta.width === 2000 && meta.height === 1500 && /\/(LW|LG|LD|LK|LM|WL|DD)\d/.test(`/${source}`)) continue;
      if (/lpp\d*_|przypodlogowa_/i.test(source) && !white) continue;
      const drawing = (white && !/miniatura|IMG_|postument/i.test(source)) || /\/\d+_big|-wpp\d+/.test(source);
      const series = interiorSeries.test(`/${source}`);
      const roomRender = !series && !drawing && meta.width! >= 1000 && /wewnetrzn|lpp|oswietl|listwa_/i.test(source);
      const lk = /\/LK\d+/.test(`/${source}`);
      const crop: [number, number, number, number] | undefined = series ? (lk ? [0.213, 0, 0.787, 0.787] : [0, 0, 0.787, 0.787]) : roomRender ? [0, 0, 1, 0.74] : undefined;
      if (badge) hits.push(p.slug);
      rows[pi]!.push(await entry(`${p.slug}-${i + 1}`, source, {
        category: drawing ? "technical-drawing" : "product", kind: drawing ? "drawing" : /IMG_|deska|postument/i.test(source) ? "photo" : "render",
        nature: drawing ? "technical-drawing" : /IMG_|deska|postument/i.test(source) ? "photograph" : "product-render",
        alt: drawing ? `Rysunek techniczny: ${p.name}` : roomRender ? `${p.name} – wizualizacja w pomieszczeniu` : p.name,
        coverBadge: badge && !drawing, maxWidth: drawing ? 900 : 800, owner: p.slug,
        processingMethod: drawing ? "Preserved as technical reference; empty margins trimmed, re-encoded" : crop ? "Cropped with Sharp to remove the baked-in old logo" : badge ? "Baked-in HIT badge covered with the flat background colour (Sharp)" : "Reused: re-encoded with Sharp",
        aiPrompt: drawing || i > 0 ? null : PRODUCT_PROMPT,
      }, drawing ? "technical" : "products", crop));
    }
  });
  // Products that share one source picture also share its new studio photograph.
  const studio = new Map(rows.flat().filter((m) => /-foto2?\.webp$/.test(m.destination)).map((m) => [m.originalPath, m.destination]));
  for (const m of rows.flat()) m.destination = studio.get(m.originalPath) ?? m.destination;
  manifest.push(...rows.flat());

  const articles = readJson<{ slug: string; title: string; source: string }[]>(path.join(GENERATED, "articles.json"));
  for (const a of articles) manifest.push(await entry(`artykul-${a.slug}`, a.source, {
    category: "blog", alt: "", owner: a.slug, nature: "editorial-unverified", isAiVisualisation: "unknown", maxWidth: 1400,
    note: "Editorial cover from the existing blog; origin (stock or generated) is not documented, so it is only used as an article illustration.",
  }, "original"));

  writeJson(MANIFEST, manifest, true);
  writeJson(path.join(GENERATED, "hits.json"), [...new Set(hits)].sort());
  const by = Object.entries(Object.groupBy(manifest, (m) => m.category)).map(([k, v]) => `${k} ${v!.length}`).join(", ");
  console.log(`${manifest.length} images: ${by}; HIT badges on ${new Set(hits).size} products`);
}
if (process.argv[1]?.includes("audit-images")) await main();
