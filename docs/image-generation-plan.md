# Image processing and AI plan

## Status

- 694 images selected and processed with Sharp only (crop, colour balance, trimming empty margins, resizing, WebP). None of this is AI.
- **No AI image has been generated.** `public/images/generated/` is empty.
- 279 images are queued for optional AI enhancement: 24 project and industrial photographs, 255 product images. Their status in `data/image-manifest.json` is `awaiting-ai-approval`. The demo works without them.

## Why nothing was generated

The only image generator available in this environment is Vercel AI Gateway, which bills per image. The brief forbids paid services without approval, so it was not called. Canva and Figma connectors exist but are not signed in.

## Already done without AI

| Task | Images |
| --- | --- |
| Old logo cropped out of interior renders | 196 |
| HIT badge covered, badge clear of the product | 2 |
| HIT badge cropped away, moulding runs out of the frame | 22 |
| Colour corrected | 1 |
| Technical drawings, margins trimmed only | 256 |

## Needs a person or a new photograph

- **Bonia B3** and **Wspornik WE7**: the HIT badge covers part of the product and no clean file exists. Ask the client for the original renders.
- **Factory and team**: no photographs that can be confirmed as the client's premises were found; the ones on the site are iStock files or undocumented. Commission a short shoot. Do not generate these.
- **Interior project "Dom z sufitami LED"** and older façades are 800–1,024 px wide. Ask for the originals before upscaling.

## Rules for the AI pass

1. Edit from the reference image; no text-to-image.
2. Never touch technical drawings (`kind: "drawing"`).
3. Compare every product result with its drawing. Reject any change in profile, proportions or step count.
4. Files go to `public/images/generated/` with `isAiVisualisation: true`, and the interface labels them "Wizualizacja".
5. Generated scenes never appear under Realizacje.

## Queue 1: photographs

- `przedpokoj-panele` (768 × 1024), prompt A: Przedpokój ze sztukaterią ścienną i ciemnymi drzwiami wejściowymi
- `konsola-panele` (769 × 1024), prompt A: Konsola na tle ściany z listwowymi ramami
- `kominek-panele` (768 × 1024), prompt A: Biały kominek ze sztukaterią i żółtymi kwiatami
- `sufit-led` (1024 × 680), prompt A: Sufit podwieszany z listwą i ciepłym oświetleniem LED
- `sciana-led` (1024 × 680), prompt A: Ściana doświetlona od góry taśmą LED ukrytą za listwą
- `sufit-kuchnia` (1024 × 680), prompt A: Kuchnia z wielostopniowym sufitem wykończonym listwami
- `sufit-luk` (1024 × 680), prompt A: Sufit z łukowym uskokiem obłożonym listwą
- `recepcja` (1024 × 768), prompt A: Recepcja centrum konferencyjnego z kolumnami i kasetonowym sufitem
- `willa-front` (1024 × 680), prompt A: Biała willa z kolumnowym portykiem, gzymsami i boniami
- `willa-ogrod` (1024 × 680), prompt A: Elewacja ogrodowa willi z balkonem wspartym na kolumnach
- `willa-balkon` (1024 × 680), prompt A: Półokrągły balkon z profilowanym gzymsem
- `willa-ryzalit` (1024 × 680), prompt A: Zaokrąglony ryzalit z opaskami okiennymi
- `willa-taras` (1024 × 680), prompt A: Taras willi z obramowaniami okien i boniami na narożnikach
- `okno-lukowe` (800 × 600), prompt A: Półokrągłe okno z profilowaną archiwoltą
- `portal-nisze` (800 × 600), prompt A: Wejście do rezydencji z niszami i archiwoltami
- `rezydencja-ogrod` (800 × 600), prompt A: Rezydencja z zielonym dachem od strony ogrodu
- `deska-naroznik` (1024 × 680), prompt A: Deska elewacyjna w kolorze ciemnego drewna w narożniku budynku
- `deska-dom` (1024 × 680), prompt A: Dom jednorodzinny z pasem deski elewacyjnej pod okapem
- `deska-okap` (1024 × 680), prompt A: Pas deski elewacyjnej pod okapem dachu
- `deska-okno` (1024 × 576), prompt A: Deska elewacyjna przy oknie narożnym
- `cieply-parapet` (800 × 1067), prompt B: Profil ciepłego parapetu z przekrojem okna
- `szalunek-1` (1000 × 750), prompt B: Szalunek tracony z niebieskich kształtek na obrysie fundamentu
- `szalunek-2` (1000 × 750), prompt B: Narożniki szalunku traconego ułożone na budowie
- `targi-stoisko` (800 × 534), prompt A: Stoisko Styroplast w formie domu na targach w Kielcach

**Prompt A**

> Transform the supplied reference into a high-end photorealistic architectural photograph. Preserve the architectural geometry and decorative moulding profiles. Use natural daylight, physically accurate shadows, realistic wall textures, balanced exposure and professional architectural photography. Avoid artificial CGI appearance and exaggerated luxury.

**Prompt B**

> Enhance the supplied industrial product photograph with realistic material textures, precise edges, controlled professional lighting and a clean technical composition. Preserve the exact manufactured component and its proportions.

## Queue 2: product images

Start with the eight products featured on the homepage, review, then continue by category.

- postument-prostokatny: 1
- postument-prostokatny-ryflowany: 1
- postument-okragly-ryflowany: 1
- postument-okragly: 1
- listwa-wokolokienna: 31
- zestaw-pilastrow: 4
- listwa-scienna-plaska: 10
- listwa-przypodlogowa-mdf: 5
- listwa-led-oswietlajaca-sciane: 21
- deska-elewacyjna: 2
- deska-elewacyjna-155-slim: 1
- nadokiennik: 6
- podokiennik: 17
- listwa-led-oswietlajaca-sufit: 21
- listwa-maskujaca-karnisz: 22
- ozdoba-walentynkowa: 2
- ozdoba-bozonarodzeniowa: 4
- ozdoba-komunijna: 3
- litery: 1
- ozdoba-wielkanocna: 3
- ksztaltka-styropianowa: 6
- otulina-izolacyjna: 3
- trzon-pilastra: 4
- glowica-pilastra: 4
- baza-pilastra: 4
- wspornik: 7
- zwornik: 6
- trzon-kolumny: 5
- glowica-kolumny: 4
- baza-kolumny: 4
- bonia: 5
- gzyms: 17
- listwa-do-boniowania: 7
- listwa-przysufitowa: 22

**Prompt for all product images**

> Create a professional studio product photograph from the supplied reference. Preserve the exact product geometry, profile, cross-section and material. Use a neutral background, soft directional studio lighting, realistic contact shadows and accurate EPS/XPS surface texture. Do not introduce additional product details or alter the shape.
