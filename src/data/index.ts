import "server-only";
import type { Article, Category, Product, ProductSummary, SiteImage } from "@/types";
import { CATEGORY_COPY } from "./category-copy";
import articlesJson from "./generated/articles.json";
import categoriesJson from "./generated/categories.json";
import imagesJson from "./generated/images.json";
import productsJson from "./generated/products.json";

type StoredImage = SiteImage & { owner: string | null };
const images = imagesJson as Record<string, StoredImage>;

export function image(id: string): SiteImage {
  const img = images[id];
  if (!img) throw new Error(`Unknown image: ${id}`);
  const { src, width, height, alt, kind } = img;
  return { src, width, height, alt, kind };
}

const byOwner = Map.groupBy(Object.keys(images).filter((id) => images[id]!.owner), (id) => images[id]!.owner!);
/** Catalogue order: interior mouldings, façade, industry, then seasonal goods. */
const ORDER = [
  "listwy-przysufitowe-lw", "listwy-led-oswietlajace-sufit-lg", "listwy-led-oswietlajace-sciane-ld", "listwy-maskujace-karnisz-lk", "listwy-plaskie-scienne-lm", "listwy-przypodlogowe-mdf-dd",
  "gzymsy", "listwy-wokolokienne", "podokienniki", "nadokienniki", "bonie", "listwy-do-boniowania", "zestawy-pilastrow", "bazy-pilastrow", "trzony-pilastrow", "glowice-pilastrow",
  "trzony-kolumn", "bazy-kolumn", "glowice-kolumn", "wsporniki", "zworniki", "deska-elewacyjna", "ksztaltki-styropianowe", "otuliny-izolacyjne", "postumenty", "akcesoria-do-montazu",
];
const rank = (category: string) => { const i = ORDER.indexOf(category); return i < 0 ? ORDER.length : i; };
/** Their photographs still carry the old printed HIT badge, so the card must not add a second one. */
const BADGE_IN_PHOTO = new Set(["B3", "WE7"]);

export const products: Product[] = (productsJson as unknown as (Omit<Product, "images"> & { sources: string[] })[])
  .map((p) => {
    const { sources: _sources, ...rest } = p;
    void _sources;
    return { ...rest, images: (byOwner.get(p.slug) ?? []).map(image) };
  })
  .sort((a, b) => rank(a.category) - rank(b.category) || a.name.localeCompare(b.name, "pl", { numeric: true }));

export const categories: Category[] = categoriesJson as Category[];
const productBySlug = new Map(products.map((p) => [p.slug, p]));
const productByCode = new Map(products.filter((p) => p.code).map((p) => [p.code!, p]));
const categoryBySlug = new Map(categories.map((c) => [c.slug, c]));

export const getProduct = (slug: string) => productBySlug.get(slug);
export function byCode(code: string): Product {
  const p = productByCode.get(code);
  if (!p) throw new Error(`Unknown product code: ${code}`);
  return p;
}
export const getCategory = (slug: string) => categoryBySlug.get(slug);
export const childrenOf = (slug: string) => categories.filter((c) => c.parent === slug);
export const categoryCopy = (slug: string) => CATEGORY_COPY[slug] ?? null;

/** The category with every ancestor, outermost first. */
export function categoryPath(slug: string): Category[] {
  const out: Category[] = [];
  for (let c = getCategory(slug); c; c = c.parent ? getCategory(c.parent) : undefined) out.unshift(c);
  return out;
}
export const productsIn = (slug: string) => products.filter((p) => categoryPath(p.category).some((c) => c.slug === slug));

export function summarise(p: Product): ProductSummary {
  return {
    slug: p.slug, name: p.name, code: p.code, type: p.type, category: p.category, material: p.material, priceMin: p.priceMin, priceMax: p.priceMax,
    unit: p.unit, sizes: p.variants.length, step: p.step, variant: p.variants[0]?.label ?? null, hit: p.hit && !BADGE_IN_PHOTO.has(p.code ?? ""), image: p.images[0]!, drawing: p.images.find((i) => i.kind === "drawing") ?? null,
  };
}

export const articles: Article[] = (articlesJson as unknown as (Omit<Article, "image"> & { source: string })[])
  .map(({ slug, title, date, excerpt, minutes, blocks }) => ({ slug, title, date, excerpt, minutes, blocks, image: image(`artykul-${slug}`) }))
  .sort((a, b) => b.date.localeCompare(a.date));
export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
