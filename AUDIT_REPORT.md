# Merge Eco-Friendly Pvt. Ltd. — Phase 1 Codebase & Asset Audit Report

> **Branch:** `refactor/clean-structure` (branched from `main` at `cb88707`; working tree also holds 7 uncommitted recent edits — see Section 4.9)  
> **Repository:** `https://github.com/Devanshpatel07/mergeecoFriendly.git`  
> **Audit Mode:** Read-only inspection. **No files deleted or source files modified yet.**

---

## 1. Tech Stack, Package Manager & Entry Points

- **Framework:** Next.js (`14.2.35` installed; `"^14.2.15"` in `package.json`), **App Router** (`app/` directory, SSG via `generateStaticParams` + 1 dynamic API route)
- **Language:** TypeScript (`^5.4.5`, `"strict": true` in `tsconfig.json`)
- **UI & Styling:** React (`^18.3.1`), Tailwind CSS (`^3.4.3`), PostCSS (`^8.4.38`), `autoprefixer`, `lucide-react` icons, `clsx`, `tailwind-merge`
- **Forms, Validation & Email:** `react-hook-form`, `@hookform/resolvers`, `zod`, `resend`
- **Telemetry:** `@vercel/analytics`, `@vercel/speed-insights` (rendered conditionally when `process.env.VERCEL` is set)
- **Package Manager:** `npm` (`package-lock.json`, `238,274 B`)
- **Entry Points & Config:**
  - `app/layout.tsx` (`7` lines) — passthrough root layout
  - `app/page.tsx` (`5` lines) — server redirect `/` -> `/en`
  - `app/[locale]/layout.tsx` (`152` lines) — locale guard (`en` | `hi`), global metadata, Organization + WebSite JSON-LD, `<Header>`, `<main>`, `<Footer>`, `<FloatingOrderBar>`
  - `app/api/quote/route.ts` (`138` lines) — `POST` endpoint with Zod validation, IP rate limiter, honeypot, Resend email (or console mock fallback)
  - `app/robots.ts` (`16` lines) & `app/sitemap.ts` (`79` lines) — `robots.txt` & localized bilingual XML sitemap
  - `next.config.js` (`245` lines) — split `.next-dev` / `.next` `distDir`, webpack dev memory cache workaround for Windows `#` directory path, security/CSP headers, 30+ legacy/restructure `301` redirects

---

## 2. Current Folder Tree

Ignored build/system folders in workspace: `.git/`, `.next/`, `.next-dev/`, `node_modules/`. Root also contains stray `debug.log` (`4,184 B`) and `tsconfig.tsbuildinfo` (`101,027 B`).

```text
e:\C#\mergeecofriendly\
├── .env.example (423 B)
├── .eslintrc.json (40 B)
├── .gitignore (330 B)
├── debug.log (4,184 B)                 <-- untracked leftover log
├── next-env.d.ts (233 B)
├── next.config.js (245 lines)
├── package.json (40 lines)
├── package-lock.json (238,274 B)
├── postcss.config.js (83 B)
├── README.md (299 lines)               <-- outdated structure docs
├── tailwind.config.ts (73 lines)
├── tsconfig.json (40 lines)
├── vercel.json (6 lines)
├── app/
│   ├── globals.css (56 lines)
│   ├── global-error.tsx (32 lines)
│   ├── layout.tsx (7 lines)
│   ├── not-found.tsx (51 lines)
│   ├── page.tsx (5 lines)
│   ├── robots.ts (16 lines)
│   ├── sitemap.ts (79 lines)
│   ├── api/quote/route.ts (138 lines)
│   └── [locale]/
│       ├── error.tsx (47 lines)
│       ├── layout.tsx (152 lines)
│       ├── not-found.tsx (37 lines)
│       ├── page.tsx (94 lines)
│       ├── about/page.tsx (220 lines)
│       ├── contact/page.tsx (207 lines)
│       ├── factory/page.tsx (137 lines)
│       ├── privacy/page.tsx (119 lines)
│       ├── terms/page.tsx (114 lines)
│       └── products/
│           ├── page.tsx (305 lines)
│           ├── [slug]/page.tsx (462 lines)
│           ├── paper-cups/page.tsx (133 lines)
│           └── rosette/
│               ├── page.tsx (236 lines)
│               ├── candles/page.tsx (140 lines)
│               ├── home-decor/page.tsx (140 lines)
│               └── soaps/page.tsx (174 lines)
├── components/ (25 files)
│   ├── Badge.tsx, Breadcrumbs.tsx, BulkOrderCTA.tsx
│   ├── CatalogFilterChips.tsx, CatalogProductCard.tsx, CatalogProductDetailView.tsx
│   ├── CategoryCards.tsx, ComingSoonBanner.tsx, FactoryGallery.tsx
│   ├── FAQAccordion.tsx, FeaturedProduct.tsx, FloatingOrderBar.tsx
│   ├── Footer.tsx, Header.tsx, Hero.tsx, HowToOrder.tsx
│   ├── InstagramGrid.tsx, LanguageToggle.tsx, ProductCard.tsx
│   ├── QuoteForm.tsx, ReviewsSlider.tsx (UNUSED), SectionHeading.tsx
│   └── SizeGuide.tsx, WhyChooseUs.tsx, WomenSection.tsx
├── data/ (5 files)
│   ├── faq.json
│   ├── products.json                   <-- paper cups only (separate legacy schema)
│   ├── products.ts (786 lines)         <-- Rosette candles & home decor
│   ├── reviews.json                    <-- only imported by unused ReviewsSlider.tsx
│   └── team.json                       <-- quotes used; `image` paths unrendered
├── lib/ (7 files)
│   ├── catalog-scanner.ts (180 lines)
│   ├── i18n.ts, instagram.ts, seo.ts (484 lines), types.ts, utils.ts, whatsapp.ts
├── messages/ (2 files)
│   ├── en.json (281 lines), hi.json (281 lines)
├── public/ (259 files, 34.07 MB / 35,727,914 B)
│   ├── favicon.ico, favicon.png (unused), favicon.svg
│   ├── images/
│   │   ├── README_PHOTOS_NEEDED.md (unused)
│   │   ├── categories/                 (2 active WebP cutouts)
│   │   ├── factory/                    (13 unused WebPs)
│   │   ├── instagram/                  (6 active WebPs)
│   │   ├── logo/                       (4 matched / 7 extra unused)
│   │   ├── products/                   (22 unused/unrendered WebPs)
│   │   ├── team/                       (10 unrendered WebPs)
│   │   ├── uploaded_raw/               (24 unused raw WhatsApp JPEGs)
│   │   └── website-ready-images/
│   │       ├── 01_Hero_Images/         (1 OG image active, 3 unused)
│   │       ├── 02_Candle_Products/     (56 active files across 4 subdirs)
│   │       ├── 04_Manufacturing_Unit/  (4 unused WebPs)
│   │       └── 06_Other_Website_Images/Jasmonite_Home_Decor/ (87 active files across 3 subdirs)
│   └── screenshots/                    (16 unused verification PNGs)
└── scripts/ (24 files, 77.9 KB)        <-- only 2 used by package.json (`check-path.js`, `clean-next-mode.js`)
```

---

## 3. All Pages, Routes & Contents

| Route | Source File | Contents & Key Dependencies |
|---|---|---|
| `/` | `app/page.tsx` | Server `redirect('/en')` |
| `/[locale]` (`/en`, `/hi`) | `app/[locale]/page.tsx` | LocalBusiness JSON-LD, `Hero`, `CategoryCards`, `FeaturedProduct` (250ml cup + `SizeGuide`), `WhyChooseUs`, `BulkOrderCTA`, `InstagramGrid`, `HowToOrder` |
| `/[locale]/products` | `app/[locale]/products/page.tsx` | CollectionPage + Breadcrumb JSON-LD, `Breadcrumbs`, `CatalogFilterChips`, Paper Cups section (`ProductCard`), Rosette Candles & Home Decor grids (`CatalogProductCard`), Soaps banner (`ComingSoonBanner`), `BulkOrderCTA` |
| `/[locale]/products/paper-cups` | `app/[locale]/products/paper-cups/page.tsx` | Filtered `products.json` (`category === 'paper-cups'`, `ProductCard`), `CatalogFilterChips`, `BulkOrderCTA`, CollectionPage JSON-LD |
| `/[locale]/products/rosette` | `app/[locale]/products/rosette/page.tsx` | Rosette brand landing with 3 child category cards (`candles`, `home-decor`, `soaps` `ComingSoonBanner`), counts from `catalog-scanner.ts` |
| `/[locale]/products/rosette/candles` | `app/[locale]/products/rosette/candles/page.tsx` | Candles grid (`CatalogProductCard`), `CatalogFilterChips`, `BulkOrderCTA`, JSON-LD |
| `/[locale]/products/rosette/home-decor` | `app/[locale]/products/rosette/home-decor/page.tsx` | Home Decor grid (`CatalogProductCard`), `CatalogFilterChips`, `BulkOrderCTA`, JSON-LD |
| `/[locale]/products/rosette/soaps` | `app/[locale]/products/rosette/soaps/page.tsx` | Dynamic check on `soaps` folder; currently renders `ComingSoonBanner` + WhatsApp notify CTA |
| `/[locale]/products/[slug]` | `app/[locale]/products/[slug]/page.tsx` | Static params for 50 product paths (`en`+`hi`); branches between Rosette (`CatalogProductDetailView`) and `products.json` cups (with `SizeGuide`, `FAQAccordion`, `ProductCard`) |
| `/[locale]/about` | `app/[locale]/about/page.tsx` | Text-only narrative & guiding principles (zero photos), `WomenSection`, `BulkOrderCTA`, AboutPage JSON-LD |
| `/[locale]/factory` | `app/[locale]/factory/page.tsx` | Facility highlights, `FactoryGallery` (4 process steps, 4 photo-pending cards, empty video slot), `BulkOrderCTA` |
| `/[locale]/contact` | `app/[locale]/contact/page.tsx` | `QuoteForm`, Bhopal address/phone/email/hours, WhatsApp & social links, Google Maps embed, ContactPage JSON-LD |
| `/[locale]/privacy` | `app/[locale]/privacy/page.tsx` | DPDP Act 2023 & IT Act 2000 privacy policy (English body copy only) |
| `/[locale]/terms` | `app/[locale]/terms/page.tsx` | Commercial supply & payment terms (English body copy only) |
| `/api/quote` | `app/api/quote/route.ts` | `POST` handler validating `quoteSchema` & sending email via Resend (or console mock) |
| `/robots.txt`, `/sitemap.xml` | `app/robots.ts`, `app/sitemap.ts` | Crawl rules + localized hreflang XML sitemap for all static & product slugs |
| Error / 404 boundaries | `app/not-found.tsx`, `app/[locale]/not-found.tsx`, `app/[locale]/error.tsx`, `app/global-error.tsx` | Root/locale error recovery & 404 cards |
| 301 Redirects | `next.config.js` | 30+ legacy & restructure permanent redirects (`/glass`, `/candles`, `/soaps`, `/products?category=...`, `/our-product`, etc.) |

---

## 4. Code Quality, Bugs & Structural Problems

### 4.1 Duplicated Code & Parallel Pipelines
1. **Dual Product Catalog Architectures:**
   - Paper cups use `data/products.json` + `lib/types.ts` (`Product`) + `components/ProductCard.tsx` + `getProductJsonLd`.
   - Rosette candles & home decor use `data/products.ts` + `CatalogProduct` + `components/CatalogProductCard.tsx` + `components/CatalogProductDetailView.tsx` + `getCatalogProductJsonLd`.
   - Result: `app/[locale]/products/[slug]/page.tsx` (`462` lines) maintains two separate `generateMetadata` paths, two JSON-LD builders, and two completely separate JSX detail views.
2. **Duplicate Category Page Boilerplate:** `app/[locale]/products/rosette/candles/page.tsx` (`140` lines) and `app/[locale]/products/rosette/home-decor/page.tsx` (`140` lines) have near-identical structure, differing only in category key and metadata text.
3. **Repeated JSON-LD `<script>` Tags:** `23` manual `<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(...) }} />` blocks across `app/`.
4. **Hardcoded Bilingual Copy Split Across JSX & JSON:** `app/[locale]/about/page.tsx`, `contact/page.tsx`, `factory/page.tsx`, `components/FactoryGallery.tsx`, and `components/Header.tsx` contain inline `isHi ? ... : ...` strings alongside `messages/en.json` and `messages/hi.json`.

### 4.2 Very Large Files That Should Be Split (`>= 200` lines)
- `data/products.ts` — `786` lines (`32,186 B`) -> split by category (`candles.ts`, `home-decor.ts`, `paper-cups.ts`, `types.ts`)
- `lib/seo.ts` — `484` lines (`14,649 B`) -> split into metadata builders & schema generators
- `app/[locale]/products/[slug]/page.tsx` — `462` lines (`18,182 B`) -> unify on one product schema & shared detail view
- `components/Header.tsx` — `455` lines (`20,743 B`) -> extract `DesktopNav` dropdown & `MobileDrawer` accordion
- `components/CatalogProductDetailView.tsx` — `319` lines (`13,902 B`) -> extract `ProductGallery` & `ProductSpecsTable`
- `app/[locale]/products/page.tsx` — `305` lines -> extract section helper
- `messages/en.json` & `messages/hi.json` — `281` lines each
- `components/QuoteForm.tsx` — `267` lines -> extract schema/options constants & success card
- `next.config.js` — `245` lines -> move `redirects` list into dedicated module if desired
- `app/[locale]/products/rosette/page.tsx` (`236` lines), `about/page.tsx` (`220` lines), `contact/page.tsx` (`207` lines)

### 4.3 Inconsistent Naming
- **Theme Token Mismatch (`tailwind.config.ts`, `app/globals.css`):** Color tokens are still named `forest` (`#7E47C2` purple), `leaf` (`#9370DB` lavender), and `earth` (`#2E7D32` green) from an old green/terracotta palette.
- **Asset Prefix Mismatch (`roshat-*` vs `Rosette`):** All product assets inside `website-ready-images/` and IDs in `data/products.ts` use `roshat-*` (stripped dynamically by `cleanSlug` in `lib/catalog-scanner.ts`).
- **Folder & Script Case Mixing:** `public/images/website-ready-images/` mixes PascalCase/underscore (`01_Hero_Images`, `Jasmonite_Home_Decor`) with lowercase kebab-case (`categories/`, `paper-cups/`), and `scripts/` mixes `check-path.js` (kebab) with Python `snake_case.py` files.

### 4.4 Inline Styles, Inline Scripts & CSS
- **Render-blocking Font `@import`:** `app/globals.css:1` uses `@import url('https://fonts.googleapis.com/...')` instead of `next/font/google` (`--font-playfair`, `--font-poppins` variables).
- **Email HTML inline CSS:** `app/api/quote/route.ts:97-108` embeds HTML with inline `style=""`. No React `style={{}}` found in `app/` or `components/`.
- **JSON-LD `<script>` tags:** `23` `dangerouslySetInnerHTML` script blocks across routes.
- **Hardcoded Hex Values Outside Variables:** `app/global-error.tsx` hardcodes `#FAF6EE`, `#5A279B`, `#7E47C2`; `#25D366` / `#1EBE5D` repeated across `ProductCard.tsx`, `FeaturedProduct.tsx`, `QuoteForm.tsx`, `soaps/page.tsx`, `FloatingOrderBar.tsx`.

### 4.5 Unused CSS, Unused Code, Unused Dependencies & Dead Data
- **Unused CSS Class & Tailwind Token:** `.kraft-paper-bg` (`app/globals.css:43-47`) and `backgroundImage.kraft-pattern` (`tailwind.config.ts:66`) are unused anywhere. (`QuoteForm.tsx:90` also uses `animate-in fade-in`, which is unconfigured without `tailwindcss-animate`.)
- **Unused Component:** `components/ReviewsSlider.tsx` (`0` importers) and `data/reviews.json` (`0` live importers).
- **Unrendered Data Fields:** `data/team.json` includes `image` paths (`/images/team/*`), but `components/WomenSection.tsx` strictly renders text-only cards; `data/products.json` (`150ml-paper-cup`, `350ml-paper-cup`) lists `/images/products/paper-cup-*.webp` behind `photoComingSoon: true`.
- **Unused Exports in `lib/*.ts`:**
  - `lib/catalog-scanner.ts`: `getRosetteProducts`, `getHeroSlidesFromDisk`, `getManufacturingImagesFromDisk` (these two unused helpers point at `01_Hero_Images` and `04_Manufacturing_Unit`!)
  - `lib/i18n.ts`: `defaultLocale`
  - `lib/instagram.ts`: `INSTAGRAM_HANDLE`, `getInstagramDmUrl`
  - `lib/seo.ts`: `DEFAULT_OG_IMAGE`, `PageMetadataInput`, `resolveSiteImage`
  - `lib/types.ts`: `ProductBrand`, `ProductCategory`, `TeamMember`, `QuoteFormData`
  - `lib/whatsapp.ts`: `WhatsAppOrderParams`
- **Unused Prop:** `SizeGuide.tsx` accepts `cupCapacity` (`line 8`) but hardcodes `250 ml`.
- **Unused Translation Keys (`16` keys across `en.json` & `hi.json`):** `badges.foodGrade`, `badges.handmadeBhopal`, `badges.womenLed`, `catalog.decorEmptyDesc`, `catalog.groupCandles`, `catalog.groupCups`, `catalog.groupDecor`, `catalog.groupSoaps`, `catalog.handmadeBy`, `featured.trueSizeDesc`, `featured.trueSizeLabel`, `footer.legal`, `footer.tagline`, `hero.whatsappBtn`, `nav.langToggle`, `women.readMore`.
- **Unused Package Dependency:** `framer-motion` (`^11.2.10`) has `0` imports in the codebase. *(All other dependencies in `package.json` are used either directly or as Next/React/PostCSS runtime requirements like `react-dom`, `eslint`, `typescript`, `@types/*`.)*
- **Development/One-off Scripts & Logs:** `22` of `24` files in `scripts/` (`78,065 B`) and `debug.log` (`4,184 B`) are one-off build/patch/screenshot scripts not referenced by `package.json` or Next.js runtime. (`README.md` is also outdated.)

### 4.6 Bugs, `console.*`, `any` Types, Encoding & Accessibility Issues
- **Bug — Mojibake in WhatsApp URLs:** `lib/whatsapp.ts:14-59` contains corrupted UTF-8 characters (`â€¢` and `â€”` instead of `•` and `—`) sent inside customer WhatsApp messages.
- **Bug — Dead `errorMsg` State in QuoteForm:** `components/QuoteForm.tsx:31,50,81` sets `errorMsg` when `/api/quote` fails and imports `AlertCircle` (`line 8`), yet never renders `errorMsg` in JSX.
- **Bug — Empty `<iframe>` Source:** `components/FactoryGallery.tsx:175` renders `<iframe src="" ... />`.
- **Missing Hindi Translation Bodies:** `app/[locale]/privacy/page.tsx` and `app/[locale]/terms/page.tsx` display English-only prose on `/hi/privacy` and `/hi/terms`.
- **Accessibility Issues:**
  - `components/Footer.tsx:24-29`: `<Image src="/images/logo/logo-square.png" fill ... />` omits `sizes=`, causing Next/Image to request `w=3840` for a `48px` icon.
  - `components/QuoteForm.tsx`: `<label>` tags omit `htmlFor` / `id` input associations; form placeholders & `<select>` options stay English-only on `/hi`.
  - Heading level skips (`<h1>` -> `<h3>`): `privacy/page.tsx:43`, `terms/page.tsx:43`, `contact/page.tsx:99`, `factory/page.tsx:96` (`<h4>` inside `SizeGuide.tsx:13`).
  - Inline `<svg>` illustrations in `components/SizeGuide.tsx:38,48,73` lack `aria-hidden="true"` / `role="img"`.
- **`console.*` Calls (`8` total):** `app/api/quote/route.ts` (`6` calls — email debug logs & errors), `app/[locale]/error.tsx:15` (`1`), `components/QuoteForm.tsx:78` (`1`).
- **TypeScript `any` (`17` occurrences across `15` files):** Most components type `dict: any` instead of sharing `Dictionary` inferred from `lib/i18n.ts`.

### 4.7 Uncommitted Working Tree State on Branch
Already carried onto `refactor/clean-structure` from your latest session:
- Modified: `app/[locale]/page.tsx`, `components/CategoryCards.tsx`, `components/FactoryGallery.tsx`, `components/Hero.tsx`, `messages/en.json`, `messages/hi.json`
- Untracked: `public/images/categories/rosette-candles-cover.webp`, `public/images/categories/rosette-home-decor-cover.webp`

---

## 5. `public/` Assets, Unused Files, Duplicates & Oversized Images

**Summary (`public/` total: `259` files, `35,727,914 B` / `34.07 MB`):**
- **Actively Used in Live Website:** **`156` files** (`23,161,201 B` / `22.09 MB`)
- **Unused / Unrendered in Live Website:** **`103` files** (`12,566,713 B` / `11.98 MB` — **35.2% of `public/` size!**)

### 5.1 Unused / Unrendered Files in `public/` (`103` files, `11.98 MB`)

| Folder / Group | Files | Total Size | Why Unused / Notes |
|---|---:|---:|---|
| `public/images/uploaded_raw/*` | 24 | 3,714,644 B (3.54 MB) | Raw WhatsApp JPEGs (`raw_01`–`raw_24`); `22` appear only in historical scripts, `2` (`raw_04`, `raw_07`) nowhere |
| `public/images/products/*` | 22 | 2,461,974 B (2.35 MB) | Legacy v1 images (`candle-*`, `soap-*`, `paper-cup-250ml`, `paper-cup-printed-designs`); `paper-cup-150ml.webp` & `paper-cup-350ml.webp` appear in `products.json` only with `photoComingSoon: true` (never rendered) |
| `public/images/team/*` | 10 | 1,976,924 B (1.89 MB) | `artisan-*`, `founder-showcase`, `hero-women-products`, `women-handcrafted-showcase`, plus `team-founder.webp`, `team-bhopal-artisans.webp`, `team-quality-inspectors.webp` (referenced in `team.json` only; `WomenSection.tsx` has zero photos) |
| `public/screenshots/*` | 16 | 1,928,448 B (1.84 MB) | Test screenshots (`home-*.png`, `products-*.png`, `test.png`, etc.) left inside deployable `public/` |
| `public/images/factory/*` | 13 | 1,007,754 B (984.1 KB) | Replaced by photo-pending icon cards in `FactoryGallery.tsx` |
| `public/images/logo/*` extras + `/favicon.png` | 10 | 727,641 B (710.6 KB) | `/favicon.png`, `/images/logo/favicon.{ico,png,svg}`, `logo-512.png`, `logo-original.jpg`, `logo-square.{svg,webp}`, `logo-horizontal.svg`, `logo-white.svg` (only root `/favicon.ico`, `/favicon.svg`, `/images/logo/logo-180.png`, and `/images/logo/logo-square.png` are referenced by `layout.tsx`, `Header`, `Footer`, `seo.ts`) |
| `public/images/website-ready-images/04_Manufacturing_Unit/*` | 4 | 569,080 B (555.7 KB) | `roshat-artisan-candle-studio.webp`, `roshat-cup-die-cutting-station.webp`, `roshat-manufacturing-shopfloor.webp`, `roshat-paper-cup-forming-unit.webp` (dead `getManufacturingImagesFromDisk()`) |
| `public/images/website-ready-images/01_Hero_Images/*` (3 of 4) | 3 | 173,992 B (169.9 KB) | `roshat-hero-festive-trays.webp`, `roshat-hero-floral-gifting.webp`, `roshat-hero-manufacturing-unit.webp` *(keep `roshat-hero-candles-collection.webp` `44,096 B` — used as OG image in `home` & `rosette` metadata)* |
| `public/images/README_PHOTOS_NEEDED.md` | 1 | 6,256 B (6.1 KB) | Internal developer checklist sitting in public assets |

*(All `56` candle files across `02_Candle_Products/`'s 4 subdirectories and all `87` decor files across `06_Other_Website_Images/Jasmonite_Home_Decor/`'s `3` subdirectories were verified 1-to-1 against `data/products.ts` and `lib/catalog-scanner.ts` — **0 orphaned files** inside those two active product trees.)*

### 5.2 Exact Duplicate Images (SHA-256 Verified — `14` Groups, `3.07 MB` Wasted)

1. **6 identical copies (`194,696 B` each, `973,480 B` wasted):**
   - KEEP: `/images/instagram/insta-3.webp` (used in `InstagramGrid.tsx`)
   - Unused duplicates: `/images/products/candle-garden-daisies.webp`, `/images/team/artisan-2.webp`, `/images/team/artisan-candle-making.webp`, `/images/team/team-bhopal-artisans.webp`, `/images/website-ready-images/04_Manufacturing_Unit/roshat-artisan-candle-studio.webp`
2. **3 identical copies (`239,292 B` each):** `/images/team/artisan-3.webp`, `/images/team/founder-showcase.webp`, `/images/team/team-founder.webp` *(all 3 unrendered)*
3. **3 identical copies (`215,310 B` each):** `/images/products/soap-shea-butter.webp`, `/images/team/artisan-1.webp`, `/images/team/team-quality-inspectors.webp` *(all 3 unrendered)*
4. **3 identical copies (`173,512 B` each):** `/images/factory/cleanroom.webp`, `/images/factory/factory-shopfloor-overview.webp`, `/images/website-ready-images/04_Manufacturing_Unit/roshat-manufacturing-shopfloor.webp` *(all 3 unused)*
5. **3 identical copies (`128,898 B` each):** `/images/factory/factory-forming-machine.webp`, `/images/factory/machine-paper-cup.webp`, `/images/website-ready-images/04_Manufacturing_Unit/roshat-paper-cup-forming-unit.webp` *(all 3 unused)*
6. **3 identical copies (`71,974 B` each):** `/images/factory/die-cutting.webp`, `/images/factory/factory-die-cutting.webp`, `/images/website-ready-images/04_Manufacturing_Unit/roshat-cup-die-cutting-station.webp` *(all 3 unused)*
7. **2 identical copies (`147,490 B`):** KEEP `/images/instagram/insta-4.webp`; unused `/images/products/candle-ombre-peonies.webp`
8. **2 identical copies (`131,664 B`):** KEEP `/images/instagram/insta-1.webp`; unused `/images/products/candle-festive-modak.webp`
9. **2 identical copies (`122,170 B`):** `/images/team/hero-women-products.webp`, `/images/team/women-handcrafted-showcase.webp` *(both unused)*
10. **2 identical copies (`93,210 B`):** `/images/products/soap-charcoal.webp`, `/images/products/soap-neem-tulsi.webp` *(both unused)*
11. **2 identical copies (`77,496 B`):** `/images/products/candle-rose-blossom.webp`, `/images/products/candle-sandalwood.webp` *(both unused)*
12. **2 identical copies (`9,037 B`):** KEEP `/favicon.ico`; unused duplicate `/images/logo/favicon.ico`
13. **2 identical copies (`2,786 B`):** `/favicon.png`, `/images/logo/favicon.png` *(both unused)*
14. **2 identical copies (`560 B`):** KEEP `/favicon.svg`; unused duplicate `/images/logo/favicon.svg`

### 5.3 Oversized Active Images (Convert PNG -> WebP / Resize)

Even among actively used files (`156` files = `22.09 MB`), **15 PNG files account for ~16.2 MB (`73%`)**:
- **14 files in `/images/website-ready-images/02_Candle_Products/transparent-png/*.png` (`15,770.9 KB` total):**
  - Top offenders: `roshat-floral-candles-assorted-pastel.png` (`2,651.6 KB`, `1473x1437`), `roshat-floral-candles-assorted-pink.png` (`2,263.5 KB`, `1423x1425`), `roshat-flower-cluster-candles-pink-and-yellow.png` (`1,655.6 KB`, `1272x1414`), `roshat-seashell-shaped-floral-candles.png` (`1,442.8 KB`, `1444x1474`), `roshat-scalloped-tray-peony-candle.png` (`1,341.6 KB`, `1361x1365`), `roshat-double-tray-floral-candles-pink.png` (`1,089.5 KB`), `roshat-oval-tray-purple-rose-candle.png` (`1,039.7 KB`), `roshat-rose-pillar-candle-blush-pink.png` (`902.4 KB`), `roshat-double-tray-floral-candles.png` (`809.9 KB`), plus `5` others `277 KB–709 KB`. Converting these to lossless/high-quality RGBA **WebP** (`800–1200px`) will cut ~`13–14 MB` with zero visual change.
- **`/images/logo/logo-square.png` (`814.4 KB`, `1024x1024`):** Notice `public/images/logo/logo-square.webp` (`103.2 KB`) or a crisp `256px`/`512px` PNG/WebP (`< 40 KB`) is ~20x smaller; also fix `Footer.tsx` missing `sizes=` on `<Image fill>`.

---

## 6. Decisions / Approval Needed Before Phase 2 & Phase 3

Please confirm how you would like me to proceed on these items before I make any refactor edits or `git rm` deletions:

1. **Unused `public/` files (`103` files, `11.98 MB`):** Approve deleting all listed unused groups (`screenshots/`, `images/uploaded_raw/`, `images/products/`, `images/factory/`, `images/team/`, unused `images/logo/` & `favicon.png`, `04_Manufacturing_Unit/`, 3 unused slides in `01_Hero_Images/`, `README_PHOTOS_NEEDED.md`) via `git rm`? *(Specifically confirm `images/team/*` since `About Us` is intentionally photo-free.)*
2. **Oversized `transparent-png/*.png` (`15.4 MB` -> ~`1–2 MB` WebP):** Should I convert those 14 candle cutouts to compressed RGBA WebP (keeping the old names or updating `products.ts` paths) or leave them untouched as PNGs?
3. **One-off Python & Debug Scripts (`scripts/`, `22` files + `debug.log`):** Should I delete the `22` historical `scripts/*.py` scripts + `debug.log` (keeping `scripts/check-path.js` & `scripts/clean-next-mode.js` used by `package.json`), or keep some `prepare_*.py` scripts?
4. **Dead Code (`ReviewsSlider.tsx` + `data/reviews.json`, `framer-motion` dependency):** Approve deleting `ReviewsSlider.tsx` + `data/reviews.json` and uninstalling unused `framer-motion`, or keep `ReviewsSlider` for later?
5. **Structure Mapping & Branch State:**
   - Approve committing the existing 7 local homepage/cover updates onto `refactor/clean-structure` first as a clean baseline commit before beginning Phase 2 refactoring?
   - For Next.js App Router, keep `app/` cleanly at project root (or `src/app`, `src/components`, `src/data`, `src/styles`, `src/lib`, `src/messages` with `tsconfig.json` `@/* -> ./src/*`) while preserving all exact routes, redirects, styles, and visual design?
