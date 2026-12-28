# Task: Replace Existing Imagery Across the Styroplast Redesign

The Next.js redesign has already been implemented.

I want you to audit and improve the imagery used throughout the redesigned website.

## 1. Core requirement

The main pages of the redesigned website must NOT reuse the same images currently displayed on the existing Styroplast WordPress website.

Existing website:
https://styroplast-tan.vercel.app/

New redesign:
Inspect the existing Next.js project and its current routes.

The original WordPress website is the reference for identifying images that must be replaced, NOT a source of images to reuse.

## 2. Compare existing and redesigned imagery

Inspect the current WordPress website and identify all images used in prominent positions:

- Homepage hero.
- Homepage category sections.
- Homepage promotional banners.
- Architectural photography.
- Product category headers.
- Industrial sections.
- Main product listings.
- Featured products.
- Company presentation.
- Completed projects.
- Blog featured images.

Then inspect the corresponding image assets used in the Next.js redesign.

Create an image comparison inventory.

For every image record:

- Existing WordPress page and image.
- Original image path.
- Next.js page and image.
- Next.js image path.
- Whether the image is identical, a different crop of the same original, or genuinely different.
- Whether replacement is required.

Compare actual image content, not just filenames.

Use perceptual hashing or image similarity analysis where appropriate to detect duplicates, resized copies and alternative crops.

## 3. Replacement policy

Apply these rules:

1. Main homepage imagery must be different from the existing website.
2. Main category hero imagery must be different.
3. Main promotional banners must be different.
4. Industrial and architectural section imagery must be different.
5. Images reused in different crops or resolutions still count as the same image.
6. Product images may be retained only where they are necessary to accurately represent a specific existing product and no suitable alternative exists.
7. Technical drawings and product diagrams must remain accurate and must not be AI-modified.

Do not consider changing brightness, saturation, contrast, background colour or cropping sufficient replacement.

## 4. New imagery

Replace the identified images with new, high-quality, photorealistic imagery.

Use reference-based AI image generation where possible.

For architectural sections, generate realistic photography showing:

- Contemporary interiors.
- Classic interiors with decorative mouldings.
- Modern residential architecture.
- Exterior facade details.
- Ceiling and wall mouldings.
- LED lighting integrated into decorative profiles.

For industrial sections, generate:

- Professional industrial product photography.
- EPS/XPS components.
- Custom polystyrene shapes.
- Insulation products.
- Realistic technical manufacturing environments.

For product imagery, preserve the actual product geometry and material.

Do not generate fictional Styroplast products or alter the shape of existing products.

## 5. Image generation rules

Use an appropriate configured image-generation or image-editing API/MCP tool if available.

If no such tool is available, prepare the image assets and individual generation prompts, but do not pretend that the images have been generated.

Do not use unrelated generic stock photographs simply to satisfy the requirement.

Do not present AI-generated environments as real Styroplast projects or actual company facilities.

## 6. Implementation

Replace the images directly in the existing Next.js project.

Maintain:

- Existing routes.
- Existing page content.
- Existing functionality.
- Responsive layouts.
- Image aspect ratios.
- Correct Next.js Image configuration.
- Appropriate image optimisation.
- Descriptive alt text.

Avoid unnecessary changes to the existing design or component architecture.

## 7. Verification

After replacements, perform another comparison against the existing WordPress website.

Produce:

`docs/image-differentiation-audit.md`

The report must contain:

- All main pages inspected.
- Images reused from the original website.
- Images replaced.
- Newly generated images.
- Images intentionally retained, with justification.
- Images still awaiting generation.
- Remaining visual similarities.

Capture updated screenshots of all main pages at desktop and mobile resolutions.

## Acceptance criteria

- No identical or differently cropped original WordPress images in prominent homepage sections.
- No reused original imagery in main category hero sections.
- New photographic direction consistently applied throughout the redesigned main pages.
- Product accuracy preserved.
- No broken image references.
- No regression in existing functionality.

Do not rebuild the website. Work on the already implemented Next.js project and focus specifically on image differentiation and photographic quality.