import { expect, test } from "@playwright/test";

const CATEGORIES = [
  ["Sztukateria wewnętrzna XPS", "sztukateria-wewnetrzna-xps"], ["Sztukateria elewacyjna", "sztukateria-zewnetrzna"], ["Deska elewacyjna styropianowa", "deska-elewacyjna"], ["Kształtki styropianowe", "ksztaltki-styropianowe"],
  ["Otuliny izolacyjne", "otuliny-izolacyjne"], ["Postumenty", "postumenty"], ["Ozdoby okolicznościowe", "ozdoby-okolicznosciowe"], ["Akcesoria do montażu", "akcesoria-do-montazu"],
] as const;

test("eight equal category cards, each with an image and a working link", async ({ page }) => {
  await page.goto("/");
  const cards = page.getByTestId("category-card");
  await expect(cards).toHaveCount(8);
  for (const [i, [name, slug]] of CATEGORIES.entries()) {
    const card = cards.nth(i);
    await expect(card.getByRole("link", { name, exact: true })).toHaveAttribute("href", `/produkty/${slug}`);
    await card.scrollIntoViewIfNeeded();
    await expect.poll(() => card.locator("img").evaluate((e: HTMLImageElement) => e.naturalWidth)).toBeGreaterThan(0);
  }
  for (const [, slug] of CATEGORIES) expect((await page.request.get(`/produkty/${slug}`)).status()).toBe(200);
});

for (const [width, columns] of [[1440, 4], [1920, 4], [820, 3], [390, 2]] as const) {
  test(`category grid has ${columns} columns and compact 4:3 images at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const boxes = await page.getByTestId("category-card").evaluateAll((els) => els.map((e) => { const r = e.getBoundingClientRect(), i = e.querySelector("img")!.getBoundingClientRect(); return { x: Math.round(r.x), w: Math.round(r.width), iw: i.width, ih: i.height }; }));
    expect(new Set(boxes.map((b) => b.x)).size).toBe(columns);
    expect(Math.max(...boxes.map((b) => b.w)) - Math.min(...boxes.map((b) => b.w))).toBeLessThanOrEqual(1);
    for (const b of boxes) { expect(b.ih).toBeLessThanOrEqual(201); expect(b.iw / b.ih).toBeCloseTo(4 / 3, 1); }
  });
}

test("shop comes first: hero, categories, profile tool, then featured products", async ({ page }) => {
  await page.goto("/");
  expect((await page.getByTestId("hero").boundingBox())!.height).toBe(560); // 35rem
  const headings = await page.getByRole("main").locator("h2").allTextContents();
  expect(headings.slice(0, 3)).toEqual(["Kategorie produktów", "Jeden wzór, cztery zastosowania", "Polecane produkty"]);
  await expect(page.getByRole("link", { name: "Przejdź do sklepu" })).toHaveAttribute("href", "/produkty");
});

test("product cards add, ask for a variant or ask for a quote", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Dodaj do koszyka: Gzyms G12" }).click();
  await expect(page.getByTestId("cart-count")).toHaveText("1");
  await expect(page).toHaveURL(/\/$/);
  // The product page must add to the same cart line.
  await page.goto("/produkt/gzyms-g12");
  await page.getByRole("button", { name: "Dodaj do koszyka", exact: true }).click();
  await page.goto("/koszyk");
  await expect(page.getByTestId("cart-line")).toHaveCount(1);
  await expect(page.getByTestId("cart-line").getByRole("textbox", { name: "Ilość" })).toHaveValue("2");
  await page.goto("/");
  await page.getByRole("link", { name: "Wybierz wariant: Postument okrągły ryflowany" }).click();
  await expect(page).toHaveURL(/\/produkt\/postument-okragly-ryflowany$/);
  await page.goto("/produkty/ksztaltki-styropianowe");
  await expect(page.getByRole("link", { name: /^Zapytaj o wycenę:/ })).toHaveCount(6);
});
