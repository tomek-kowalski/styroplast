import { expect, test } from "@playwright/test";
import { ROUTES } from "./routes";

for (const route of ROUTES) {
  test(`renders cleanly: ${route}`, async ({ page }) => {
    const problems: string[] = [];
    page.on("console", (m) => { if (m.type() === "error" || m.type() === "warning") problems.push(`${m.type()}: ${m.text()}`); });
    page.on("pageerror", (e) => problems.push(e.message));
    page.on("response", (r) => { if (r.status() >= 400) problems.push(`${r.status()} ${r.url()}`); });
    await page.goto(route);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("html")).toHaveAttribute("lang", "pl");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    // Load every lazy image, then make sure none is broken.
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 30)); } });
    await expect.poll(() => page.evaluate(() => [...document.images].filter((i) => i.checkVisibility() && !(i.complete && i.naturalWidth > 0)).map((i) => i.currentSrc || i.src)), { timeout: 20_000 }).toEqual([]);
    expect(problems).toEqual([]);
  });
}

for (const width of [375, 390, 768, 1024, 1440, 1920]) {
  test(`no horizontal overflow at ${width}px`, async ({ page }) => {
    test.setTimeout(60_000); // Opens every route.
    await page.setViewportSize({ width, height: 900 });
    const bad: string[] = [];
    for (const route of ROUTES) {
      await page.goto(route, { waitUntil: "domcontentloaded" });
      const { over, culprits } = await page.evaluate(() => {
        const vw = document.documentElement.clientWidth;
        const clipped = (e: Element | null): boolean => !!e && e !== document.body && (getComputedStyle(e).overflowX !== "visible" || clipped(e.parentElement));
        const wide = [...document.querySelectorAll<HTMLElement>("body *")].filter((e) => e.checkVisibility() && e.getBoundingClientRect().right > vw + 1 && !clipped(e));
        return { over: document.documentElement.scrollWidth - vw, culprits: wide.slice(0, 3).map((e) => `${e.tagName}: ${(e.textContent ?? "").slice(0, 40)}`) };
      });
      if (over > 0) bad.push(`${route}: +${over}px ${culprits.join(" | ")}`);
    }
    expect(bad).toEqual([]);
  });
}

test("every internal link and anchor resolves", async ({ page, request }) => {
  test.setTimeout(60_000);
  const seen = new Set<string>();
  for (const route of ROUTES) {
    await page.goto(route, { waitUntil: "domcontentloaded" });
    for (const href of await page.evaluate(() => [...document.querySelectorAll<HTMLAnchorElement>("a[href]")].filter((a) => a.origin === location.origin).map((a) => a.pathname + a.hash))) seen.add(href);
  }
  const bodies = new Map<string, string>();
  const bad: string[] = [];
  for (const path of new Set([...seen].map((s) => s.split("#")[0]!))) {
    const r = await request.get(path);
    if (!r.ok()) bad.push(`${r.status()} ${path}`); else bodies.set(path, await r.text());
  }
  for (const s of seen) { const [path, hash] = s.split("#"); if (hash && !bodies.get(path!)?.includes(`id="${hash}"`)) bad.push(`missing #${hash} on ${path}`); }
  expect(seen.size).toBeGreaterThan(100);
  expect(bad).toEqual([]);
});

test("unknown addresses return 404", async ({ request }) => {
  for (const p of ["/produkt/nie-ma", "/produkty/nie-ma", "/inspiracje/nie-ma", "/nie-ma"]) expect((await request.get(p)).status()).toBe(404);
});
