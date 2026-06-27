# Veridian — Dental Billing Marketing Site

A premium marketing website for a dental billing company, built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

## Stack

- [Next.js 14](https://nextjs.org/) (App Router)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [Lucide React](https://lucide.dev/) (icons)

## Getting started

### Prerequisites

- Node.js 18.17 or later
- npm

### Install

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production build

```bash
npm run build
npm start
```

### Lint

```bash
npm run lint
```

## Sitemap

| Route | Description |
|-------|-------------|
| `/` | Homepage |
| **Product** | |
| `/product/claims` | Claims management |
| `/product/eligibility` | Insurance verification |
| `/product/payments` | Patient payments & collections |
| `/product/ar-recovery` | AR recovery |
| `/product/reporting` | Reporting & analytics |
| **Solutions** | |
| `/solutions/solo` | Solo & private practices |
| `/solutions/groups` | Group practices & DSOs |
| `/solutions/specialty` | Specialty practices |
| `/solutions/new-practices` | New & growing practices |
| **Explore (interactive)** | |
| `/playground` | Demo hub — grid of all simulations + analyzer band |
| `/sandbox` | Full-size demo workspace (desktop scroll / mobile slide-over) |
| `/revenue-analyzer` | Dedicated savings / revenue calculator page |
| **Platform** | |
| `/pricing` | Pricing tiers & FAQ |
| `/how-it-works` | End-to-end workflow walkthrough |
| `/integrations` | PMS integrations |
| `/security` | Security & compliance |
| **Company** | |
| `/about` | Company story & team |
| `/careers` | Open roles |
| `/contact` | Book a demo / contact form |
| **Resources** | |
| `/blog` | Blog index |
| `/blog/[slug]` | Blog post (4 posts) |
| `/case-studies` | Case study index |
| `/case-studies/[slug]` | Case study detail (3 studies) |
| `/help` | Help center / FAQ |
| **Legal** | |
| `/privacy` | Privacy policy (placeholder copy) |
| `/terms` | Terms of service (placeholder copy) |
| **Internal** | |
| `/demos` | Developer demo index (`noindex`) |

### Navigation

Header **Explore** dropdown and footer **Platform** column link to `/playground`, `/sandbox`, and `/revenue-analyzer`. All other nav/footer links resolve to built pages above.

## Component & demo inventory

### Interactive demos (`components/demos/`)

| Demo | ID | Description |
|------|-----|-------------|
| `ClaimLifecycleDemo` | `claim-lifecycle` | Animated claim submission workflow |
| `EligibilityCheckDemo` | `eligibility-check` | Real-time benefit verification |
| `PaymentRequestDemo` | `payment-request` | Patient payment request flow |
| `RevenueDashboardDemo` | `revenue-dashboard` | Practice performance dashboard |
| `ARRecoveryDemo` | `ar-recovery` | Aging balance follow-up |
| `ClaimScrubberDemo` | `claim-scrubber` | Pre-submission claim scrubbing |
| `IntegrationFlowDemo` | `integration-flow` | PMS ↔ Veridian sync animation |
| `SavingsCalculator` | — | Interactive revenue / time savings estimator |

**Foundation:** `DemoFrame`, `EmbeddedDemo` (scroll-triggered entrance), `DemoSkeleton` (lazy-load placeholder), `useAutoplay` (hover pause, off-screen pause, `prefers-reduced-motion`).

**Lazy loading:** Demos below the fold on `/playground` (cards 4–7) and `SavingsCalculator` embeds use `lib/lazy-demos.tsx` (`dynamic()` + skeleton).

**Solutions-only:** `MultiLocationRevenueDemo` (`components/solutions/`) — wraps `RevenueDashboardDemo` for DSO roll-up context.

**Home-only:** `LiveRecoveryTicker` — illustrative recovery event ticker in homepage hero.

### Where demos are embedded

| Location | Demos / interactive |
|----------|---------------------|
| **Homepage** | Hero: `LiveRecoveryTicker`; mid-page: `LazySavingsCalculator` (`HomeSavingsSection`) |
| **Playground** | All 7 demos in grid; `LazySavingsCalculator` in analyzer section; sandbox band CTA → `/sandbox` |
| **Sandbox** | All 7 demos full-size; mobile slide-over (`SandboxSlideOver`) |
| **Revenue analyzer** | `LazySavingsCalculator` |
| **Pricing** | `LazySavingsCalculator` near top |
| **How it works** | Per-step: `IntegrationFlowDemo`, `EligibilityCheckDemo`, `ClaimLifecycleDemo`, `PaymentRequestDemo`, `RevenueDashboardDemo` |
| **Integrations** | Hero: `IntegrationFlowDemo` |
| **Product /claims** | Hero + deep dives: `ClaimLifecycleDemo`, `ClaimScrubberDemo`, `RejectionsComparison` |
| **Product /eligibility** | `EligibilityCheckDemo`, `IntegrationFlowDemo`, `ClaimLifecycleDemo` |
| **Product /payments** | `PaymentRequestDemo`, `ARRecoveryDemo`, `RevenueDashboardDemo` |
| **Product /ar-recovery** | `ARRecoveryDemo`, `PaymentRequestDemo`, `RevenueDashboardDemo` |
| **Product /reporting** | `RevenueDashboardDemo`, `ARRecoveryDemo` |
| **Solutions /solo** | Hero: `SavingsCalculator`; how-we-solve + analyzer: `ClaimLifecycleDemo`, `EligibilityCheckDemo`, `LazySavingsCalculator` |
| **Solutions /groups** | `MultiLocationRevenueDemo`, `ClaimLifecycleDemo` |
| **Solutions /specialty** | `ClaimScrubberDemo`, `ClaimLifecycleDemo`, `EligibilityCheckDemo` |
| **Solutions /new-practices** | `IntegrationFlowDemo`, `ClaimScrubberDemo` |
| **Blog index** | Inline demos on posts with `demoId` |
| **Case studies** | Per-study demo via `EmbeddedDemo` |
| **Product pages** | `ProductSandboxCTA` → `/sandbox#{product-hash}` |
| **Solutions pages** | `SolutionsAnalyzerBand` before closing CTA |
| **/demos** | All demos in dev reference layout |

### Conversion tier CTAs (`lib/content.ts` → `conversionTiers`)

| Tier | Label | Route |
|------|-------|-------|
| Demo | Book a demo | `/contact` |
| Sandbox | Launch the sandbox | `/sandbox` |
| Analyzer | Get my revenue analysis | `/revenue-analyzer` |
| Playground | Explore the playground | `/playground` |

Applied sitewide: hero secondary CTAs, product sandbox bands, platform closing CTAs, playground/sandbox/analyzer pages, footer closing band (`lib/site.ts`).

**Expand-from-origin animation** (`ExpandOriginLink`): sandbox and cross-page analyzer CTAs.

## Motion & transitions

| Pattern | Implementation |
|---------|----------------|
| Page enter/exit | `app/template.tsx` + `components/layout/PageTransition.tsx` (Framer Motion) |
| Nav progress bar | `NavigationProgress.tsx` |
| Scroll-to-top on route change | `NavigationScroll.tsx` |
| Section stagger (default entrance) | `useMotionSafe()` → `scrollStaggerContainer` / `scrollStaggerItem` |
| Shared-element morph (heroes) | Route-scoped `viewTransitionName` via `useViewTransitionNames()` |
| Expand-from-origin (money CTAs) | `ExpandOriginLink` on sandbox / analyzer links |
| Sandbox mobile panel | `SandboxSlideOver` slide-over + focus trap |
| Reduced motion | `useMotionSafe()` / `useReducedMotion()` throughout |

## Project structure

```
app/                      # App Router pages, layout, template, global styles
components/
  company/                # About, careers, contact
  demos/                  # 8 interactive demos + foundation
  home/                   # Homepage sections
  layout/                 # Header, footer, nav, page transitions
  playground/             # Playground hub, sandbox page, revenue analyzer
  platform/               # Pricing, how-it-works, security, integrations
  product/                # Product page template
  resources/              # Blog, case studies, help
  sandbox/                # Sandbox slide-over panel
  solutions/              # Solutions template + MultiLocationRevenueDemo
  ui/                     # Button, ExpandOriginLink
hooks/
  use-autoplay.ts         # Demo cycling (off-screen pause, hover pause)
  use-in-view.ts          # Intersection observer
  use-motion-safe.ts      # prefers-reduced-motion + stagger variants
  use-view-transition-name.ts  # Route-scoped VT names (no duplicate conflicts)
lib/
  content.ts              # Product/solutions/playground copy, conversionTiers
  lazy-demos.tsx          # dynamic() wrappers for below-fold demos
  navigation.ts           # Header nav (incl. Explore dropdown)
  playground.tsx          # Playground demo card config
  product/                # Product page assembly + per-page demos
  solutions/              # Solutions page assembly
  site.ts                 # Brand, footer, closing CTA
```

## Placeholder content (replace before launch)

Marked with `// PLACEHOLDER` in source or visible disclaimers in UI:

- Homepage stats band (`lib/home.ts`, `StatsBand`)
- Product highlight stats & claims comparison metrics (`lib/content.ts`, `RejectionsComparison`)
- Solutions testimonials (`SolutionsTestimonial`)
- Pricing tiers (`lib/platform/pricing.ts`)
- Legal pages (`lib/legal.ts`)
- About team photos note (`lib/company/about.ts`)
- Integration logo placeholders (`IntegrationsPageContent`)
- Security page sample card copy (`lib/platform/security.ts`)
- Social links point to generic URLs (`lib/site.ts`)

## Deploy to Vercel

1. Push this repository to GitHub.
2. Import the project in [Vercel](https://vercel.com/new).
3. Vercel auto-detects Next.js — no extra build settings required.
4. Optionally set `NEXT_PUBLIC_SITE_URL` for environment-based metadata.

Build command: `npm run build`  
Output directory: `.next` (default)

## License

Private — all rights reserved.
