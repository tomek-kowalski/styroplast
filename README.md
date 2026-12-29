# Styroplast: redesign demo

Standalone Next.js demo of a new website for Styroplast (Kielce), a manufacturer of mouldings, insulation and custom EPS/XPS shapes. It does not need WordPress to run. Orders and forms are simulated; nothing is sent.

## Run

Requires Node.js 22 or later.

```bash
npm install
npm run dev            # http://localhost:3000
```

For a client presentation use the production build, which is faster:

```bash
npm run build
npm start
```

## Check

```bash
npm run typecheck
npm run lint
npx playwright install chromium --only-shell   # once
npm test                                       # needs a finished build
npm run screenshots                            # needs the server running
npm run lighthouse                             # needs the server running and Chrome
```

## Where things are

| Path | Content |
| --- | --- |
| `src/styles/tokens.css` | All visual tokens |
| `/design-system` | Live overview of tokens and components |
| `src/data/` | Typed local content; `generated/` is written by the scripts |
| `data/image-manifest.json` | Every image: source, processing, status, photo or render |
| `data/url-map.json` | Current WordPress addresses mapped to the new routes |
| `docs/` | Audit, design concept, image plan |
| `artifacts/` | Screenshots and Lighthouse results, not uploaded to Vercel |

## Refresh content

```bash
npm run content        # REST API of styroplast.pl, cached in .cache/source
npm run images:audit   # reads WP_UPLOADS, writes the manifest
npm run images:build   # Sharp processing into public/images
npm run images:gallery # gallery photographs, list in data/gallery-sources.json
npm run images:studio  # light studio look for product renders (no AI)
npm run images:covers  # the eight category covers
```

Run `npm run content` again after `images:audit` if the set of HIT products changed. The scripts only read from WordPress. Set `WP_UPLOADS` if the media library is not at `E:/xampp/htdocs/splast/wp-content/uploads/`.

## Not included

Payments, real orders, accounts and a CMS. The site blocks search engines (`robots.txt`, meta tag and header); remove all three before a real launch.
