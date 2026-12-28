import { expect, test } from "@playwright/test";

test("mobile menu expands categories and navigates", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Otwórz menu" }).tap();
  const menu = page.getByRole("dialog", { name: "Menu" });
  await expect(menu).toBeVisible();
  await menu.locator("summary", { hasText: "Sztukateria elewacyjna" }).tap();
  await menu.getByRole("link", { name: "Podokienniki" }).tap();
  await expect(page).toHaveURL(/\/produkty\/podokienniki$/);
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("mobile menu leads to milling and installation", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Otwórz menu" }).tap();
  const menu = page.getByRole("dialog", { name: "Menu" });
  await expect(menu.getByRole("link", { name: "Frezowanie CNC" }).last()).toBeVisible();
  await menu.getByText("Montaż", { exact: true }).tap();
  await menu.getByRole("link", { name: "Deska elewacyjna" }).last().tap();
  await expect(page).toHaveURL(/\/montaz\/deska-elewacyjna$/);
});

test("mobile filters open and apply", async ({ page }) => {
  await page.goto("/produkty/sztukateria-wewnetrzna-xps");
  await expect(page.getByRole("form", { name: "Filtry produktów" })).toBeHidden();
  await page.getByRole("button", { name: "Filtry" }).tap();
  await page.getByRole("radio", { name: "MDF", exact: true }).check();
  await expect(page.getByRole("main").getByRole("status")).toHaveText("5 produktów");
});

test("controls are large enough to tap", async ({ page }) => {
  const small: string[] = [];
  for (const path of ["/", "/produkt/listwa-przysufitowa-lw7", "/kontakt"]) {
    await page.goto(path);
    small.push(...(await page.evaluate(() => [...document.querySelectorAll<HTMLElement>("button, .btn, select, input:not([type=radio]):not([type=checkbox])")].filter((e) => e.checkVisibility()).map((e) => ({ r: e.getBoundingClientRect(), n: e.getAttribute("aria-label") ?? e.textContent })).filter(({ r }) => r.height < 44 || r.width < 40).map(({ r, n }) => `${n}: ${Math.round(r.width)}×${Math.round(r.height)}`))));
  }
  expect(small).toEqual([]);
});
