# Repository Agent Guide

This file provides guidance to AI coding agents when working with code in this repository.

## Commands

```bash
bun dev          # Start dev server
bun run build    # Production build (also serves as typecheck)
bun run lint     # ESLint (eslint-config-next)
bun run format   # Auto-format with bun fmt (Bun 1.5+)
bun run check    # Fast typecheck: next typegen, then bun check (Bun 1.5+)
```

## Architecture

This is a personal portfolio site (dylanwahbe.com) built with **Next.js 16 App Router**, **TypeScript**, and **Tailwind CSS**. Deployed on Vercel.

### Content System

The homepage and its pages come from `app/portfolio/stories/` (`getStories()`, type `StoryMetadata`). Each MDX file is one object on the homepage: `title`, `summary` (hover text), `when`, `object` (image in `public/objects/`), `order`, and `team: true` for teams. Inside a story, `<Shot />` places a large image, and a bold link on its own line renders as the site link. `app/components/home.tsx` has a temporary Option A/B switch comparing two ways of showing teams.

The two older MDX directories below are no longer shown on the homepage. Only work posts without a story of the same slug (currently `251-visions`) still get a page from them:

- `app/portfolio/work/` — detailed case studies with individual pages (linked internally)
- `app/portfolio/projects/` — shorter entries that link externally

Work and project MDX files have distinct frontmatter types defined in `app/portfolio/utils.ts`:

- **Work** (`WorkMetadata`): `title`, `summary`, `color`, `order`, `role`, `years`, `logo`, `link?`, `hidden?`, `gradientColors?`
- **Projects** (`ProjectMetadata`): `title`, `summary`, `color`, `date`, `link`, `category` (`'projects' | 'portfolio' | 'writing'`), `heroImage?`, `previewImage?`, `heroBackground?`, `hidden?`, `gradientColors?`

Parsing lives in `app/portfolio/utils.ts` (`getWorkPosts()` and `getProjectPosts()`), which reads files from disk at build time. Project dates use `YYYY-MM-DD` format internally but only the year is displayed. MDX is rendered with `next-mdx-remote`.

Only work posts get individual pages, statically generated via `generateStaticParams` in `app/portfolio/[slug]/page.tsx`.

### Key Files

- `app/layout.tsx` — Root layout with fonts (Instrument Sans/Serif), metadata, analytics
- `app/providers.tsx` — Client-side ThemeProvider wrapper (next-themes, selector-based dark mode)
- `app/components/mdx.tsx` — Custom MDX components
- `app/components/posts.tsx` — Portfolio card grid with work/projects sections and staggered two-column layout
- `app/og/route.tsx` — Dynamic Open Graph image generation endpoint
- `app/global.css` — Prose styles, code-block styles, dark mode CSS variables

### Styling

Tailwind CSS v4, configured in `app/global.css` (there is no `tailwind.config.js`): `@theme` sets the custom fonts and `@custom-variant dark` drives dark mode from the `.dark` class. Element defaults such as `h2` belong in `@layer base`, because unlayered CSS overrides utility classes. Global prose and code-block styles in `app/global.css`.

### Asset Scripts

`scripts/` holds one-off generators for static assets (e.g. `make-serial-notes-hero.mjs`, which renders a card hero image with sharp). When regenerating an image that already shipped, write it to a **new filename** and update the MDX reference — the Next.js image optimizer, Vercel's CDN, and browsers all cache by URL, so replacing a file in `public/` under the same name serves stale content.

### Formatting

`bun fmt`, which reads `.prettierrc`: `semi: false`, `singleQuote: true`.
