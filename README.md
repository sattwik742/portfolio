# Sattwik Sinha Mahapatra — Portfolio

A refined, theme-aware personal portfolio built with **Next.js (App Router)**, **TypeScript (`strict: true`)**, **Tailwind CSS v4**, **Framer Motion**, **Aceternity UI components**, and **Zod**.

## Features

- **Light & Dark Themes** with zero-flash theme persistence (`portfolio-theme`), custom circular cursor on desktop, **Space Grotesk** + **Geist** + **Geist Mono** typography, hairline borders, and pointer spotlight cards.
- **Floating Blurred Capsule Navbar** with uppercase `SATTWIK.` branding, sliding hover + active-section pills, theme toggle, **Download Resume** CTA, and accessible mobile drawer.
- **Dedicated Live Coding Dashboard (`/dashboard`)**:
  - **LeetCode Live Telemetry** (`/api/leetcode`) — Segmented progress ring, difficulty bars, rank/streak, CS subjectwise rollup, language breakdown, filterable topicwise mastery, 20-week activity heatmap, and recent accepted submissions.
  - **GitHub Repositories Showcase** (`/api/github`) — Profile stats, language filter pills, live demo badges, stars/forks, and recent activity.
- **Structured Resume Sections**: Hero with interactive snapshot workbench & landing preloader, Education timeline with Aceternity `TracingBeam`, symmetrical 5-category Skills bento, **K{devs}** project showcase, year-grouped Certificates (`2026` / `2024`) with slide-over detail drawer, and Zod-validated Contact form (`/api/contact`).
- **SEO & Accessibility**: Metadata API, dynamic `opengraph-image.tsx`, `sitemap.ts` (including `/dashboard`), `robots.ts`, JSON-LD `Person` schema, custom circular favicon, and keyboard Escape support.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Configuration

Copy `.env.example` to `.env.local` (or set these in Vercel / hosting environment variables):

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
NEXT_PUBLIC_GITHUB_URL=https://github.com/sattwik742
NEXT_PUBLIC_LINKEDIN_URL=https://www.linkedin.com/in/sattwik2025
NEXT_PUBLIC_LEETCODE_USERNAME=sattwik211
GITHUB_TOKEN=
```

Drop your resume PDF at `public/resume.pdf` to activate the **Download Resume** button, and attach public certificate verification URLs in `src/data/portfolio.ts`.

## Verification & Build

```bash
npx tsc --noEmit
npm run lint
npm run build
```
