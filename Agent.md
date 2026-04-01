# Agent notes — Zena Lam portfolio (Astro)

This file is for **humans and coding agents** working on this repo. It summarizes structure, content, and deployment so changes stay consistent.

## Project purpose

Static **single-page portfolio** for **Zena Lam**, focused on **Gen AI**, **vibe coding apps**, and **AI-assisted workflows**. Built for **Cloudflare Pages** (no backend, no database).

## Tech stack

| Item | Detail |
|------|--------|
| Framework | [Astro](https://astro.build/) v5 |
| Output | `output: "static"` in `astro.config.mjs` |
| Styling | Component-scoped `<style>` + `src/styles/global.css` |
| Fonts | Montserrat + Source Sans Pro (Google Fonts in `src/layouts/Layout.astro`) |
| TypeScript | Strict config via `tsconfig.json` |

## Commands

```bash
npm install          # dependencies
npm run dev          # local dev server
npm run build        # production build → dist/
npm run preview      # serve dist/ locally
```

## Repository layout

```
/
├── Agent.md                 # this file
├── README.md                # optional quickstart (if present)
├── astro.config.mjs         # static output, build options
├── package.json
├── public/                  # copied as-is to site root
│   ├── favicon.svg
│   └── images/              # portraits, project JPGs/SVGs
├── src/
│   ├── components/
│   │   ├── ProjectCard.astro   # project tile (image + meta + hover)
│   │   └── SubscribeForm.astro # email form
│   ├── data/
│   │   └── projects.ts         # project list (titles, captions, images)
│   ├── layouts/
│   │   └── Layout.astro        # HTML shell, meta, fonts, global CSS
│   ├── pages/
│   │   └── index.astro         # only page: header, work grid, footer
│   └── styles/
│       └── global.css          # body, links, headings, sr-only
└── dist/                    # build output (gitignored)
```

## Page structure (`src/pages/index.astro`)

1. **Skip link** → `#work`
2. **Header**: name **Zena Lam**, **about** paragraph directly under the name (left-aligned, `id="about"` for nav), nav **Work** / **About** / **Get in touch →**
3. **Work**: CSS **grid** — one **intro** card + four **`ProjectCard`** instances from `projects.ts`
4. **Footer** (`#contact`): heading, subscribe form, **Email** / **GitHub** (muted, no link) / **LinkedIn**

### Responsive grid

- Default: **5 columns** (`repeat(5, minmax(0, 1fr))`) — intro + 4 projects
- **≤1100px**: 2 columns
- **≤560px**: 1 column
- **≤640px**: Work/About nav links hidden (CTA remains)

### Content defaults (Gen AI)

- **`<title>` / meta description** (frontmatter): *Zena Lam — Gen AI & Vibe Coding* and portfolio blurb about AI-assisted workflows and generative experiments.
- **About** (under name): shipping with AI-assisted workflows, models, scripts, vibe coding apps; minimal structure and contrast.
- **Intro card**: *Hi. I’m Zena.* + Gen AI experiments / vibe coding / editorial high-contrast UI.

## Projects (`src/data/projects.ts`)

Each entry: `title`, `caption`, `image` (path under `public/`), `imageAlt`, optional `tags`.

Current **Gen AI** headings (copy may change; keep tone consistent):

| Title | Role |
|-------|------|
| Prompt Studio | Multimodal / prompt iteration |
| Vibe Canvas | AI-assisted UI composition |
| Spec-to-Code | Notes → scaffolded repos |
| Model Lab | Model / tool evals |

Current image files (replace freely):

- `/images/calm-ui-design.jpg` — Prompt Studio  
- `/images/calm-ui-devices.jpg` — Vibe Canvas  
- `/images/calm-product-design.jpg` — Spec-to-Code  
- `/images/calm-asian-working.jpg` — Model Lab  

**Rule:** file in `public/images/foo.png` → use `image: "/images/foo.png"`.

## Project card component (`src/components/ProjectCard.astro`)

- Image area **`aspect-ratio: 3 / 2`** (landscape rectangle)
- **Color** imagery (light contrast/saturation filters; not full grayscale)
- Subtle **hover**: lift, border, image scale, optional glow frame
- Respects **`prefers-reduced-motion`**

## Intro card image

- Default: `/images/portrait-placeholder.svg`
- **Grayscale** filter on intro image only (editorial contrast with color project shots)

## Contacts (footer)

| Label | Behavior |
|-------|----------|
| Email | `mailto:zena.lam27@outlook.com` |
| GitHub | Muted text only — **no `href`** until a URL is added |
| LinkedIn | `https://www.linkedin.com/in/zenalam` |

## Subscribe form (`src/components/SubscribeForm.astro`)

- POST to **`https://formspree.io/f/yourFormId`** by default — **replace** with a real Formspree (or other) endpoint before collecting emails in production.
- Field: `name="email"`, required.

Alternative: Cloudflare **Static Forms** plugin (see Cloudflare Pages docs).

## Layout / SEO (`src/layouts/Layout.astro`)

- Imports `src/styles/global.css`
- Sets `theme-color`, favicon `/favicon.svg`
- **`rel="canonical"`** only if `site` is set in `astro.config.mjs` (optional)

## Cloudflare Pages

| Setting | Value |
|---------|--------|
| Build command | `npm run build` |
| Output directory | `dist` |
| Node version | 18.17+ or 20+ |

Connect the Git repo; pushes rebuild automatically.

## Design intent (original brief)

- Dark, **monochrome-leaning** chrome; **project images** may be **color** where specified
- **Editorial**, minimal, high contrast typography
- **Semantic HTML**, accessible focus states, skip link
- **No** blog layout, e-commerce, heavy animation, or backend

## Agent checklist when editing

- [ ] Copy changes: `index.astro` frontmatter + header/about/intro + footer links  
- [ ] Projects: `src/data/projects.ts` + new files under `public/images/`  
- [ ] Form: real `action` URL in `SubscribeForm.astro` or via prop from `index.astro`  
- [ ] Run `npm run build` before assuming deploy success  
- [ ] Keep scope focused; avoid unrelated refactors unless asked  

---

*Last aligned with repo layout and `index.astro` / `projects.ts` as of this file’s creation.*
