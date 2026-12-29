# Image redesign report

29 December 2026. Sizes are in MB of 1,048,576 bytes.

## Existing generated images

None. The brief expected generated category and product images, but the project contained no AI images: `public/images/generated/` is empty and the manifest lists none. An earlier AI set was removed at the owner's request on 28 December. So there was nothing to retain, and **no image described here is AI-generated or AI-enhanced**. No paid service was used.

## What was done

Everything below is ordinary image processing with Sharp on files already in the project. Nothing was taken from WordPress.

| Group | Files | Change |
| --- | ---: | --- |
| Renders on the dark flat background | 146 | Product separated from the background and placed on warm white, brightened to white foam, soft shadow, fine matte grain |
| Room renders of interior profiles | 197 | Relit: white profile, lighter neutral walls, LED light and wood keep their colour |
| Category covers | 8 | All 4:3, 800 × 600, one colour grade. Five new crops, three rebuilt |
| Photographs of pedestals and façade boards | unchanged | Already real or studio pictures |
| Technical drawings | 254, unchanged | Never processed |

Scripts: `npm run images:studio` (each picture is treated once and marked in the manifest) and `npm run images:covers`.

## Category covers

| Category | Source | KB |
| --- | --- | ---: |
| Sztukateria wewnętrzna XPS | photograph, hall with wall mouldings | 11 |
| Sztukateria elewacyjna | photograph, villa | 75 |
| Deska elewacyjna styropianowa | photograph, façade board | 18 |
| Kształtki styropianowe | photograph, cut EPS parts | 19 |
| Otuliny izolacyjne | photograph, insulation halves | 44 |
| Postumenty | photograph, four models | 18 |
| Ozdoby okolicznościowe | four studio product pictures | 9 |
| Akcesoria do montażu | two product packshots | 10 |

Six are the client's own photographs. Ozdoby shows four product pictures and Akcesoria two, arranged side by side. Several files are below the suggested 60 KB because the subjects are smooth; they were not enlarged to reach a number.

## Product geometry

- Every product keeps its own pixels; only background, tone, shadow and grain change. No shape was redrawn.
- All 343 files kept their exact dimensions.
- The strong edges of each picture were compared before and after. Median: 100% found again in both groups. Nine files scored between 87% and 95%. The lowest ones were checked by eye: the shape is the same, and the missing edges are white product against the now light background.

## Needs further work

1. **Black outline on interior profiles** (series LW, LG, LD, LK, LM and similar, 101 main pictures). The original renders have a drawn line around the cut end, so they still look partly like technical renders. Removing it means repainting the product edge, which needs reference-based AI editing or new renders without the line.
2. **HIT badge on Wspornik WE7 and Bonia B3.** The badge covers part of the product. Needs the clean render from the client.
3. **Kształtka KSZ6.** The only source is 200 × 150 px.
4. **Interior profiles have a room background**, not the plain studio one, for the same reason as point 1.

The best fix for all four is the original 3D files or renders from whoever made them.

## Sizes

- Product pictures: 4.5 MB, median about 5 KB for treated files, largest 60 KB.
- Category covers: 0.2 MB.
- Deployable application (without review screenshots): 23.4 MB. Whole project with 14 screenshots: 29.2 MB. Limit: 30 MB.
- Vercel deployment output, calculated: 78.4 MB, mostly prerendered pages.

## Checks

TypeScript, ESLint and production build passed. 55 of 55 Playwright tests passed. All 324 routes and 1,244 images loaded. Reviewed on desktop and mobile; screenshots are in `artifacts/screenshots/`.

## Update: AI edits with Codex, 29 December 2026

The owner approved editing with Codex on the existing ChatGPT login. No API key and no paid service was used. This replaces the statement above that no image is AI-generated: **93 catalogue entries now use an AI-edited main picture** (92 files). They are listed in `data/edited-images.json` and marked `isAiVisualisation: true` in the manifest.

- **Purpose:** remove the drawn black outline from interior profiles and the HIT badge from WE7 and B3, on the same studio backdrop as the rest of the catalogue.
- **Input:** the original render, the technical cross-section where one exists, and one studio picture as a style reference.
- **Shape check:** every result was compared with its original side by side, with an edge comparison as a guide. The 33 riskiest profiles were also enlarged at the cut end.
- **Rejected:** LD27, LG27, LW27 (curved lip at the bottom simplified), LG21 and LM17 (small steps differ). They keep the relit original.
- **Not done yet:** LG22, LW2, LW3, LW4, LW5 and KSZ6; the ChatGPT plan reached its limit. They also keep the relit original.
- **Redrawn parts:** the corners of WE7 and B3 that the badge had covered. Please compare them with the real products.
- Technical drawings and photographs were not touched.

Files are 800 × 600 WebP. Project size: 28.7 MB with screenshots, 22.9 MB without. Vercel deployment output, calculated: 80.0 MB. 56 of 56 tests passed; all 324 routes and 1,244 images loaded.
