import { expect, test } from "@playwright/test";

const zl = (s: string | null) => Number((s ?? "").match(/([\d\s\u00a0]+,\d{2})/)![1]!.replace(/[\s\u00a0]/g, "").replace(",", "."));

test("variant changes price; cart adds, updates, persists and removes", async ({ page }) => {
  await page.goto("/produkt/listwa-przysufitowa-lw7");
  const price = page.getByTestId("price");
  await expect(price).toContainText("18,00");
  await page.getByLabel("Rozmiar (wys. × gł.)").selectOption({ index: 2 });
  await expect(price).not.toContainText("18,00");
  const unit = zl(await price.textContent());

  // LW7 is sold in 2 m lengths.
  await page.getByRole("button", { name: "Zwiększ ilość" }).click();
  await expect(page.getByRole("textbox", { name: "Ilość" })).toHaveValue("4");
  await page.getByRole("button", { name: "Dodaj do koszyka", exact: true }).click();
  await expect(page.getByTestId("cart-count")).toHaveText("1");
  await page.getByRole("link", { name: "Przejdź do koszyka" }).click();

  await expect(page).toHaveURL(/\/koszyk$/);
  await expect(page.getByTestId("cart-line")).toHaveCount(1);
  expect(zl(await page.getByTestId("subtotal").textContent())).toBeCloseTo(unit * 4, 2);

  await page.goto("/produkt/gzyms-g12");
  await page.getByRole("button", { name: "Dodaj do koszyka", exact: true }).click();
  await page.goto("/koszyk");
  await expect(page.getByTestId("cart-line")).toHaveCount(2);
  expect(zl(await page.getByTestId("subtotal").textContent())).toBeCloseTo(unit * 4 + 209, 2);

  const qty = page.getByTestId("cart-line").first().getByRole("textbox", { name: "Ilość" });
  await qty.fill("5"); await qty.press("Enter");
  await expect(qty).toHaveValue("6");
  await page.reload();
  await expect(page.getByTestId("cart-line").first().getByRole("textbox", { name: "Ilość" })).toHaveValue("6");
  expect(zl(await page.getByTestId("subtotal").textContent())).toBeCloseTo(unit * 6 + 209, 2);

  await page.getByRole("button", { name: "Złóż zamówienie" }).click();
  await expect(page.getByText("Nic nie zostało wysłane")).toBeVisible();
  await page.getByRole("button", { name: "Usuń: Gzyms G12" }).click();
  await expect(page.getByTestId("cart-line")).toHaveCount(1);
  await page.getByRole("button", { name: "Opróżnij koszyk" }).click();
  await expect(page.getByRole("heading", { name: "Koszyk jest pusty" })).toBeVisible();
});

test("products without a price ask for a quote instead of selling at 0 zł", async ({ page }) => {
  await page.goto("/produkt/ksztaltka-styropianowa-ksz3");
  await expect(page.getByRole("button", { name: "Dodaj do koszyka" })).toHaveCount(0);
  await page.getByRole("link", { name: "Zapytaj o wycenę", exact: true }).click();
  await expect(page.getByLabel("Wiadomość")).toHaveValue(/ksztaltka styropianowa ksz3/);
});

test("filters, sorting, paging and empty state", async ({ page }) => {
  await page.goto("/produkty/sztukateria-zewnetrzna");
  const status = page.getByRole("main").getByRole("status");
  await expect(status).toHaveText("128 produktów");
  await page.getByRole("button", { name: /Pokaż kolejne/ }).click();
  await expect(page.getByRole("article")).toHaveCount(48);
  await page.getByRole("radio", { name: "Gzymsy" }).check();
  await expect(status).toHaveText("17 produktów");
  await page.getByLabel("Cena max").fill("100");
  await expect(status).toHaveText("17 produktów"); // Nothing changes before the button.
  await page.getByRole("button", { name: "Filtruj", exact: true }).click();
  await expect(status).toHaveText("6 produktów");
  await page.getByLabel("Sortuj").selectOption("asc");
  await expect(page.getByRole("article").first()).toContainText("G15");
  await page.getByLabel("Symbol lub nazwa").fill("zzz");
  await expect(page.getByText("Żaden produkt nie spełnia tych warunków")).toBeVisible();
  await page.getByRole("button", { name: "Wyczyść filtry" }).click();
  await expect(status).toHaveText("128 produktów");
  // The slider handle sets the same value from the keyboard.
  const lowest = page.getByRole("slider", { name: "Najniższa cena" });
  await lowest.focus(); await page.keyboard.press("End");
  await expect(page.getByLabel("Cena min")).toHaveValue(await page.getByLabel("Cena max").inputValue());
  await page.getByRole("button", { name: "Filtruj", exact: true }).click();
  await expect(status).toHaveText(/^\d+ produkt/);
  await expect(status).not.toHaveText("128 produktów");
});

test("mega menu offers an enquiry and the footer shows payment methods", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Produkty" }).click();
  await page.locator("#menu-produkty").getByRole("link", { name: "Prześlij zapytanie" }).click();
  await expect(page).toHaveURL(/\/kontakt\?temat=przemysl$/);
  const pay = page.getByRole("region", { name: "Metody płatności" });
  await pay.scrollIntoViewIfNeeded();
  for (const name of [/Przelewy24/, /BLIK/]) await expect.poll(() => pay.getByRole("img", { name }).evaluate((e: HTMLImageElement) => e.naturalWidth)).toBeGreaterThan(0);
});

test("search ignores Polish diacritics and ranks exact codes first", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Szukaj produktów" }).click();
  const box = page.getByRole("searchbox", { name: "Nazwa lub symbol produktu" });
  await expect(box).toBeFocused();
  await box.fill("LW2");
  await expect(page.getByRole("dialog").getByRole("listitem").first()).toContainText("Listwa przysufitowa LW2");
  await box.fill("glowica");
  await expect(page.getByRole("dialog").getByRole("status")).toContainText("8 produktów");
  await box.fill("lk29");
  await page.getByRole("dialog").getByRole("link", { name: /LK29/ }).click();
  await expect(page).toHaveURL(/lk29/);
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("mega menu works from the keyboard", async ({ page }) => {
  await page.goto("/");
  const button = page.getByRole("button", { name: "Produkty" });
  await button.focus(); await page.keyboard.press("Enter");
  await expect(button).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(button).toHaveAttribute("aria-expanded", "false");
  await expect(button).toBeFocused();
  await button.click();
  await page.locator("#menu-produkty").getByRole("link", { name: "Gzymsy" }).click();
  await expect(page).toHaveURL(/\/produkty\/gzymsy$/);
  await expect(page.locator("#menu-produkty")).toBeHidden();
});

test("CNC milling and the installation guides are in the main menu", async ({ page }) => {
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Główna nawigacja" });
  await nav.getByRole("link", { name: "Frezowanie CNC", exact: true }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Frezowanie CNC");
  const button = nav.getByRole("button", { name: "Montaż" });
  for (const [name, title] of [["Sztukateria wewnętrzna", "Montaż sztukaterii wewnętrznej"], ["Sztukateria elewacyjna", "Montaż sztukaterii elewacyjnej"], ["Deska elewacyjna", "Montaż deski elewacyjnej"], ["Wszystkie instrukcje", "Montaż"]] as const) {
    await button.click();
    await page.locator("#menu-montaz").getByRole("link", { name, exact: true }).click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(title);
    await expect(page.locator("#menu-montaz")).toBeHidden();
  }
  await button.click(); await page.keyboard.press("Escape");
  await expect(button).toBeFocused();
});

test("gallery is in the menu, filters, loads more and opens photographs", async ({ page }) => {
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Główna nawigacja" });
  await nav.getByRole("button", { name: "Galeria" }).click();
  await page.locator("#menu-galeria").getByRole("link", { name: "Sztukateria zewnętrzna" }).click();
  await expect(page).toHaveURL(/\/galeria\/sztukateria-zewnetrzna$/);
  const items = page.getByTestId("gallery").getByRole("listitem");
  await expect(items).toHaveCount(30);
  await page.getByRole("button", { name: /Pokaż kolejne/ }).click();
  await expect(items).toHaveCount(60);
  await page.getByText("Realizacje zagraniczne").click();
  await expect(items).toHaveCount(27);
  await items.first().getByRole("button").click();
  await expect(page.getByRole("dialog")).toContainText("1 z 27");
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("dialog")).toContainText("2 z 27");
});

test("project gallery opens, moves with arrows and returns focus", async ({ page }) => {
  await page.goto("/realizacje");
  await page.getByText("Elewacje", { exact: true }).click();
  await expect(page.getByRole("radio", { name: "Elewacje", exact: true })).toBeChecked();
  const card = page.getByRole("button", { name: /Willa z kolumnowym portykiem/ });
  await card.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toContainText("1 z 5");
  await page.keyboard.press("ArrowRight");
  await expect(dialog).toContainText("2 z 5");
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(card).toBeFocused();
});

test("contact page shows both bank accounts and copies the number", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/kontakt");
  const bank = page.getByRole("region", { name: "Dane do przelewu" });
  await expect(bank).toContainText("35 1140 2017 0000 4902 1298 1672");
  await expect(bank).toContainText("PL 24 1140 2017 0000 4312 0133 4952");
  await expect(bank).toContainText("BREXPLPWMBK");
  await bank.getByRole("button", { name: "Kopiuj numer: Konto w EUR" }).click();
  await expect(bank.getByText("Skopiowano numer konta")).toBeAttached();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("PL24114020170000431201334952");
});

test("contact form validates and never sends", async ({ page }) => {
  await page.goto("/kontakt?temat=przemysl");
  await expect(page.getByLabel("Czego dotyczy zapytanie")).toHaveValue("przemysl");
  const posts: string[] = [];
  page.on("request", (r) => { if (r.method() !== "GET") posts.push(r.url()); });
  await page.getByRole("button", { name: "Wyślij zapytanie" }).click();
  await expect(page.getByText("Wpisz imię lub nazwę firmy.")).toBeVisible();
  await expect(page.getByLabel("Imię lub nazwa firmy")).toBeFocused();
  await page.getByLabel("Imię lub nazwa firmy").fill("Test");
  await page.getByLabel("E-mail").fill("test@example.com");
  await page.getByLabel("Wiadomość").fill("Potrzebuję 20 kątowników.");
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Wyślij zapytanie" }).click();
  await expect(page.getByText("wiadomość nie została wysłana")).toBeVisible();
  expect(posts).toEqual([]);
});
