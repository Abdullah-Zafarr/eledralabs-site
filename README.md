<p align="center">
  <img src="public/icons/eledralabs-logo.svg" width="180" alt="EledraLabs" />
</p>

# EledraLabs Website

Marketing site and content hub for **[EledraLabs](https://eledralabs.com)**—done-for-you AI voice agents, custom LLM chatbots, workflow automation, IT service automation, and web platforms.

Built with Next.js 15 (App Router), React 19, TypeScript, and Tailwind CSS 4, exported statically to Vercel.

<p align="center">
  <img src="docs/screenshots/hero.webp" alt="EledraLabs homepage hero" width="100%" />
</p>

---

## Preview

### Capability Stack (`/products`)

<p align="center">
  <img src="docs/screenshots/products-stack.webp" alt="Interactive 6-card capability stack" width="100%" />
</p>

### Showcase & Core Systems

| Industry & Stack Bento (`/`) | Core Systems Grid (`/products`) |
| :---: | :---: |
| <img src="docs/screenshots/bento-showcase.webp" alt="Industry and core stack bento showcase" width="100%" /> | <img src="docs/screenshots/products-grid.webp" alt="Core systems product cards" width="100%" /> |

### Delivery Model & Engagement Tiers

| Interactive 3D Delivery Cube (`/`) | Fixed-Scope Engagement Tiers (`/`) |
| :---: | :---: |
| <img src="docs/screenshots/operations-cube.webp" alt="Interactive 3D operations cube" width="100%" /> | <img src="docs/screenshots/scoping-plans.webp" alt="Fixed-scope engagement tiers" width="100%" /> |

### Industry Playbooks (`/solutions`)

<p align="center">
  <img src="docs/screenshots/solutions.webp" alt="Healthcare industry playbook on /solutions" width="100%" />
</p>

---

## Stack

- **Framework:** Next.js 15 App Router (`output: "export"` in production)
- **UI & Styling:** React 19, Tailwind CSS 4, custom CSS design tokens in `app/globals.css` and `app/responsive.css`
- **Motion & Interaction:** Framer Motion 12 (`CardStack`), `requestAnimationFrame` marquee (`MarqueeStrip`), 3D interactive operations cube (`HomeShowcase`), Lenis smooth scroll (`LenisInit`), pointer tilt (`TiltInit`)
- **Typography:** Geist Sans (`geist/font/sans`) + self-hosted `ABCFavoritMono` and `OCRX` (`public/fonts/`)
- **Forms:** EmailJS (`@emailjs/browser`) on `/contact`
- **Telemetry & SEO:** Vercel Analytics, Vercel Speed Insights, Google Analytics, structured JSON-LD (`Organization`, `WebSite`, `FAQPage`, `CollectionPage`, `BlogPosting`), dynamic `sitemap.ts` and `robots.ts`

---

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Homepage: video hero, Hormozi manifesto, 3 core pillars, interactive 3D delivery cube, industry & stack bento, fixed-scope tiers, and 30-minute audit CTA |
| `/solutions` | Industry playbooks and metrics for Healthcare, Real Estate, Local Trades, E-commerce, and Hospitality |
| `/products` | Interactive 6-card capability stack (`CardStack`) and filterable core system plates |
| `/blog` | Category-filtered field notes and agency comparisons |
| `/blog/[slug]` | Statically generated long-form articles with sticky table of contents and comparison tables |
| `/contact` | Low-friction 4-field audit request form wired to EmailJS |
| `/faq` | Searchable/expandable FAQ covering timelines, escalation, data security, pricing, and integrations |
| `/design-system` | Internal visual reference for typography, surfaces, and UI primitives |
| `/privacy-policy` | Privacy policy |
| `/terms-of-service` | Terms of service |
| `/security` | Security practices and data-handling overview |

Auto-generated metadata routes: `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`.

---

## Local Development

### Prerequisites

- Node.js 18+
- npm 9+

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Create `.env.local` in the repository root so the `/contact` form can send submissions through EmailJS:

```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
```

### 3. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command | Action |
| --- | --- |
| `npm run dev` | Starts Next.js dev server using `.next-dev/` |
| `npm run build` | Builds and statically exports all routes (`output: "export"`) |
| `npm run lint` | Runs Next.js ESLint checks |
| `npx tsc --noEmit` | Runs TypeScript type checking without emitting files |

> `next.config.ts` separates dev artifacts (`.next-dev`) from production builds (`.next-build`) and enables `output: "export"` only when `NODE_ENV === "production"`.

---

## Project Structure

```text
.
├── app/                        # Next.js App Router pages, layouts, and CSS
│   ├── layout.tsx              # Root layout, fonts, analytics, and JSON-LD
│   ├── page.tsx                # Homepage entry (Hero + HomeShowcase)
│   ├── globals.css             # Core styles, color tokens, and section layouts
│   ├── responsive.css          # Breakpoint and touch-device overrides
│   ├── sitemap.ts              # Generated sitemap.xml
│   ├── robots.ts               # Generated robots.txt
│   ├── manifest.ts             # Web app manifest
│   ├── blog/                   # /blog index and /blog/[slug] articles
│   ├── contact/                # /contact page
│   ├── design-system/          # /design-system reference page
│   ├── faq/                    # /faq page with FAQPage JSON-LD
│   ├── products/               # /products page
│   ├── solutions/              # /solutions page
│   ├── privacy-policy/         # /privacy-policy page
│   ├── security/               # /security page
│   └── terms-of-service/       # /terms-of-service page
├── components/                 # Page sections, animations, and UI primitives
│   ├── Header.tsx              # Fixed desktop + mobile navigation with banner preloading
│   ├── Hero.tsx                # Full-bleed video hero
│   ├── HomeShowcase.tsx        # Manifesto, pillars, 3D cube, bento, plans, audit CTA
│   ├── Solutions.tsx           # 5 industry sections, off-sector CTA, testimonials
│   ├── Products.tsx            # CardStack host, filter tabs, 4 product plates
│   ├── CardStack.tsx           # Framer Motion fanned 6-card deck
│   ├── Contact.tsx             # 4-field EmailJS form (Name, Email, optional Phone & Note)
│   ├── FAQ.tsx                 # Paginated accordion FAQ
│   ├── BlogIndex.tsx           # Category filter and article cards
│   ├── BlogArticle.tsx         # Article layout, comparison tables, sticky TOC
│   ├── Footer.tsx              # Marquee, CTA headline, links, brand banner
│   ├── MarqueeStrip.tsx        # Intersection-aware rAF logo marquee
│   ├── LenisInit.tsx           # Smooth scroll setup
│   ├── TiltInit.tsx            # Hover tilt initialization
│   └── ui/                     # Shared primitives (Accordion, Badge, Button, Card, Input, Textarea)
├── data/
│   ├── blog.ts                 # Blog posts, comparison tables, and article FAQs
│   └── faq.ts                  # Site-wide FAQ items
├── public/
│   ├── backgrounds/            # Hero video (.mp4/.webm), page banners, industry visuals (.webp)
│   ├── fonts/                  # Self-hosted ABCFavoritMono and OCRX woff2 files
│   └── icons/                  # Brand logos, favicons, and tech marks
├── docs/
│   └── screenshots/            # Production screenshots embedded in README.md
├── .agents/skills/             # Workspace AI skills (Hormozi offer/copywriting library)
├── next.config.ts              # Build config and static export toggle
├── vercel.json                 # Vercel framework configuration
└── package.json
```

---

## Where to Edit Content

- **Homepage copy & tiers:** `components/Hero.tsx` and `components/HomeShowcase.tsx`
- **Industry pages & metrics:** `components/Solutions.tsx`
- **Products & interactive cards:** `components/Products.tsx` and `components/CardStack.tsx`
- **Contact form & EmailJS fields:** `components/Contact.tsx`
- **FAQs:** `data/faq.ts` (rendered in `components/FAQ.tsx` and `app/faq/page.tsx` JSON-LD)
- **Blog articles & comparisons:** `data/blog.ts`
- **Global styles & breakpoints:** `app/globals.css` and `app/responsive.css`
- **Media assets:** `public/backgrounds/` (hero video uses `pi-glass-loop-prod.webm` + `.mp4` with `pi-glass-loop-poster.webp`)

---

## Deployment

Pushes to `main` deploy automatically on **Vercel** to [eledralabs.com](https://eledralabs.com).

- **Build command:** `npm run build`
- **Output:** Static export (`images.unoptimized: true`)
- **Required Vercel env vars:** `NEXT_PUBLIC_EMAILJS_SERVICE_ID`, `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`, `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`

---

## License

Licensed under the [GNU General Public License v3.0](LICENSE).
