# Merge Eco-Friendly Pvt. Ltd. — Official Website

Modern, responsive, bilingual (English `/en` & Hindi `/hi`) B2B & retail catalog website for **Merge Eco-Friendly Pvt. Ltd.** (Trilanga, Shahpura, Bhopal, Madhya Pradesh, India) and its artisan lifestyle brand **Rosette**.

## Tech Stack

- **Framework:** Next.js 14 (App Router, SSG via `generateStaticParams`, API route `/api/quote`)
- **Language:** TypeScript (`strict: true`)
- **Styling:** Tailwind CSS 3 + CSS custom properties (`src/styles/variables.css`)
- **Forms & Email:** `react-hook-form`, `@hookform/resolvers`, `zod`, `resend`
- **Icons:** `lucide-react`
- **Package Manager:** `npm`

---

## Project Structure

```text
mergeecofriendly/
├── public/
│   ├── favicon.ico / favicon.svg
│   └── assets/images/
│       ├── brand/           # Optimized logo PNG/WebP & Apple touch icon
│       ├── categories/      # Homepage category card transparent WebP cutouts
│       ├── hero/            # Open Graph banner image
│       ├── instagram/       # Homepage Instagram feed grid WebP photos
│       ├── candles/         # Rosette candles (`product/`, `thumb/`, `gallery/`, `cutout/`)
│       └── home-decor/      # Rosette Jasmonite decor (`product/`, `thumb/`, `gallery/`)
├── src/
│   ├── app/
│   │   ├── [locale]/
│   │   │   ├── home/page.tsx          # Dedicated /home route alias (canonical -> /[locale])
│   │   │   ├── page.tsx               # Primary locale homepage (/en, /hi)
│   │   │   ├── about/page.tsx         # Company story, women-led mission & team quotes
│   │   │   ├── factory/page.tsx       # Manufacturing unit & process steps
│   │   │   ├── contact/page.tsx       # Quote request form, contact info & map
│   │   │   ├── products/              # All products, Paper Cups, Rosette hub, Candles, Home Decor, Soaps, [slug]
│   │   │   ├── privacy/page.tsx       # DPDP Act 2023 privacy policy
│   │   │   └── terms/page.tsx         # Supply & payment terms
│   │   ├── api/quote/route.ts         # Quote submission handler with Resend & rate limit
│   │   ├── robots.ts / sitemap.ts     # Search engine indexing & localized hreflang sitemap
│   ├── components/
│   │   ├── ui/                        # Badge, SectionHeading
│   │   ├── layout/                    # Header, DesktopNav, MobileDrawer, Footer, Breadcrumbs, LanguageToggle, FloatingOrderBar, JsonLd
│   │   ├── home/                      # HomePageContent, Hero, CategoryCards, FeaturedProduct, SizeGuide, WhyChooseUs, BulkOrderCTA, InstagramGrid, HowToOrder
│   │   ├── catalog/                   # CategoryCatalogView, CatalogFilterChips, CatalogProductCard, CatalogProductDetailView, PaperCupCard, PaperCupDetailView, ComingSoonBanner, FAQAccordion
│   │   ├── about/                     # WomenSection
│   │   ├── factory/                   # FactoryGallery
│   │   └── contact/                   # QuoteForm & Zod schema
│   ├── data/
│   │   ├── products/                  # Typed Paper Cups, Rosette Candles & Jasmonite Home Decor data
│   │   ├── faq.json / team.json
│   │   └── redirects.js               # Legacy & restructure 301 redirects
│   ├── lib/
│   │   ├── catalog.ts                 # Product data merger + runtime `/public/assets/images` disk scanner
│   │   ├── i18n.ts                    # Typed bilingual dictionary loader (`en` / `hi`)
│   │   ├── seo/                       # Metadata builders & Schema.org JSON-LD graph helpers
│   │   ├── instagram.ts / whatsapp.ts / utils.ts
│   ├── messages/                      # `en.json` & `hi.json`
│   └── styles/                        # `variables.css` & `globals.css`
├── scripts/
│   ├── check-path.js                  # Windows path length safety check
│   └── clean-next-mode.js             # Keeps `.next` (build) & `.next-dev` (dev) isolated
├── next.config.js
├── tailwind.config.ts
└── tsconfig.json                      # `@/*` maps cleanly to `./src/*`
```

---

## Install & Run Locally

```bash
# 1. Install dependencies
npm install

# 2. Optional: configure local environment variables
cp .env.example .env.local

# 3. Start development server (uses `.next-dev`)
npm run dev
```

Open [http://localhost:3000/en](http://localhost:3000/en) (or [http://localhost:3000/en/home](http://localhost:3000/en/home)).

---

## Lint, Typecheck & Production Build

```bash
# Lint codebase
npm run lint

# Type-check TypeScript
npx tsc --noEmit

# Build optimized production bundle (outputs to `.next`)
npm run build

# Start production server
npm run start
```
