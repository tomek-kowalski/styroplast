# Styroplast — Complete Website Redesign Concept

## 1. Project objective

Create a fully functional, visually sophisticated website redesign demo for Styroplast, a Polish manufacturer of architectural decorative elements, expanded polystyrene products, insulation components and custom industrial shapes.

Existing website:

- Local WordPress installation: http://localhost/splast/
- Production website: https://styroplast.pl/
- Local WordPress directory: E:/xampp/htdocs/splast/
- Existing technology: WordPress, WooCommerce, WoodMart and Elementor.

The local and production websites represent the same existing website.

The objective is to present a completely new visual concept to the client before implementing the final redesign.

This is not a WordPress migration project.

Create an independent Next.js application. Do not modify the existing WordPress installation, database, theme, plugins, media library or production website.

## 2. Initial website audit

Before implementing anything, perform a comprehensive audit of the existing website.

Use browser automation, preferably Playwright, to inspect the local website and compare it with the production website where necessary.

Analyse:

- Homepage.
- Main navigation and mega menu.
- Product categories and subcategories.
- WooCommerce product pages.
- Product listing pages.
- Company information.
- Industrial manufacturing services.
- Custom polystyrene shapes.
- Insulation products.
- Gallery and completed projects.
- Blog and technical articles.
- Contact page.
- Existing logo and corporate identity.
- Existing media assets.
- Desktop and mobile layouts.

Use the actual company information, product names, categories, descriptions and images.

Do not invent products, prices, certifications, company statistics, manufacturing capabilities or customer testimonials.

Create `docs/website-audit.md` documenting the findings and proposed improvements.

Do not reproduce the existing WoodMart or Elementor layout.

## 3. Technology stack

Use:

- Next.js with App Router.
- TypeScript with strict mode.
- React.
- Tailwind CSS.
- CSS custom properties for design tokens.
- Lucide React for interface icons.
- Next.js Image component.
- Motion for subtle animations where appropriate.
- ESLint.
- Playwright for browser testing.

Use current stable, mutually compatible package versions.

Create the project in a separate directory outside the existing WordPress installation.

Suggested directory:

`E:/react/projects/styroplast-redesign`

Use port 3000 or another available port.

The application must work independently of WordPress at runtime.

Extract the necessary content into structured, strongly typed local data files.

Do not introduce a database, authentication backend or WooCommerce integration at this stage.

## 4. Design philosophy

Create a premium architectural and industrial manufacturer website.

The visual quality should be comparable to contemporary European architectural materials manufacturers and professional interior design brands.

The website must not look like:

- A standard WordPress template.
- A generic WooCommerce theme.
- A generic AI-generated SaaS landing page.
- A conventional Bootstrap website.
- A collection of excessively rounded cards.

Use:

- Strong editorial typography.
- Large architectural photography.
- Generous whitespace.
- Sophisticated asymmetric layouts.
- Structured editorial grids.
- Clear visual hierarchy.
- Subtle borders.
- Restrained shadows.
- High-quality product presentation.
- Consistent image compositions.
- Precise alignment.
- Modern industrial aesthetics.

Avoid:

- Excessive gradients.
- Glassmorphism.
- Decorative floating elements.
- Excessive pill-shaped components.
- Unnecessary animations.
- Artificial-looking stock photography.
- Generic illustrations.
- Excessive use of carousels.
- Overcrowded product grids.

Retain the existing Styroplast logo.

Analyse the existing logo and derive a suitable modern colour palette from its brand identity.

Combine brand colours with neutral architectural colours, warm whites, light grey and graphite where appropriate.

Do not introduce unrelated brand colours without a clear design justification.

## 5. Design system

Build a reusable design system before implementing individual pages.

Define:

- Primary and secondary brand colours.
- Neutral colour scale.
- Typography scale.
- Heading hierarchy.
- Container widths.
- Responsive breakpoints.
- Spacing scale.
- Border radii.
- Buttons and links.
- Form controls.
- Product cards.
- Category cards.
- Image aspect ratios.
- Navigation components.
- Section layouts.
- Animation durations and easing.

Use CSS variables as the single source of truth for visual tokens.

Create a `/design-system` route displaying the implemented components for internal review.

## 6. Homepage

Design a completely new homepage with the following sections.

### Header

Create a modern, compact header containing:

- Existing Styroplast logo.
- Main navigation.
- Product mega menu.
- Product search.
- Account icon.
- Shopping cart with item counter.
- Contact access.

Organise the navigation around the actual product portfolio.

Suggested navigation:

- Produkty
- Dla przemysłu
- Realizacje
- Inspiracje i porady
- O firmie
- Kontakt

Verify the final navigation against the existing website.

Implement a responsive mobile navigation with expandable product categories.

### Hero section

Create a visually impressive hero using large photorealistic architectural photography.

The hero should communicate that Styroplast is a manufacturer, not merely an online retailer.

Suggested Polish headline:

**Forma. Precyzja. Możliwości.**

Supporting text:

Producent sztukaterii architektonicznej, elementów izolacyjnych i kształtek styropianowych na indywidualne zamówienie.

Primary CTA:

`Poznaj naszą ofertę`

Secondary CTA:

`Rozwiązania dla przemysłu`

The headline and copy may be refined after analysing the existing company positioning.

Do not use a generic automatic slider as the main hero.

### Main product categories

Present the actual main product categories in a large, visually sophisticated editorial grid.

Include:

- Sztukateria wewnętrzna XPS.
- Sztukateria elewacyjna.
- Kształtki styropianowe.
- Otuliny izolacyjne.
- Deska elewacyjna styropianowa.
- Other existing categories where appropriate.

Each category must have:

- Dedicated high-quality photography.
- Category name.
- Short description.
- Clear navigation link.
- Consistent but visually interesting layout.

### Architectural applications

Create an inspiration-driven section showing products in realistic architectural environments:

- Modern living rooms.
- Classic interiors.
- Ceiling mouldings.
- Wall mouldings.
- Indirect LED lighting.
- Curtain masking profiles.
- Building facades.
- Window surrounds.
- Exterior architectural details.

Use actual Styroplast product references wherever possible.

### Industrial manufacturing

Create a visually distinct section dedicated to industrial customers.

Use a more technical visual language while retaining the same brand identity.

Present verified capabilities related to:

- Custom polystyrene shapes.
- Industrial components.
- Protective packaging.
- Insulation.
- Custom manufacturing.
- Individual projects.

Use real manufacturing photographs where available.

Provide a CTA:

`Skontaktuj się z działem technicznym`

### Featured products

Display selected real WooCommerce products.

Include:

- Product photography.
- Product name.
- Product code where available.
- Actual price where available.
- Product category.
- Product details link.
- Mock add-to-cart functionality.

Avoid overwhelming the homepage with products.

### Company section

Present Styroplast as an established manufacturer based in Kielce.

Use verified company information and existing photographs.

Do not invent manufacturing statistics, years of experience, production volumes or awards.

### Completed projects

Create a premium architectural gallery.

Use actual completed project photographs from the existing website.

Implement an accessible image lightbox.

AI-generated architectural visualisations must not be presented as actual completed projects.

### Inspiration and technical advice

Present selected articles from the existing blog.

Use improved editorial photography and modern article cards.

### Contact CTA

Create a visually strong contact section for both retail and industrial customers.

### Footer

Include:

- Product categories.
- Company navigation.
- Contact details.
- Customer service.
- Technical documentation.
- Existing policy links.
- Copyright.
- Social links only where verified.

## 7. Additional demo pages

The demo must not consist exclusively of a homepage.

Implement representative pages demonstrating the complete proposed visual system.

Required routes:

- `/`
- `/produkty`
- `/produkty/[category]`
- `/produkt/[slug]`
- `/dla-przemyslu`
- `/ksztaltki-styropianowe`
- `/realizacje`
- `/inspiracje`
- `/inspiracje/[slug]`
- `/o-firmie`
- `/kontakt`
- `/koszyk`
- `/design-system`

Create representative product category pages for architectural decoration and industrial products.

Use actual existing product data.

Implement functional navigation, breadcrumbs, search, product filters, image galleries and a mock shopping cart.

The cart should support:

- Adding products.
- Removing products.
- Changing quantities.
- Calculating subtotals.
- Local persistence.

Do not implement payment processing or real order submission.

## 8. Image redesign and AI processing

Photography is a fundamental part of this redesign.

Most existing website images are already available in WebP format.

Do not convert WebP images back into JPEG merely for processing or reuse.

Audit the existing media library:

`E:/xampp/htdocs/splast/wp-content/uploads/`

Identify images actually used on the website, including images referenced by Elementor, WooCommerce, CSS backgrounds and WoodMart components.

Do not blindly copy the entire WordPress media library.

Classify selected images into:

1. Architectural interiors.
2. Architectural exteriors.
3. Product photography.
4. Industrial components.
5. Manufacturing facilities.
6. Completed projects.
7. Blog photography.
8. Technical drawings and product diagrams.

For every selected image, determine whether it should be:

- Reused unchanged.
- Cropped or recomposed.
- Colour corrected.
- Upscaled.
- Enhanced using AI.
- Replaced with a photorealistic reference-based visualisation.
- Preserved as a technical reference.

Create an image asset manifest containing:

- Original file path.
- Original URL.
- Image category.
- Current dimensions.
- Intended destination.
- Required aspect ratio.
- Proposed processing method.
- AI processing prompt.
- Processing status.
- Whether the result is a real photograph or an AI visualisation.

Store the manifest in:

`data/image-manifest.json`

### AI processing requirements

Inspect available image-generation and image-editing tools, MCP servers and configured APIs.

If an appropriate image-editing tool is available, use it to create a representative set of improved images.

Prefer reference-based image editing over unrestricted text-to-image generation.

The objective is to improve photographic realism while preserving the original product.

For product photographs, preserve:

- Exact product geometry.
- Profile shape.
- Cross-section.
- Dimensions and proportions.
- Surface characteristics.
- Material identity.
- Product-specific details.

Improve:

- Lighting.
- Shadows.
- Background.
- Camera perspective where appropriate.
- Surface realism.
- Colour balance.
- Image clarity.
- Overall photographic quality.

Do not make EPS or XPS products look like marble, metal, plaster or wood unless that is the verified intended finish.

Do not modify technical drawings using generative AI.

Do not fabricate manufacturing facilities or present generated images as actual Styroplast premises.

Do not present generated architectural environments as verified completed projects.

### Image processing examples

For architectural imagery:

"Transform the supplied reference into a high-end photorealistic architectural photograph. Preserve the architectural geometry and decorative moulding profiles. Use natural daylight, physically accurate shadows, realistic wall textures, balanced exposure and professional architectural photography. Avoid artificial CGI appearance and exaggerated luxury."

For product imagery:

"Create a professional studio product photograph from the supplied reference. Preserve the exact product geometry, profile, cross-section and material. Use a neutral background, soft directional studio lighting, realistic contact shadows and accurate EPS/XPS surface texture. Do not introduce additional product details or alter the shape."

For industrial imagery:

"Enhance the supplied industrial product photograph with realistic material textures, precise edges, controlled professional lighting and a clean technical composition. Preserve the exact manufactured component and its proportions."

### Image storage

Use separate directories:

- `public/images/original/`
- `public/images/enhanced/`
- `public/images/generated/`
- `public/images/products/`
- `public/images/technical/`

Preserve original assets.

Never overwrite WordPress media files.

Optimise final assets to WebP or AVIF where appropriate.

Use Sharp for deterministic image processing, resizing and optimisation.

Do not describe Sharp processing as generative AI enhancement.

If no AI image-processing tool is available, continue building the demo using the best available original images.

Prepare a complete image-generation queue in:

`docs/image-generation-plan.md`

Clearly report which images still require external AI processing.

Do not silently substitute unrelated stock photography.

Do not purchase credits, activate paid services or incur external API costs without approval.

## 9. Architecture

Use a modular project structure:

```text
src/
  app/
  components/
    layout/
    navigation/
    home/
    products/
    categories/
    industrial/
    gallery/
    articles/
    cart/
    ui/
  data/
  hooks/
  lib/
  styles/
  types/

public/
  images/

data/
  image-manifest.json

scripts/
  audit-website.ts
  extract-content.ts
  audit-images.ts
  optimise-images.ts

docs/
  website-audit.md
  design-concept.md
  image-generation-plan.md

tests/
  e2e/
```

Separate presentation, data, business logic and application state.

Avoid monolithic page components.

Use Server Components by default.

Use Client Components only where interactivity is required.

Create reusable TypeScript interfaces for products, categories, articles, navigation, images and company information.

## 10. Responsive design

The website must be designed independently for desktop, tablet and mobile.

Do not simply shrink desktop layouts.

Verify at:

- 375px.
- 390px.
- 768px.
- 1024px.
- 1440px.
- 1920px.

Ensure:

- No horizontal overflow.
- Appropriate typography.
- Touch-friendly controls.
- Functional mobile navigation.
- Correct image cropping.
- Accessible product filters.
- Consistent spacing.
- Functional cart.
- Readable technical specifications.

## 11. Performance and accessibility

Target:

- Lighthouse performance score of at least 90.
- Lighthouse accessibility score of at least 95.
- LCP below 2.5 seconds under representative test conditions.
- CLS below 0.1.
- Minimal client-side JavaScript.
- Proper image loading priorities.
- Responsive image sizes.
- Semantic HTML.
- Keyboard navigation.
- Visible focus states.
- Accessible menus and dialogs.
- Reduced-motion support.

Measure the actual results rather than claiming that targets have been achieved without testing.

## 12. SEO

Although this is a demonstration, prepare a production-compatible SEO architecture.

Implement:

- Metadata API.
- Page-specific titles and descriptions.
- Semantic heading hierarchy.
- Breadcrumbs.
- Open Graph metadata.
- Product structured data where supported by verified product information.
- Organisation structured data.
- Descriptive image alt attributes.

Prevent the demo from being indexed by search engines.

Preserve a mapping between existing WordPress URLs and proposed Next.js routes for potential future implementation.

## 13. Testing and visual review

After implementation:

1. Run TypeScript checks.
2. Run ESLint.
3. Run production build.
4. Run Playwright tests.
5. Test all navigation links.
6. Test mobile navigation.
7. Test product filters and search.
8. Test shopping cart.
9. Check for broken images.
10. Check browser console errors.
11. Capture desktop and mobile screenshots.
12. Visually inspect the screenshots.
13. Correct identified visual and functional problems.

Store screenshots in:

`artifacts/screenshots/`

Capture full-page screenshots of the homepage and representative category, product, industrial and contact pages.

Do not consider the project complete merely because the production build passes.

The primary acceptance criterion is visual quality.

## 14. Deliverables

Deliver:

- Complete standalone Next.js application.
- Responsive homepage.
- Representative redesigned subpages.
- Functional mock e-commerce interface.
- Reusable design system.
- Structured product and company data.
- Selected original and enhanced images.
- Image asset manifest.
- AI image-processing plan.
- Website audit.
- Design concept documentation.
- Desktop and mobile screenshots.
- Test results.
- README with local development instructions.

The entire public-facing interface must be in Polish.

Technical documentation and source code may be in English.

Do not deploy the application publicly or modify the existing website.

## 15. Execution

Begin by inspecting the existing local website and media assets.

Then establish the design direction and implement the complete demo.

Make reasonable design and technical decisions independently.

Do not stop after producing a plan or a wireframe.

The final result must be a running, visually polished application that can be presented directly to the client.

At completion, provide the local URL, implementation summary, test results, image-processing status and any remaining limitations.