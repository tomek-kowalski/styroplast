import fs from "node:fs";
import path from "node:path";

/** Read-only source of content. Never points at the local WordPress over HTTP: WP-Cron would write to it. */
export const SOURCE_URL = process.env.SOURCE_URL ?? "https://styroplast.pl";
/** Local copy of the media library. Only ever read from. */
export const WP_UPLOADS = process.env.WP_UPLOADS ?? "E:/xampp/htdocs/splast/wp-content/uploads/";
export const ROOT = path.resolve(import.meta.dirname, "..");
export const CACHE = path.join(ROOT, ".cache/source");
export const GENERATED = path.join(ROOT, "src/data/generated");
export const MANIFEST = path.join(ROOT, "data/image-manifest.json");

export const readJson = <T>(file: string): T => JSON.parse(fs.readFileSync(file, "utf8")) as T;
export const writeJson = (file: string, data: unknown, pretty = false) => {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify(data, null, pretty ? 2 : 0) + "\n");
};

/** Returns the cached response, or fetches every page (two at a time, to be gentle on the live shop). */
export async function cached<T>(name: string, endpoint: string, map: (row: never) => T): Promise<T[]> {
  const file = path.join(CACHE, `${name}.json`);
  if (fs.existsSync(file)) return readJson<T[]>(file);
  const get = async (page: number) => {
    const res = await fetch(`${SOURCE_URL}/wp-json/${endpoint}&page=${page}`);
    if (!res.ok) throw new Error(`${endpoint} page ${page}: HTTP ${res.status}`);
    return { rows: (await res.json()) as never[], pages: Number(res.headers.get("x-wp-totalpages") ?? 1) };
  };
  const first = await get(1);
  const rows = [...first.rows];
  for (let p = 2; p <= first.pages; p += 2) {
    const batch = await Promise.all([p, p + 1].filter((n) => n <= first.pages).map(get));
    rows.push(...batch.flatMap((b) => b.rows));
  }
  const mapped = rows.map(map);
  writeJson(file, mapped);
  return mapped;
}

const ENTITIES: Record<string, string> = {
  amp: "&", lt: "<", gt: ">", quot: '"', nbsp: " ", ndash: "–", mdash: "—", bdquo: "„", rdquo: "”", hellip: "…", times: "×", oacute: "ó", sup2: "²",
};
export const decode = (s: string) =>
  s
    .replace(/&#x([\da-f]+);/gi, (_, n: string) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&#(\d+);/g, (_, n: string) => String.fromCodePoint(Number(n)))
    .replace(/&(\w+);/g, (m, n: string) => ENTITIES[n] ?? m);

export const text = (html: string) =>
  decode(html.replace(/<(script|style)[\s\S]*?<\/\1>/gi, " ").replace(/<[^>]+>/g, " "))
    .replace(/[\s\u00a0]+/g, " ")
    .replace(/ ([.,;:!?)])/g, "$1")
    .trim();

export const uploadPath = (url: string) => decodeURIComponent(url).split("/uploads/")[1] ?? "";

/** Runs tasks with a small, fixed concurrency. */
export async function pool<T>(items: T[], size: number, fn: (item: T, i: number) => Promise<void>) {
  let next = 0;
  await Promise.all(Array.from({ length: size }, async () => { while (next < items.length) { const i = next++; await fn(items[i]!, i); } }));
}
