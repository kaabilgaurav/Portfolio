# Developer Portfolio — Architecture Foundation

A modular, performance-focused, dark-themed personal developer portfolio foundation built with Next.js App Router, TypeScript strict mode, SCSS/CSS Modules, GSAP, Framer Motion, Three.js, custom GLSL shaders, and Lenis.

No personal biography, projects, achievements, or deployed domain have been invented. Replace placeholder configuration inside `src/data/` and `.env.local` with verified details before launch.

## Tech Stack

- **Framework:** Next.js 16 (App Router, React 19, Server Components by default)
- **Language:** TypeScript 5 (`strict`, `noUncheckedIndexedAccess`)
- **Styling:** Sass / SCSS with CSS Modules and design tokens
- **Animations:** GSAP (`ScrollTrigger` via lazy plugin registration) & Framer Motion
- **Smooth Scrolling:** Lenis (optional wrapper; Locomotive Scroll intentionally excluded)
- **3D & Shaders:** Three.js with typed GLSL shader modules (dynamically imported, `ssr: false`)
- **Testing & Quality:** ESLint 9 (`eslint-config-next`), TypeScript, Playwright, `@axe-core/playwright`, Lighthouse CI

## Getting Started

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

### Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start local development server |
| `npm run build` | Create production build |
| `npm run start` | Serve production build locally |
| `npm run lint` | Run ESLint across the repository |
| `npm run lint:fix` | Auto-fix ESLint issues where safe |
| `npm run typecheck` | Run `next typegen` and `tsc --noEmit` |
| `npm run check` | Run lint, typecheck, and production build |
| `npm run test:e2e` | Run Playwright E2E smoke tests |
| `npm run test:a11y` | Run Playwright + axe WCAG 2.2 AA audit |
| `npm run test` | Run all Playwright suites |
| `npm run lighthouse` | Run Lighthouse CI against the production build |

> Note: First-time Playwright runs require browser binaries: `npx playwright install`.

## Folder Structure

```text
public/
├── fonts/            # Optional self-hosted fonts (next/font preferred)
├── icons/            # Static icons
├── images/
│   ├── og/           # Optional static OG assets (dynamic OG served by app/opengraph-image.tsx)
│   ├── profile/      # Profile photography
│   └── projects/     # Project screenshots (explicit dimensions + descriptive alt text)
├── models/           # glTF/GLB 3D models
├── videos/           # Optimized media assets
└── llms.txt          # Concise, factual overview for search & AI crawlers

src/
├── app/              # Next.js App Router pages, metadata routes, API endpoints
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.scss
│   ├── loading.tsx
│   ├── not-found.tsx
│   ├── error.tsx
│   ├── icon.svg
│   ├── opengraph-image.tsx
│   ├── sitemap.ts    # Generates /sitemap.xml
│   ├── robots.ts     # Generates /robots.txt
│   ├── manifest.ts   # Generates /manifest.webmanifest
│   ├── about/
│   ├── projects/
│   ├── contact/
│   └── api/health/
├── components/
│   ├── layout/       # PageWrapper, Navbar, Footer
│   ├── sections/     # Page sections (Hero foundation)
│   ├── ui/           # Reusable primitives (Button, SectionHeading)
│   ├── motion/       # Client-only motion wrappers (SmoothScrollProvider, Reveal)
│   └── 3d/           # Isolated Three.js boundary (SceneContainer, Canvas)
├── animations/
│   ├── gsap/         # Lazy ScrollTrigger setup and animation helpers
│   ├── motion/       # Reusable Framer Motion variants
│   └── hooks/        # useGsap, useReducedMotion, useLenis
├── shaders/
│   ├── vertex/       # Typed GLSL vertex shaders (.glsl.ts)
│   ├── fragment/     # Typed GLSL fragment shaders (.glsl.ts)
│   └── materials/    # Three.js ShaderMaterial factories
├── hooks/            # Generic browser hooks (useMediaQuery, useIsMobile)
├── lib/              # Environment, SEO/JSON-LD, metadata, constants, utils
├── data/             # Configurable site identity, nav, projects, skills, experience
├── styles/
│   ├── abstracts/    # _variables, _breakpoints, _functions, _mixins, _index
│   ├── base/         # _reset, _typography, _accessibility
│   └── utilities/    # _utilities
└── types/            # Strict TypeScript domain interfaces

tests/
├── accessibility/    # Playwright + axe WCAG 2.2 AA tests
├── e2e/              # Functional smoke tests
└── performance/      # Lighthouse CI workflow notes
```

## Animation Architecture

- **Separation of concerns:** Animation helpers live in `src/animations/`, never mixed into presentation components.
- **GSAP cleanup:** Always use `useGsap(scopeRef, setup, deps)` so every animation and `ScrollTrigger` is created inside `gsap.context()` and reverted on unmount.
- **Single owner per element:** Do not animate the same DOM element with both GSAP and Framer Motion.
- **GPU-friendly only:** Animate `transform` and `opacity`; avoid layout properties (`width`, `height`, `top`, `left`).
- **Lenis smooth scroll:** Opt in with `<SmoothScrollProvider>` (syncing cleanly with GSAP's ticker via `syncWithGsap` when ScrollTrigger is used). Locomotive Scroll is intentionally excluded to avoid competing scroll hijacking.
- **Accessibility first:** Both `useGsap`, `useLenis`, and `Reveal` respect `prefers-reduced-motion`, and essential content is server-rendered without waiting on animations.

## Three.js & GLSL Shaders

- **Never imported globally:** Wrap WebGL visuals in `<SceneContainer />`, which dynamically imports `SceneCanvas` with `ssr: false`.
- **Typed GLSL modules:** Shaders live in `src/shaders/` as `.glsl.ts` modules so Next.js/Turbopack builds need no fragile custom raw-loader config.
- **Mobile & reduced-motion fallback:** `<SceneContainer />` renders a lightweight CSS radial-gradient fallback on mobile viewports and when `prefers-reduced-motion: reduce` is enabled.
- **Resource management:** `SceneCanvas` caps DPR (`SCENE_CONFIG.maxDpr = 2`), pauses rendering via `IntersectionObserver` and `visibilitychange`, handles resizing with `ResizeObserver`, and disposes geometry, material, and renderer on unmount.

## SCSS Conventions

- Use `@use` and `@forward` (never deprecated `@import`).
- `next.config.ts` sets `sassOptions.loadPaths` to `src/styles`, so any CSS Module can write `@use 'abstracts' as *;`.
- Prefer CSS Modules for components; reserve `src/app/globals.scss` for reset, typography, accessibility helpers, and `:root` custom properties.
- Keep color contrast at or above WCAG 2.2 AA (`4.5:1` for normal text).

## Performance & Core Web Vitals Rules

- Default to Server Components; add `'use client'` only at leaf interactive boundaries.
- Use `next/image` with explicit dimensions/aspect ratios (AVIF/WebP enabled in `next.config.ts`).
- Use `next/font` with `display: 'swap'` (currently `Inter` and `JetBrains Mono`).
- Always measure performance on a production build (`npm run build && npm run start`).
- Target Lighthouse benchmarks: Performance `95–100`, Accessibility `100`, Best Practices `100`, SEO `100`. Treat these as measurement goals, never fake or game checks.

## SEO & Agent Discoverability

- Dynamic `/robots.txt`, `/sitemap.xml`, and `/manifest.webmanifest` are served via App Router routes (`src/app/robots.ts`, `sitemap.ts`, `manifest.ts`), so they automatically track `NEXT_PUBLIC_SITE_URL` and Vercel preview deployments.
- Staging / non-production preview environments automatically emit `noindex` and disallow crawling.
- JSON-LD (`WebSite`, `Person`, and `BreadcrumbList` on nested pages) is generated from `src/data/site.ts` without inventing ratings, reviews, or achievements.
- Update `public/llms.txt` once real portfolio content is added.

## Environment Variables

See [`.env.example`](.env.example):

- `NEXT_PUBLIC_SITE_URL`: Canonical production URL without trailing slash.
- `NEXT_PUBLIC_NOINDEX`: Set to `true` to block indexing on non-production environments.
- `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`: Optional Search Console verification token.
- Server-only secrets (e.g. email API keys for a future contact endpoint) must never use the `NEXT_PUBLIC_` prefix.

## Vercel Deployment

1. Push the repository to GitHub/GitLab/Bitbucket and import it into Vercel.
2. Keep the default **Next.js** framework preset (`npm run build`).
3. Set `NEXT_PUBLIC_SITE_URL` in Vercel **Production** environment variables.
4. Preview deployments automatically resolve canonical metadata via `VERCEL_URL` and emit `noindex` headers/directives.
5. No custom server or local-only filesystem paths are required.
