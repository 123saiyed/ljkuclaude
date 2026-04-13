@AGENTS.md

# LJKU University Website — Architecture Plan

> Premium, futuristic university website for Lok Jagruti Kendra University (ljku.edu.in)
> Built with Next.js 15, Three.js, GSAP, Framer Motion, TailwindCSS

## Progress Tracking
See [progress.md](./progress.md) for task checklist, bugs, and improvements.

## Sitemap
```
/ (Home)
├── /about — Vision, Mission, Timeline, Accreditations
├── /programs — 70+ programs with search/filter
├── /admissions — Application form, eligibility, steps
├── /campus — Facilities, gallery, virtual tour
├── /placements — Recruiters, stats, stories
├── /events — Event calendar
├── /faculty — Faculty showcase
└── /contact — Form, map, contact info
```

## Color Palette
- Background: #050810 (deep navy-black)
- Surface: #0a0f1e
- Primary: #3b82f6 (electric blue)
- Accent: #8b5cf6 (vivid violet)
- Gold: #f59e0b

## Typography
- Display: Space Grotesk (800 weight)
- Body: Inter (400/500/700)
- Numbers: JetBrains Mono

## Tech Stack
- Framework: Next.js 15 (App Router + TypeScript)
- 3D: Three.js + React Three Fiber + Drei
- Animation: GSAP + Framer Motion
- Styling: TailwindCSS + CSS Variables
- Testing: Playwright
- CMS (planned): Sanity.io
