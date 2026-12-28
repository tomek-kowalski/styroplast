/** Measures the existing site (production, read-only) with Playwright. Output: data/website-audit.json */
import { chromium } from "@playwright/test";
import { pool, SOURCE_URL, writeJson } from "./lib";

const PAGES = ["/", "/kategoria-produktu/sztukateria-wewnetrzna-xps/listwy-przysufitowe-lw/", "/produkt/listwa-przysufitowa-lw7/", "/ksztaltki-styropianowe/", "/o-firmie/", "/galeria/sztukateria-zewnetrzna/", "/porady/", "/eps-a-xps/", "/kontakt/"];
const browser = await chromium.launch();
const out: unknown[] = [];
await pool(PAGES.flatMap((path) => [1440, 390].map((width) => ({ path, width }))), 3, async ({ path, width }) => {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  let requests = 0, bytes = 0;
  page.on("response", (r) => { requests++; bytes += Number(r.headers()["content-length"] ?? 0); });
  try {
    await page.goto(SOURCE_URL + path, { waitUntil: "load", timeout: 40_000 });
    const m = await page.evaluate(() => ({
      title: document.title, h1: document.querySelectorAll("h1").length, images: document.images.length,
      imagesWithoutAlt: [...document.images].filter((i) => !i.getAttribute("alt")).length, domNodes: document.querySelectorAll("*").length,
      scripts: document.scripts.length, stylesheets: document.styleSheets.length, height: document.documentElement.scrollHeight,
      horizontalOverflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      smallTargets: [...document.querySelectorAll("a,button")].filter((e) => e.checkVisibility()).filter((e) => { const r = e.getBoundingClientRect(); return r.height > 0 && r.height < 24; }).length,
    }));
    await page.screenshot({ path: `.cache/old-${path.replace(/\W+/g, "_")}-${width}.png` });
    out.push({ path, width, requests, kilobytes: Math.round(bytes / 1024), ...m });
  } catch (e) { out.push({ path, width, error: String(e).split("\n")[0] }); }
  await page.close();
});
await browser.close();
writeJson("data/website-audit.json", (out as { path: string; width: number }[]).sort((a, b) => a.path.localeCompare(b.path) || b.width - a.width), true);
console.table(out, ["path", "width", "requests", "kilobytes", "h1", "images", "imagesWithoutAlt", "domNodes", "scripts", "stylesheets", "height", "horizontalOverflow"]);
