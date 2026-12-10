# Manupa Wickramasinghe — Portfolio

[![CI](https://github.com/Zektopic/portfolio-manupa/actions/workflows/ci.yml/badge.svg)](https://github.com/Zektopic/portfolio-manupa/actions/workflows/ci.yml)
![Next.js](https://img.shields.io/badge/Next.js-16.4.6-black)
![React](https://img.shields.io/badge/React-19.2.0-149eca)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-3178c6)

Interactive personal portfolio for **Manupa Wickramasinghe** (Cloud Infrastructure Engineer & Embedded Systems Enthusiast), built with Next.js App Router, Tailwind CSS v4, Framer Motion, Material UI, Radix UI, and Three.js / React Three Fiber.

## Overview

The site organizes engineering experience, projects, and background into interactive, domain-themed routes backed by structured TypeScript data files:

- **`/`** — Liquid Glass landing page with live accent color presets, social links, and navigation across domains and projects.
- **`/cloud`** — Cloud Infrastructure & DevOps overview with an interactive 3D `CloudScene` and expandable experience cards.
- **`/embedded`** — Terminal-styled Embedded Systems & IoT page with a 3D `EmbeddedScene` and typewriter header.
- **`/business`** — Business Leadership & strategy view with a 3D `BusinessScene`.
- **`/projects`** — Complete showcase of all 37 engineering, DevOps, IoT, hardware, and software projects defined in `app/data/projects.ts`.
- **`/experience/[slug]`** — Edge-rendered experience detail pages (`sitecore`, `igt1-lanka`, `mirai-lk`, `renewaa-energy`, `kdu-instructor`, `azend-technologies`, `vega-innovations`, `sasip-institute`) featuring company-specific interactive backgrounds, tech stacks, galleries, and related projects.
- **`/about-me`** — Personal interests, photo collage, and hobbies page.

## Repository Structure

```text
portfolio-manupa/
├── app/
│   ├── about-me/               # Personal hobbies & photo collage route
│   ├── business/               # Business leadership domain route
│   ├── cloud/                  # Cloud engineering domain route
│   ├── embedded/               # Embedded systems domain route
│   ├── experience/[slug]/      # Dynamic edge-rendered experience detail routes
│   ├── projects/               # Project showcase route (37 projects)
│   ├── components/             # Shared UI & portfolio section components
│   ├── data/                   # Structured TypeScript portfolio datasets
│   ├── globals.css             # Tailwind CSS v4 theme tokens
│   ├── icon.tsx                # Dynamic PNG favicon generator
│   ├── layout.tsx              # Root layout, fonts, skip-link, and theme provider
│   └── page.tsx                # Liquid Glass landing page
├── components/
│   ├── ui/                     # Reusable Radix-based UI primitives
│   ├── BusinessScene.tsx       # 3D scene for /business
│   ├── CloudScene.tsx          # 3D scene for /cloud
│   ├── EmbeddedScene.tsx       # 3D scene for /embedded
│   └── LavaLampBackground.tsx  # Animated background for /projects
├── lib/utils.ts                # Tailwind class merging helper
├── public/                     # Static assets, company logos, and SVG placeholders
├── scripts/
│   └── generate-placeholders.js # Script to regenerate placeholder SVGs in public/
├── tests/
│   └── data-integrity.test.mjs # Asset, slug, HTTPS, and config verification tests
├── ecosystem.config.js         # PM2 production process configuration (port 3030)
├── next.config.ts              # Next.js configuration and HTTP security/cache headers
├── pnpm-workspace.yaml         # pnpm workspace and dependency override settings
├── README_DEPLOYMENT.md        # PM2 + Cloudflare Tunnel deployment notes
└── SECURITY.md                 # Security policy and vulnerability reporting guide
```

## Prerequisites

- **Node.js** `22` (pinned via `.nvmrc`)
- **pnpm** `10.34.9` (pinned via `packageManager` in `package.json`; available via `corepack enable`)

## Getting Started

1. Install dependencies:

   ```bash
   corepack enable
   pnpm install --frozen-lockfile
   ```

2. Start the development server (runs on port `3030`):

   ```bash
   pnpm dev
   ```

3. Open [http://localhost:3030](http://localhost:3030) in your browser.

## Available Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Starts Next.js development server on port `3030` (`--webpack`) |
| `pnpm build` | Builds the production Next.js bundle |
| `pnpm start` | Starts the production Next.js server on port `3030` |
| `pnpm lint` | Runs ESLint across the repository |
| `pnpm exec tsc --noEmit` | Runs TypeScript type checking |
| `pnpm test` | Runs `node --test tests/*.test.mjs` data & config integrity checks |

## Updating Portfolio Content & Assets

- **Content:** Update the TypeScript modules under `app/data/` (`profile.ts`, `experience.ts`, `education.ts`, `projects.ts`, `skills.ts`, `certifications.ts`, `volunteering.ts`, `publications.ts`, `recommendations.ts`).
- **Placeholder SVGs:** To regenerate placeholder SVG assets under `public/`, run:

  ```bash
  node scripts/generate-placeholders.js
  ```

## Deployment

- **PM2 + Cloudflare Tunnel:** See [README_DEPLOYMENT.md](README_DEPLOYMENT.md) and `ecosystem.config.js` (configured for `NODE_ENV=production` on `PORT=3030`).
- **Cloudflare Pages:** `.nvmrc` (`22`) and `packageManager` (`pnpm@10.34.9`) are configured for Cloudflare Pages builds.

## Security & Contributing

- Security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `X-DNS-Prefetch-Control`) and scoped media `Cache-Control` rules are configured in `next.config.ts`.
- Please review [SECURITY.md](SECURITY.md) before reporting vulnerabilities.
- Pull requests are automatically verified by GitHub Actions (`.github/workflows/ci.yml`), and dependencies are monitored via Dependabot (`.github/dependabot.yml`).

## License

No explicit `LICENSE` file is currently included in this repository. All rights reserved by the repository author unless otherwise specified.
