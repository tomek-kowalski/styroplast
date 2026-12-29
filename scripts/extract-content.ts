/**
 * Turns the public WooCommerce/WordPress REST content into typed local data.
 * Usage: npm run content   (delete .cache/source to refetch)
 */
import path from "node:path";
import type { ArticleBlock, Category, PriceUnit, Product } from "../src/types";
import { cached, decode, GENERATED, text, uploadPath, writeJson } from "./lib";

interface WcImage { src: string; alt?: string }
interface WcProduct {
  id: number; name: string; slug: string; sku: string; type: string; permalink: string;
  description: string; short_description: string;
  prices: { price: string; price_range: { min_amount: string; max_amount: string } | null };
  images: WcImage[]; categories: { slug: string }[];
  attributes: { name: string; terms: { name: string }[] }[];
  add_to_cart: { multiple_of: number };
}
interface WcCategory { id: number; parent: number; slug: string; name: string; count: number; description: string; permalink: string }
interface Variation { id: number; parent: number; variation: string; price: number }
interface WpPost {
  slug: string; date: string; title: { rendered: string }; excerpt: { rendered: string }; content: { rendered: string };
  _embedded?: { "wp:featuredmedia"?: { source_url: string }[] };
}

const ARTICLES = [
  "eps-a-xps", "jak-dobrac-wysokosc-i-odsuniecie-listwy-maskujacej-karnisz", "boniowanie-elewacji", "jaki-klej-do-sztukaterii",
  "ksztaltki-styropianowe-na-zamowienie-jak-kupic", "jaka-grubosc-otuliny-na-rury", "sztukateria-i-lamele", "elewacja-domu-inspiracje",
  "sztukateria-jak-rozplanowac",
];

/** Unverifiable marketing claims and contact boilerplate that the new pages must not repeat. */
const BANNED = /najniższ|najtańsz|Tel\.|e-mail|Gwarantujemy|html_block|\[y, ?x\]|Oferujemy|sklepie kupuj|Dodaj do koszyka|Zobacz naszą ofertę/i;

const cleanSize = (s: string) => decode(s).replace(/(\d)-x-(\d+)-mm/g, "$1 × $2 mm").replace(/\[(mm|cm)\]/g, "$1").replace(/(\d)\s*[x×]\s*(\d)/g, "$1 × $2").replace(/(\d)(mm|cm)/g, "$1 $2").replace(/\s+/g, " ").trim();

function specs(html: string, hit: boolean) {
  const out: Product["specs"] = [];
  for (const [, l, v] of html.matchAll(/column-1">([\s\S]*?)<\/td>\s*<td class="column-2">([\s\S]*?)<\/td>/g)) {
    const label = text(l!).replace(/[:;]\s*$/, "").replace(/Rozmiar listwy \[y, x\]|Rozmiar w mm/, "Rozmiar");
    let value = cleanSize(text(v!));
    const lead = value.match(/HIT”:\s*(.+?)\s*pozostały asortyment:\s*(.+)$/);
    if (lead) value = (hit ? lead[1]! : lead[2]!);
    value = value.replace(/(\d)\s*[-–]\s*(\d)/g, "$1–$2").replace(/(\d)\s*dni/, "$1 dni").replace(/^do /, "do ");
    out.push({ label, value });
  }
  return out;
}

const paragraphs = (html: string) =>
  [...html.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/g)].map((m) => text(m[1]!)).filter(Boolean);

function description(p: WcProduct) {
  const sentences = paragraphs(p.description).flatMap((t) => t.split(/(?<=[.!?])\s+(?=[A-ZŁŚŻĆÓ])/));
  const good = [...new Set(sentences)].filter((s) => s.length > 30 && !BANNED.test(s) && !/^Cena/.test(s) && !/[{}]/.test(s) && !/zł/.test(s));
  const blocks: string[] = [];
  for (let i = 0; i < Math.min(good.length, 9); i += 3) blocks.push(good.slice(i, i + 3).join(" "));
  return blocks;
}

function features(html: string) {
  const list = html.match(/Cechy sztukaterii[\s\S]*?<ul>([\s\S]*?)<\/ul>/)?.[1] ?? "";
  return [...list.matchAll(/<li>([\s\S]*?)<\/li>/g)].map((m) => text(m[1]!).replace(/[;.]$/, "")).filter((f) => !/porównaniu do innych/.test(f));
}

function blocks(html: string): ArticleBlock[] {
  const body = html.replace(/<div id="ez-toc-container"[\s\S]*?<\/nav><\/div>/g, "").replace(/<(script|style|figure|iframe)[\s\S]*?<\/\1>/g, (m) => (/<table/.test(m) ? m : ""));
  const out: ArticleBlock[] = [];
  for (const m of body.matchAll(/<(h2|h3|h4|p|ul|ol|table)\b[^>]*>([\s\S]*?)<\/\1>/g)) {
    const tag = m[1]!;
    if (tag === "ul" || tag === "ol") {
      const items = [...m[2]!.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/g)].map((x) => text(x[1]!)).filter(Boolean);
      if (items.length) out.push({ type: tag, items });
    } else if (tag === "table") {
      const rows = [...m[2]!.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/g)].map((r) => [...r[1]!.matchAll(/<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/g)].map((c) => text(c[1]!)));
      if (rows.length) out.push({ type: "table", rows });
    } else {
      const t = text(m[2]!);
      if (t && !/^Spis treści/.test(t) && !BANNED.test(t)) out.push({ type: tag === "h4" ? "h3" : (tag as "h2" | "h3" | "p"), text: t });
    }
  }
  // Drop headings left without content.
  return out.filter((b, i) => !((b.type === "h2" || b.type === "h3") && (!out[i + 1] || out[i + 1]!.type === "h2")));
}

async function main() {
  const { default: fs } = await import("node:fs");
  const products = await cached<WcProduct>("products", "wc/store/v1/products?per_page=50", (r) => r);
  const categories = await cached<WcCategory>("categories", "wc/store/v1/products/categories?per_page=100", (r) => r);
  const variations = await cached<Variation>("variations", "wc/store/v1/products?type=variation&per_page=100&_fields=id,parent,prices,variation",
    (r: { id: number; parent: number; variation: string; prices: { price: string } }) => ({ id: r.id, parent: r.parent, variation: r.variation, price: Number(r.prices.price) }));
  const posts = await cached<WpPost>("articles", `wp/v2/posts?slug=${ARTICLES.join(",")}&per_page=20&_embed=wp:featuredmedia`, (r) => r);

  const hitFile = path.join(GENERATED, "hits.json");
  const hits = new Set<string>(fs.existsSync(hitFile) ? JSON.parse(fs.readFileSync(hitFile, "utf8")) : []);
  const parents = new Set(categories.map((c) => c.parent));
  const leaf = new Set(categories.filter((c) => !parents.has(c.id)).map((c) => c.slug));
  const byParent = Map.groupBy(variations, (v) => v.parent);

  const outProducts = products.map((p): Omit<Product, "images"> & { sources: string[] } => {
    const name = decode(p.name).replace(/\s+/g, " ").trim();
    const code = name.match(/\b([A-Z]{1,4}\d+)$/)?.[1] ?? null;
    const all = text(p.description + p.short_description);
    const unit: PriceUnit = /Cena brutto za 1mb/.test(all) ? "mb" : /Cena brutto za 1m/.test(all) ? "m²" : "szt.";
    const variants = (byParent.get(p.id) ?? [])
      .map((v) => ({ label: cleanSize(v.variation.split(/, (?=[A-ZŚŁ])/).map((x) => x.replace(/^.*?:\s*/, "")).join(", wys. ")), price: v.price }))
      .sort((a, b) => a.label.localeCompare(b.label, "pl", { numeric: true }));
    const prices = variants.length ? variants.map((v) => v.price) : [Number(p.prices.price)];
    const hit = hits.has(p.slug);
    const sp = specs(p.short_description, hit);
    const material = sp.find((s) => s.label === "Materiał")?.value ?? all;
    const intro = paragraphs(p.short_description)[0]?.replace(/\s*Cena:.*$/, "");
    return {
      id: p.id, slug: p.slug, name, code,
      type: code ? name.replace(code, "").trim() : name,
      category: p.categories.find((c) => leaf.has(c.slug))?.slug ?? p.categories[0]!.slug,
      priceMin: Math.min(...prices), priceMax: Math.max(...prices), unit,
      step: p.add_to_cart.multiple_of || 1,
      variantLabel: p.attributes[0] && variants.length ? (/Rodzaj/.test(p.attributes[0].name) ? "Zakres zamówienia" : /rednica/.test(p.attributes[0].name) ? "Średnica" : /podstawy/.test(p.attributes[0].name) ? "Wymiar" : /y, ?x/.test(p.attributes[0].name) ? "Rozmiar (wys. × gł.)" : "Rozmiar") : null,
      variants, specs: sp,
      material: /MDF/.test(material) ? "MDF" : /XPS|Styrodur/i.test(material) ? "XPS" : /EPS|Styropian/i.test(material) ? "EPS" : null,
      summary: intro && intro.length > 40 && !BANNED.test(intro) ? intro : null,
      description: description(p), features: features(p.description), hit,
      sources: p.images.map((i) => uploadPath(i.src)),
    };
  });

  const slugOf = new Map(categories.map((c) => [c.id, c.slug]));
  const outCategories: Category[] = categories.map((c) => ({
    slug: c.slug, name: decode(c.name).replace(/ \((?:LW|LG|LD|LK|LM)\)$/, ""), parent: slugOf.get(c.parent) ?? null, count: c.count,
    intro: paragraphs(c.description).filter((t) => t.length > 60 && !BANNED.test(t)).slice(0, 2),
  }));

  const outArticles = ARTICLES.map((slug) => posts.find((p) => p.slug === slug)!).filter(Boolean).map((p) => {
    const b = blocks(p.content.rendered);
    const words = b.map((x) => ("text" in x ? x.text : "items" in x ? x.items.join(" ") : x.rows.flat().join(" "))).join(" ").split(" ").length;
    const lead = b.find((x) => x.type === "p");
    return {
      slug: p.slug, title: text(p.title.rendered), date: p.date.slice(0, 10), minutes: Math.max(1, Math.round(words / 200)),
      excerpt: lead && "text" in lead ? lead.text.match(/^.{60,220}?[.!?](?=\s|$)/)?.[0] ?? `${lead.text.slice(0, 180).replace(/\s\S*$/, "")}…` : "",
      blocks: b, source: uploadPath(p._embedded?.["wp:featuredmedia"]?.[0]?.source_url ?? ""),
    };
  });

  const local = (u: string) => new URL(u, SOURCE).pathname;
  const SOURCE = "https://styroplast.pl";
  const urlMap = [
    { from: "/", to: "/" }, { from: "/sklep/", to: "/produkty" }, { from: "/nasza-oferta/", to: "/produkty" }, { from: "/o-firmie/", to: "/o-firmie" },
    { from: "/kontakt/", to: "/kontakt" }, { from: "/galeria/", to: "/galeria" }, { from: "/galeria/sztukateria-wewnetrzna/", to: "/galeria/sztukateria-wewnetrzna" },
    { from: "/galeria/sztukateria-zewnetrzna/", to: "/galeria/sztukateria-zewnetrzna" }, { from: "/galeria/deska-elewacyjna/", to: "/galeria/deska-elewacyjna" }, { from: "/galeria/inne/", to: "/galeria/inne" }, { from: "/porady/", to: "/inspiracje" },
    { from: "/aktualnosci/", to: "/inspiracje" }, { from: "/ksztaltki-styropianowe/", to: "/ksztaltki-styropianowe" }, { from: "/frezowanie-cnc/", to: "/frezowanie-cnc" }, { from: "/montaz/", to: "/montaz" }, { from: "/montaz/sztukateria-wewnetrzna/", to: "/montaz/sztukateria-wewnetrzna" }, { from: "/montaz/sztukateria/", to: "/montaz/sztukateria" }, { from: "/montaz/deska-elewacyjna/", to: "/montaz/deska-elewacyjna" },
    { from: "/ksztaltki-styropianowe/cieply-parapet/", to: "/dla-przemyslu#cieply-parapet" }, { from: "/ksztaltki-styropianowe/szalunek-tracony-brzegowy/", to: "/dla-przemyslu#szalunek-tracony" },
    { from: "/ksztaltki-styropianowe/zabezpieczenia-do-opakowan/", to: "/dla-przemyslu#zabezpieczenia" }, { from: "/ksztaltki-styropianowe/otuliny-izolacyjne/", to: "/produkty/otuliny-izolacyjne" },
    { from: "/koszyk/", to: "/koszyk" },
    ...categories.map((c) => ({ from: local(c.permalink), to: `/produkty/${c.slug}` })),
    ...outProducts.map((p) => ({ from: `/produkt/${p.slug}/`, to: `/produkt/${p.slug}` })),
    ...outArticles.map((a) => ({ from: `/${a.slug}/`, to: `/inspiracje/${a.slug}` })),
  ];

  writeJson(path.join(GENERATED, "products.json"), outProducts);
  writeJson(path.join(GENERATED, "categories.json"), outCategories, true);
  writeJson(path.join(GENERATED, "articles.json"), outArticles);
  writeJson("data/url-map.json", urlMap, true);
  console.log(`products ${outProducts.length}, variants ${variations.length}, categories ${outCategories.length}, articles ${outArticles.length}, url map ${urlMap.length}, hits ${hits.size}`);
}
await main();
