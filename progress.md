# LJKU Website — Progress Tracker

> See [claude.md](./claude.md) for full architecture plan.

---

## ✅ Completed Tasks

### Phase 1 — Analysis
- [x] Fetched and analyzed existing ljku.edu.in website
- [x] Extracted navigation structure, programs, stats, content
- [x] Identified UX/UI issues (outdated design, no 3D/VFX, poor mobile UX, slow load)

### Phase 2 — Creative Direction
- [x] Defined color palette (deep navy-black, electric blue, vivid violet, gold)
- [x] Selected typography (Space Grotesk, Inter, JetBrains Mono)
- [x] Designed motion design system (GSAP + Framer Motion)
- [x] Planned 3D hero scene with Three.js

### Phase 3 — Tech Stack Setup
- [x] Next.js 15 (App Router + TypeScript + TailwindCSS)
- [x] Three.js + React Three Fiber + Drei
- [x] GSAP + Framer Motion
- [x] Lucide React icons
- [x] Radix UI primitives
- [x] Playwright testing

### Phase 4 — Architecture
- [x] claude.md with full architecture plan
- [x] Sitemap defined
- [x] Component structure designed
- [x] Design system documented
- [x] Animation guidelines written
- [x] Performance strategy outlined

### Phase 5 — Core Prototype
- [x] `globals.css` — Design tokens, utilities, animations
- [x] `layout.tsx` — Google Fonts (Space Grotesk, Inter, JetBrains Mono), metadata
- [x] `Navbar.tsx` — Animated, frosted glass, mobile menu, dropdowns
- [x] `Footer.tsx` — Rich footer with links, social, contact
- [x] `HeroScene.tsx` — Three.js: animated sphere, ring system, stars
- [x] `ParticleField.tsx` — 3D particle system
- [x] `Hero.tsx` — Full-screen hero with 3D background, animated text
- [x] `Stats.tsx` — Animated counters on viewport entry

### Phase 6 — Content Sections
- [x] `Programs.tsx` — Expandable program cards with filters
- [x] `About.tsx` — Vision/mission, pillars, accreditations
- [x] `Initiatives.tsx` — Innovation ecosystem cards
- [x] `Testimonials.tsx` — Alumni carousel
- [x] `CTA.tsx` — Admissions call-to-action banner

### Phase 7 — Playwright Tests
- [x] `tests/homepage.spec.ts` — Full test suite:
  - Homepage title, hero, navbar, stats, programs, footer
  - Navigation flows (admissions, programs, contact)
  - Mobile/tablet responsiveness
  - Form submission validation
  - Performance (load time)
  - Accessibility (alt text, aria labels)

### Phase 8 — Sub-pages
- [x] `/admissions` — Application form, eligibility table, steps
- [x] `/programs` — Searchable/filterable program catalog
- [x] `/about` — History, vision/mission, timeline, accreditations
- [x] `/contact` — Contact form, info, map

---

## 🔄 In Progress / TODO

### Immediate Next Steps
- [ ] Install Playwright browsers: `npx playwright install chromium`
- [ ] Run dev server: `npm run dev`
- [ ] Run tests: `npx playwright test`
- [ ] Fix any TypeScript/build errors

### Remaining Pages
- [ ] `/campus` — Campus facilities, virtual tour (3D)
- [ ] `/placements` — Recruiter logos, statistics, stories
- [ ] `/faculty` — Faculty showcase grid
- [ ] `/events` — Event calendar
- [ ] `/student-dashboard` — Basic student portal UI

### Features To Add
- [ ] GSAP ScrollTrigger animations on section entries
- [ ] Interactive 3D globe on campus/about page
- [ ] Dark/light mode toggle
- [ ] Search functionality (global)
- [ ] Newsletter signup
- [ ] Cookie consent banner
- [ ] OG image generation
- [ ] sitemap.xml + robots.txt

### CMS Integration
- [ ] Set up Sanity.io
- [ ] Define schemas (Programs, Events, Faculty, News)
- [ ] Replace static data with CMS data

### Performance
- [ ] next/image for all images
- [ ] Analyze bundle with `next build`
- [ ] Check Core Web Vitals
- [ ] Add loading skeletons

---

## 🐛 Known Issues

| Issue | Status | Priority |
|-------|--------|----------|
| No real images (using gradients/placeholders) | Open | Medium |
| 3D scene may lag on low-end devices | Open | Medium |
| Map embed is placeholder (needs Google Maps API) | Open | Low |
| No real CMS integration yet | Open | High |

---

## 📈 Improvements Needed

1. **Real photography** — Hero background, campus gallery, faculty portraits
2. **CMS** — Replace static data with Sanity.io for easy content management
3. **Animation polish** — GSAP ScrollTrigger on all major sections
4. **SEO** — JSON-LD structured data for university
5. **Vercel deployment** — Set up CI/CD pipeline
6. **Domain connection** — ljku.edu.in → Vercel
