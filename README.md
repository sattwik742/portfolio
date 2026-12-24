# Sattwik Sinha Mahapatra — Portfolio

A dark-first personal portfolio built with **Next.js (App Router)**, **TypeScript (`strict: true`)**, **Tailwind CSS v4**, **Framer Motion**, and **Zod**, visually inspired by the `nextjs.org` design system.

## Features

- **Dark-first monochrome aesthetic** with hairline `1px` borders, subtle dot/line grids, pointer spotlight cards, `Geist` / `Geist Mono` typography, and tabular numerals.
- **Sticky glassmorphic navbar** with `IntersectionObserver` active-section tracking, Framer Motion `layoutId` pill indicator, and an accessible mobile drawer.
- **Complete resume sections**: Hero & About (`#about`), Education timeline (`#education`), hairline bento Skills grid (`#skills`), featured K{devs} Coding Club Website showcase (`#projects`), filterable Certificates with slide-over detail drawer (`#certificates`), and Contact (`#contact`).
- **Validated contact pipeline**: Shared Zod schema (`src/lib/contact-schema.ts`) powering instant client feedback and the `/api/contact` Route Handler with honeypot spam filtering, per-IP rate limiting, optional Formspree webhook forwarding, and a clean preview fallback.
- **SEO & Accessibility**: Metadata API, dynamic `opengraph-image.tsx`, `sitemap.ts`, `robots.ts`, JSON-LD `Person` schema, skip-to-content link, keyboard Escape handling, and `prefers-reduced-motion` support.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Configuration

Copy `.env.example` to `.env.local` (or configure these in Vercel Project Settings):

```env
FORMSPREE_ENDPOINT=https://formspree.io/f/yourFormId
NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
NEXT_PUBLIC_GITHUB_URL=https://github.com/your-username
NEXT_PUBLIC_LINKEDIN_URL=https://www.linkedin.com/in/your-handle
```

Update live project URLs, GitHub/LinkedIn handles, or certificate verification URLs inside `src/data/portfolio.ts`.

## Verification & Build

```bash
npx tsc --noEmit
npm run lint
npm run build
```

## Deploying to Vercel

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Add optional environment variables (`FORMSPREE_ENDPOINT`, `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_GITHUB_URL`, `NEXT_PUBLIC_LINKEDIN_URL`).
4. Deploy — Next.js App Router is detected automatically.
