# Sattwik Sinha Mahapatra — Portfolio

A refined, theme-aware personal portfolio built with **Next.js (App Router)**, **TypeScript (`strict: true`)**, **Tailwind CSS v4**, **Framer Motion**, **Aceternity UI components**, and **Zod**.

## Architecture

```text
src/
├── app/
│   ├── api/
│   │   ├── contact/route.ts       # Zod-validated contact API with Resend delivery
│   │   ├── github-streak/route.ts # Live GitHub contribution streak endpoint
│   │   └── leetcode/route.ts      # Trimmed live LeetCode contributions endpoint
│   ├── globals.css
│   ├── layout.tsx                 # Unified 3-font setup + theme init + SEO
│   └── page.tsx
├── components/
│   ├── aceternity/                # Spotlight, BackgroundBeams, MovingBorderShell, TracingBeam, Meteors
│   ├── contributions/             # GitHubContributionStreak & LeetCodeContributions
│   ├── layout/                    # Navbar, Footer, Preloader, ThemeToggle, CustomCursor
│   ├── sections/                  # Hero, Education, Skills, Contributions, Projects, Certificates, Contact
│   └── ui/                        # MotionPrimitives, AnimatedCounter, CopyButton, Icons
├── data/portfolio.ts              # Typed resume data, URLs, and JSON-LD schema
└── lib/
    ├── analytics.ts               # Shared date & heatmap helpers
    └── contact-schema.ts          # Shared Zod schema
```

## Typography

Unified to 3 cohesive fonts via `next/font/google`:
- **Display**: `Bricolage Grotesque` (`font-display`)
- **Body**: `Geist` (`font-sans`)
- **Mono**: `JetBrains Mono` (`font-mono`)

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Configuration

Copy `.env.example` to `.env.local` (or add in Vercel / Netlify project settings):

```env
NEXT_PUBLIC_SITE_URL=https://sattwik-portfolio.netlify.app
NEXT_PUBLIC_GITHUB_URL=https://github.com/sattwik742
NEXT_PUBLIC_LINKEDIN_URL=https://www.linkedin.com/in/sattwik2025
NEXT_PUBLIC_LEETCODE_USERNAME=sattwik211

# Optional: Resend API key for real contact form email delivery
RESEND_API_KEY=
CONTACT_TO_EMAIL=sattwik211@gmail.com
CONTACT_FROM_EMAIL=Portfolio Contact <onboarding@resend.dev>
```

Drop your resume PDF at `public/resume.pdf` to activate the **Download Resume** button.

## Verification & Build

```bash
npx tsc --noEmit
npm run lint
npm run build
```
