# Design concept

## Idea: the cut

Styroplast draws a profile and a hot wire cuts it out of a block of foam. The homepage opens with exactly that: the white text block is the cross-section of cornice G12, traced from the client's technical drawing, cut out of a photograph of a real project. The orange line is the wire. It runs along the profile once, on load, and is the only automatic motion on the site.

Everything else stays quiet so that this and the photographs carry the character.

## Colour

| Token | Value | Source |
| --- | --- | --- |
| Żar | `#F16522` | Sampled from the logo. Actions and the cut line only. |
| Grafit | `#2F3334` | The exact background of the client's product renders, so they sit in the page without a visible frame. |
| Styropian, Tynk | `#FFFFFF`, `#F3F4F3` | Raw foam and primed plaster. |
| Hydrostyr | `#D3E4EE` | The pale blue of XPS and Hydrostyr boards. Marks the industrial zone and nothing else. |

White on the logo orange fails contrast, so orange buttons carry graphite text. Orange text on light grounds uses the darker `#B8430C`.

The existing logo is white and orange, so it needs a dark ground. That is why the header and footer are graphite.

## Type

Archivo, one variable family in three widths: wide for headings, normal for reading, narrow for sizes and prices. Width does the work a second typeface usually does.

## Layout

- Photographs and panels are cut square; only things you press have the 6 px radius of the logo mark.
- Asymmetric 12-column grids with captions under images, not over them.
- Product lists show the render, then the technical drawing on hover or focus.
- Mobile has its own hero (profile above, text below), full-screen menu and collapsible filters.

## Decisions that differ from the brief

- **Location.** Built in `E:/react/projects/styroplast` as requested in the task, not in `styroplast-redesign`.
- **No Motion library.** The brief allows it "where appropriate". The one animation is a CSS stroke, which saves client JavaScript.
- **TypeScript 6 instead of 7.** `eslint-config-next` 16.5 supports versions below 6.1.
- **Extra page `/konto`** so the account icon leads somewhere.
- **Article covers** come from the existing blog. Several look like stock or generated images; they are used only as article illustrations and flagged in the manifest.

## Quality targets

Lighthouse, production build on localhost with a warm image cache:

| Page | Device | Performance | Accessibility | LCP | CLS |
| --- | --- | --- | --- | --- | --- |
| `/` | mobile | 93 | 100 | 1.1 s | 0 |
| `/produkty/gzymsy` | mobile | 97 | 100 | 1.2 s | 0 |
| `/produkt/listwa-przysufitowa-lw7` | mobile | 97 | 100 | 1.1 s | 0 |
| `/dla-przemyslu` | mobile | 98 | 100 | 1.1 s | 0 |
| `/` | desktop | 100 | 100 | 0.4 s | 0 |

The SEO category shows 69 because the demo is deliberately closed to search engines; that is the only failing check. On a first visit, while the server is still encoding images, the category page measured LCP 2.7 s.
