/** Lighthouse against the running production server. Runs one page at a time: parallel runs distort the scores. */
import fs from "node:fs";
import { launch } from "chrome-launcher";
import lighthouse, { desktopConfig } from "lighthouse";

const BASE = process.env.BASE_URL ?? "http://localhost:3000";
const RUNS = [["/", "mobile"], ["/produkty/gzymsy", "mobile"], ["/produkt/listwa-przysufitowa-lw7", "mobile"], ["/dla-przemyslu", "mobile"], ["/", "desktop"]];
const out = [];
// Encode every image size once, so the result reflects a running site and not the first ever visit.
const { chromium } = await import("@playwright/test");
const warm = await chromium.launch();
await Promise.all([412, 1350].map(async (width) => { const p = await warm.newPage({ viewport: { width, height: 900 }, deviceScaleFactor: width === 412 ? 1.75 : 1 }); for (const path of new Set(RUNS.map(([x]) => x))) await p.goto(BASE + path, { waitUntil: "networkidle" }); }));
await warm.close();
for (const [path, form] of RUNS) {
  const chrome = await launch({ chromeFlags: ["--headless=new"] }); // Uses the installed Chrome, or CHROME_PATH.
  const r = await lighthouse(BASE + path, { port: chrome.port, onlyCategories: ["performance", "accessibility", "best-practices", "seo"] }, form === "desktop" ? desktopConfig : undefined);
  const { categories: c, audits: a } = r.lhr;
  const failing = Object.values(c).filter((x) => x.id !== "performance").flatMap((x) => x.auditRefs.filter((y) => y.weight > 0 && a[y.id].score !== null && a[y.id].score < 1).map((y) => y.id));
  out.push({ path, form, performance: Math.round(c.performance.score * 100), accessibility: Math.round(c.accessibility.score * 100), bestPractices: Math.round(c["best-practices"].score * 100), seo: Math.round(c.seo.score * 100), LCP: a["largest-contentful-paint"].displayValue, CLS: a["cumulative-layout-shift"].displayValue, TBT: a["total-blocking-time"].displayValue, KB: Math.round(a["total-byte-weight"].numericValue / 1024), failing: failing.join(",") });
  fs.writeFileSync(`.cache/lh${path.replace(/\W+/g, "_")}-${form}.json`, r.report);
  try { chrome.kill(); } catch { /* Windows may still hold the temp profile. */ }
}
fs.writeFileSync("artifacts/lighthouse/summary.json", JSON.stringify(out, null, 2) + "\n");
console.log(JSON.stringify(out, null, 1));
