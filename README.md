# Gen AI Portfolio (Astro + Cloudflare Pages)

Minimal, monochrome portfolio with an editorial grid layout.

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Replace images + captions

- **Project cards data**: edit `src/data/projects.ts`
  - `image`: points at files in `public/` (example: `public/images/my-shot.png` → `image: "/images/my-shot.png"`)
  - `imageAlt`: keep it descriptive
- **Intro portrait**: replace `public/images/portrait-placeholder.svg` with your own image (same filename), or change the `src` in `src/pages/index.astro`.

All project imagery is rendered in grayscale via CSS, so you can drop in normal screenshots and they’ll still match the monochrome art direction.

## Email collection (subscribe/contact)

This site includes a simple email form in the footer (`src/components/SubscribeForm.astro`).

### Option A (simplest): Formspree

1. Create a form at Formspree and copy your form endpoint.
2. In `src/components/SubscribeForm.astro`, replace:
   - `https://formspree.io/f/yourFormId`

### Option B (Cloudflare Pages): Static Forms plugin

Cloudflare Pages supports a Static Forms plugin you can wire up with Pages Functions if you want to keep everything inside Cloudflare.

Docs:
- `https://developers.cloudflare.com/pages/functions/plugins/static-forms`

## Cloudflare Pages deploy

In Cloudflare Pages:
- **Build command**: `npm run build`
- **Output directory**: `dist`
- **Node version**: 18.17+ or 20

