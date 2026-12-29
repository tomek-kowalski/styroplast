# Asset optimisation report

28 December 2026. Sizes are in MB of 1,048,576 bytes.

## Result

| | Before | After optimisation |
| --- | ---: | ---: |
| Whole folder on disk, including dependencies and caches | about 0.9 GB | not a target |
| Project size (tracked files; dependencies, Git and caches excluded) | 46.5 MB | 10.5 MB |
| of which review screenshots in `artifacts/` | 34.5 MB | 0 MB |
| Files needed to build and run the site | about 12 MB | about 10 MB |
| Image files in `public/` | 695 | 686 |
| Images removed | | 9 |
| Total image size | 10.0 MB | 8.5 MB |
| Vercel deployment output | not measured | 58.6 MB (calculated) |

The limit of 30 MB is met.

A separate image-replacement attempt was made at the same time. The owner rejected it and it was removed completely; no file or reference from it remains.

## Where the 1 GB came from

| Folder | Size | Part of the project |
| --- | ---: | --- |
| `node_modules` | 577 MB | no |
| `.next` | about 125 MB | no |
| `.git` | 117 MB | no |
| `.cache` | 39 MB | no |
| `artifacts` | 35 MB | tracked in Git, not needed by the site |
| everything else | about 14 MB | yes |

The WordPress media library was never copied into the project.

## What changed

- Images re-encoded from the WordPress originals, which were only read. Largest width: hero 1920, category banners 1440, galleries 1200, narrow portraits 1000, products 800. Article covers stay at up to 1400, because the article page shows them that wide.
- Two unreferenced images removed: `deska-okno`, `cnc-maszyna`.
- Seven byte-identical copies removed. The products concerned now share one file. `npm run images:build` does this automatically.
- The review screenshots were removed from `artifacts/`. The old PNG files remain in Git history. `npm run screenshots` creates new ones, now as JPEG (about 12 MB).
- The unused 2400 px responsive size was removed from `next.config.ts`.
- `.vercelignore` keeps `artifacts`, `data`, `docs`, `scripts` and `tests` out of the Vercel upload.

No unused fonts, icons or runtime libraries were found. The build contains three font files, 0.2 MB in total. No image is loaded from an external host.

## Image count: full catalogue kept

The catalogue has 257 products, each with its own page. 641 of the original 694 catalogue entries are pictures or technical drawings of products and article covers. With 15–20 images, most product pages would show a wrong product, a placeholder or nothing, which the brief also forbids. The size limit does not require the cut. The owner decided on 28 December 2026 to keep all images.

## Vercel deployment output

58.6 MB: 45.1 MB of prerendered pages (1,573 files), 8.5 MB `public`, 0.9 MB static assets, 4.1 MB server code. Most of it is text for about 300 pages, not images.

This is calculated from the files and traces of `next build`. `vercel build` could not run on this computer: Windows refused to create symbolic links. Nothing was deployed. The first real deployment will show Vercel's own figure.

## Checks (final state)

- Production build, typecheck and lint: passed.
- 314 routes and 686 image addresses requested: all returned 200.
- 113 responsive variants sampled: all served as AVIF.
- 34 of 34 Playwright tests passed. They check 16 pages for console errors and broken images, and for overflow at six widths from 375 to 1920 px.
- These checks ran on a separate copy of the project.
- Four images compared side by side with the previous versions: no visible difference.

## Update: shop layout, 28 December 2026

The figures above describe the state before this change.

- Three category covers added in `public/images/categories/`, 43 KB in total: Postumenty (cropped client photograph), Ozdoby okolicznościowe and Akcesoria do montażu (real product pictures arranged side by side with Sharp, nothing generated). `scripts/category-covers.ts` builds them as part of `npm run images:build`.
- Image files in `public/`: 689, 8.5 MB.
- Project size: 13.4 MB, including 2.8 MB of new homepage screenshots.
- Vercel deployment output, calculated: 62.5 MB.
- 41 of 41 Playwright tests passed, and all 314 routes returned 200.

## Update: CNC milling and installation pages, 29 December 2026

- Five pages from the original site restored: `/frezowanie-cnc`, `/montaz` and three guides below it.
- 36 images added, 0.9 MB. The larger guide photographs were copied out of the client's own PDF instructions by `scripts/guide-images.ts`; nothing was generated or upscaled.
- Image files in `public/`: 725, 9.4 MB. Project size: 14.3 MB. Vercel deployment output, calculated: 64.9 MB.
- 48 of 48 Playwright tests passed, and all 319 routes and 725 images loaded.

## Update: gallery, 29 December 2026

- The gallery from the original site is back at `/galeria` with its four sections: 514 photographs, 11.6 MB. `npm run images:gallery` rebuilds them from `data/gallery-sources.json`.
- 11 of the 525 original photographs were left out: church and school events that show crowds and children rather than products.
- Image files in `public/`: 1,239, 21.0 MB. Project size: 26.0 MB of the 30 MB limit. Vercel deployment output, calculated: 78.2 MB.
- 55 of 55 Playwright tests passed, and all 324 routes and 1,239 images loaded.
