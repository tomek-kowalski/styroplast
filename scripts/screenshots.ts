/** Full-page screenshots for visual review. Usage: tsx scripts/screenshots.ts [names…]  (BASE_URL, OUT, WIDTHS env) */
import { chromium } from "@playwright/test";
import { pool } from "./lib";

const BASE = process.env.BASE_URL ?? "http://localhost:3000";
const OUT = process.env.OUT ?? "artifacts/screenshots";
const WIDTHS = (process.env.WIDTHS ?? "1440,390").split(",").map(Number);
const PAGES: Record<string, string> = {
  home: "/", produkty: "/produkty", "kategoria-gzymsy": "/produkty/gzymsy", "kategoria-wewnetrzna": "/produkty/sztukateria-wewnetrzna-xps", "produkt-lw7": "/produkt/listwa-przysufitowa-lw7", "produkt-g12": "/produkt/gzyms-g12",
  "dla-przemyslu": "/dla-przemyslu", ksztaltki: "/ksztaltki-styropianowe", realizacje: "/realizacje", galeria: "/galeria", "galeria-zewnetrzna": "/galeria/sztukateria-zewnetrzna", "galeria-inne": "/galeria/inne", inspiracje: "/inspiracje", artykul: "/inspiracje/eps-a-xps", "o-firmie": "/o-firmie", "frezowanie-cnc": "/frezowanie-cnc", montaz: "/montaz", "montaz-wewnetrzna": "/montaz/sztukateria-wewnetrzna", "montaz-elewacyjna": "/montaz/sztukateria", "montaz-deska": "/montaz/deska-elewacyjna", kontakt: "/kontakt", koszyk: "/koszyk", "design-system": "/design-system",
};
const wanted = process.argv.slice(2);
const jobs = Object.entries(PAGES).filter(([n]) => !wanted.length || wanted.includes(n)).flatMap(([name, path]) => WIDTHS.map((width) => ({ name, path, width })));
const browser = await chromium.launch();
await pool(jobs, 4, async ({ name, path, width }) => {
  const page = await browser.newPage({ viewport: { width, height: width < 700 ? 844 : 900 }, reducedMotion: "reduce" });
  await page.goto(BASE + path, { waitUntil: "load" });
  // Walk down the page so lazy images load, then wait for every one of them.
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 700) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)); }
    window.scrollTo(0, 0);
    await Promise.race([Promise.all([...document.images].filter((i) => !i.complete).map((i) => new Promise((r) => { i.onload = i.onerror = r; }))), new Promise((r) => setTimeout(r, 12000))]);
  });
  await page.screenshot({ path: `${OUT}/${name}-${width}.jpg`, type: "jpeg", quality: 80, fullPage: true });
  await page.close();
});
await browser.close();
console.log(`${jobs.length} screenshots in ${OUT}`);
