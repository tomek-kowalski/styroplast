# Website audit: styroplast.pl

Audited 28 December 2026. The local copy (`localhost/splast`) and production hold the same site. After the first requests, the remaining content was read from production: the local install was in the middle of an automatic plugin update and WP-Cron runs on every visit, so further HTTP requests could have caused writes. The media library was read from disk only.

## Measured (production, Playwright, 1440 px; last column 390 px)

| Page | Requests | Scripts | Stylesheets | DOM nodes | h1 | Images without alt | Mobile page height, px |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | 151 | 84 | 79 | 1638 | 0 | 25 / 40 | 14,531 |
| `/eps-a-xps/` | 153 | 102 | 77 | 1413 | 1 | 10 / 11 | 15,060 |
| `/galeria/sztukateria-zewnetrzna/` | 131 | 85 | 64 | 3050 | 1 | 10 / 312 | 110,373 |
| `/kategoria-produktu/sztukateria-wewnetrzna-xps/listwy-przysufitowe-lw/` | 170 | 96 | 93 | 1916 | 1 | 32 / 32 | 18,917 |
| `/kontakt/` | 135 | 87 | 65 | 1219 | 1 | 12 / 12 | 5,924 |
| `/ksztaltki-styropianowe/` | 174 | 95 | 88 | 1777 | 1 | 17 / 63 | 32,719 |
| `/o-firmie/` | 121 | 78 | 63 | 1093 | 1 | 13 / 14 | 7,046 |
| `/porady/` | 130 | 81 | 68 | 1520 | 1 | 12 / 30 | 16,476 |
| `/produkt/listwa-przysufitowa-lw7/` | 188 | 98 | 98 | 1571 | 1 | 16 / 24 | – |

Raw data: `data/website-audit.json`. The mobile product page returned an interstitial instead of the page, so it is not used.

## Content inventory

- 257 products, 2,263 priced variants, 35 categories, 48 pages, 55 articles, about 550 gallery photographs.
- 101 interior products (XPS, MDF), 128 façade products (EPS 200), 6 shapes, 3 façade boards, 4 pedestals, 13 seasonal items, 2 accessories.
- 10 products have no price (KSZ1–6, PZ1–4); the shop API returns 0 for them.

## Findings and what the redesign does

| Finding | Redesign |
| --- | --- |
| The hero splits into two equal banners with text over busy photographs. Nothing says "manufacturer". | One message, one real project photograph, cut by the cross-section of the client's own cornice. |
| The homepage has no `h1`. | One `h1` on every page, covered by tests. |
| Navigation has ten top-level items; industrial services sit in three places (Dla firm, Frezowanie CNC, Kształtki). | Six items. Industry is one section with its own colour and contact path. |
| LW, LG, LD and LK share profile numbers, but the shop never says so. | A "one pattern, four uses" selector on the homepage; sibling profiles linked from each product page. |
| Technical drawings are hidden at the end of product galleries. | Drawings appear on hover in every list and in the product gallery. |
| Many profiles come in up to 29 sizes with different prices. | The size list includes prices, plus a full table of sizes and prices. |
| Ten products have no price in the shop data. | "Wycena indywidualna" with a pre-filled enquiry instead of a cart button. |
| The façade gallery is one page with about 300 photographs. | Twelve curated projects with a filter and lightbox. |
| Product renders carry the previous logo ("Magia styropianu") and a red "HIT!" badge. | Cropped or covered where the product is not affected. See the image plan. |
| Factory images on O firmie and Kształtki are iStock files (by file name). The homepage factory image looks like the same series, but its origin is not documented. | Not used. Only the client's own photographs of products and projects. |

## Points for the client to confirm

1. **Award.** The site says "Laureat Orłów Polskiego Budownictwa". The plaque says *Wyróżnienie*, 2008, category "usługi dla budownictwa". The demo uses the wording on the plaque.
2. **Cornice G12.** The drawing shows 265 × 200 mm; the shop sells it as 300 × 300 mm.
3. **"Najniższa cena na rynku"** and similar claims were left out because nothing supports them.
4. **Shipping.** Rates are published only for pedestals, so the cart says delivery is agreed with the order.
5. **Lead times** differ for products marked HIT. The demo derives the mark from the badge in the photograph; a proper field in the shop would be safer.
6. **Ciepły parapet** is described as "niepalny" (non-combustible). Polystyrene is combustible, so the claim was not carried over and should be checked on the live site.
7. **Abroad projects** are labelled so because of their file names ("za_granica"). Locations are unknown.
