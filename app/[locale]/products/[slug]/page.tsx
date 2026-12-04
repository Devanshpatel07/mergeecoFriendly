import React from 'react';
import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getDictionary, locales } from '@/lib/i18n';
import { Badge } from '@/components/Badge';
import { SizeGuide } from '@/components/SizeGuide';
import { FAQAccordion } from '@/components/FAQAccordion';
import { ProductCard } from '@/components/ProductCard';
import { ComingSoonBanner } from '@/components/ComingSoonBanner';
import { Breadcrumbs, BreadcrumbItem } from '@/components/Breadcrumbs';
import { CatalogProductDetailView } from '@/components/CatalogProductDetailView';
import { buildWhatsAppOrderUrl } from '@/lib/whatsapp';
import { getInstagramProfileUrl } from '@/lib/instagram';
import {
  buildPageMetadata,
  getBreadcrumbJsonLd,
  getCatalogProductJsonLd,
  getFaqJsonLd,
  getProductJsonLd,
} from '@/lib/seo';
import { getAllCatalogProducts } from '@/lib/catalog-scanner';
import productsData from '@/data/products.json';
import faqData from '@/data/faq.json';
import { Product, FAQItem } from '@/lib/types';
import { MessageCircle, Instagram, CheckCircle2, ShieldCheck, Truck, RefreshCw } from 'lucide-react';

interface ProductDetailPageProps {
  params: {
    locale: string;
    slug: string;
  };
}

export async function generateStaticParams() {
  const paths: { locale: string; slug: string }[] = [];
  const seen = new Set<string>();
  const catalogProducts = getAllCatalogProducts();

  locales.forEach((locale) => {
    catalogProducts.forEach((product) => {
      const key = `${locale}:${product.slug}`;
      if (!seen.has(key)) {
        seen.add(key);
        paths.push({ locale, slug: product.slug });
      }
    });
    productsData.forEach((product) => {
      const key = `${locale}:${product.slug}`;
      if (!seen.has(key)) {
        seen.add(key);
        paths.push({ locale, slug: product.slug });
      }
    });
  });

  return paths;
}

export async function generateMetadata({
  params,
}: ProductDetailPageProps): Promise<Metadata> {
  const locale = (params.locale === 'hi' ? 'hi' : 'en') as 'en' | 'hi';

  const catalogProduct = getAllCatalogProducts().find((p) => p.slug === params.slug);
  if (catalogProduct) {
    const categoryKeywords =
      catalogProduct.category === 'candles'
        ? [
            'handcrafted soy wax candles bhopal',
            'rosette candles india',
            'sculpted gifting candles mp',
          ]
        : [
            'jasmonite home decor india',
            'handcrafted trinket tray bhopal',
            'rosette home decor gifts',
          ];

    return buildPageMetadata({
      locale,
      path: `/products/${catalogProduct.slug}`,
      title: `${catalogProduct.name} — ${catalogProduct.brandLabel}`,
      description: catalogProduct.description,
      keywords: [
        catalogProduct.name.toLowerCase(),
        catalogProduct.brandLabel.toLowerCase(),
        'rosette bhopal',
        'merge eco friendly bhopal',
        ...categoryKeywords,
      ],
      ogTitle: `${catalogProduct.name} handmade by ${catalogProduct.brandLabel}`,
      imagePath: catalogProduct.mainImage,
    });
  }

  const product = productsData.find((p) => p.slug === params.slug);
  if (!product) return {};

  const name = product.name[locale] || product.name.en;
  const description = product.shortDescription[locale] || product.shortDescription.en;

  return buildPageMetadata({
    locale,
    path: `/products/${product.slug}`,
    title: `${name} — Merge Eco-Friendly`,
    description,
    keywords: [
      name.toLowerCase(),
      '250 ml paper cup bhopal',
      'food grade paper cup manufacturer madhya pradesh',
      'disposable tea coffee paper cups wholesale india',
      'merge eco friendly pvt ltd',
    ],
    ogTitle: `${name} | Merge Eco-Friendly Bhopal`,
    imagePath: product.images?.[0],
  });
}

export default function ProductDetailPage({ params }: ProductDetailPageProps) {
  const locale = (params.locale === 'hi' ? 'hi' : 'en') as 'en' | 'hi';
  const dict = getDictionary(locale);

  // 1. Check `/data/products.ts` Rosette catalog first
  const allCatalog = getAllCatalogProducts();
  const catalogProduct = allCatalog.find((p) => p.slug === params.slug);
  if (catalogProduct) {
    const related = allCatalog
      .filter((p) => p.slug !== catalogProduct.slug && p.category === catalogProduct.category)
      .slice(0, 4);

    const catPath =
      catalogProduct.category === 'candles'
        ? '/products/rosette/candles'
        : catalogProduct.category === 'soaps'
          ? '/products/rosette/soaps'
          : catalogProduct.category === 'paper-cups'
            ? '/products/paper-cups'
            : '/products/rosette/home-decor';

    const catLabel =
      catalogProduct.category === 'candles'
        ? dict.catalog.breadcrumbs.candles
        : catalogProduct.category === 'soaps'
          ? dict.catalog.breadcrumbs.soaps
          : catalogProduct.category === 'paper-cups'
            ? dict.catalog.breadcrumbs.paperCups
            : dict.catalog.breadcrumbs.homeDecor;

    const productJsonLd = getCatalogProductJsonLd(catalogProduct, locale);
    const breadcrumbJsonLd = getBreadcrumbJsonLd(
      [
        { name: dict.catalog.breadcrumbs.home, path: '' },
        { name: dict.catalog.breadcrumbs.products, path: '/products' },
        { name: dict.catalog.breadcrumbs.rosette, path: '/products/rosette' },
        { name: catLabel, path: catPath },
        { name: catalogProduct.name, path: `/products/${catalogProduct.slug}` },
      ],
      locale
    );

    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        />
        <CatalogProductDetailView
          product={catalogProduct}
          relatedProducts={related}
          locale={locale}
          dict={dict}
        />
      </>
    );
  }

  // 2. Fallback to `products.json` entries (250ml paper cups, etc.)
  const product = productsData.find((p) => p.slug === params.slug) as unknown as Product;

  if (!product) {
    notFound();
  }

  const productName = product.name[locale] || product.name.en;
  const jsonLd = getProductJsonLd(product, locale);
  const isCups = product.category === 'paper-cups';
  const catPath = isCups
    ? '/products/paper-cups'
    : product.category === 'candles'
      ? '/products/rosette/candles'
      : product.category === 'soaps'
        ? '/products/rosette/soaps'
        : '/products/rosette/home-decor';
  const catLabel = isCups
    ? dict.catalog.breadcrumbs.paperCups
    : product.category === 'candles'
      ? dict.catalog.breadcrumbs.candles
      : product.category === 'soaps'
        ? dict.catalog.breadcrumbs.soaps
        : dict.catalog.breadcrumbs.homeDecor;

  const breadcrumbJsonLd = getBreadcrumbJsonLd(
    [
      { name: dict.catalog.breadcrumbs.home, path: '' },
      { name: dict.catalog.breadcrumbs.products, path: '/products' },
      ...(isCups ? [] : [{ name: dict.catalog.breadcrumbs.rosette, path: '/products/rosette' }]),
      { name: catLabel, path: catPath },
      { name: productName, path: `/products/${product.slug}` },
    ],
    locale
  );

  const breadcrumbItems: BreadcrumbItem[] = [
    { label: dict.catalog.breadcrumbs.home, href: `/${locale}` },
    { label: dict.catalog.breadcrumbs.products, href: `/${locale}/products` },
    ...(isCups
      ? []
      : [{ label: dict.catalog.breadcrumbs.rosette, href: `/${locale}/products/rosette` }]),
    { label: catLabel, href: `/${locale}${catPath}` },
    { label: productName },
  ];

  const relatedProducts = (productsData as unknown as Product[])
    .filter((p) => p.slug !== product.slug && p.category === product.category)
    .slice(0, 3);

  const whatsappUrl = buildWhatsAppOrderUrl({
    productName: product.name.en,
    category: product.category,
    size: product.sizes ? product.sizes[0] : undefined,
    quantity: '1',
  });

  const relevantFaqs = (faqData as unknown as FAQItem[]).filter(
    (f) =>
      f.category === (isCups ? 'cups' : product.category) || f.category === 'general'
  );
  const faqJsonLd =
    relevantFaqs.length > 0 ? getFaqJsonLd(relevantFaqs, locale) : null;

  const showPhotoBanner = product.photoComingSoon || !product.images || product.images.length === 0;

  return (
    <article className="py-12 md:py-16 bg-cream">
      {/* Product, Breadcrumb & FAQ JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={breadcrumbItems} />

        {/* Main Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Coming Soon Banner or Image Gallery + Badges */}
          <div className="lg:col-span-6 space-y-6">
            {showPhotoBanner ? (
              <div className="rounded-3xl overflow-hidden border-2 border-forest/20 shadow-kraft-lg bg-cream">
                <ComingSoonBanner
                  title={dict.catalog.photoComingSoon}
                  subtitle={dict.catalog.cupBannerSubtitle}
                  badge={product.inStock ? 'In Stock' : dict.catalog.comingSoon}
                  icon={isCups ? 'cup' : 'droplet'}
                  ratio="4/3"
                  className="rounded-none border-0 shadow-none"
                />
                {product.badges && product.badges.length > 0 && (
                  <div className="px-5 py-3.5 bg-cream-light border-t border-forest/15 flex flex-wrap gap-2">
                    {product.badges.map((badge, idx) => (
                      <Badge key={idx} label={badge} variant="cream" />
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="relative aspect-square w-full rounded-3xl overflow-hidden border-2 border-forest/20 shadow-kraft-lg bg-cream-warm">
                <Image
                  src={product.images[0]}
                  alt={product.name.en}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 540px"
                  className="object-cover"
                />
                <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                  {product.badges?.map((badge, idx) => (
                    <Badge key={idx} label={badge} variant="cream" />
                  ))}
                </div>
              </div>
            )}

            {/* True Size Guide visual (Specifically for paper cups) */}
            {isCups && <SizeGuide cupCapacity="250 ml" />}
          </div>

          {/* Right Column: Title, Specs, Ingredients, Order Buttons */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-earth mb-2">
                <span>
                  {isCups
                    ? dict.nav.paperCups
                    : `${product.brandLabel || 'Rosette'} • ${catLabel}`}
                </span>
                <span>•</span>
                <span className="text-leaf-dark">Made in Bhopal</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-forest-dark leading-tight">
                {productName}
              </h1>
              <div className="mt-3 flex items-baseline gap-3">
                {product.inStock ? (
                  <span className="text-xs px-3 py-1 rounded-full bg-forest/10 text-forest-dark font-semibold">
                    In Stock • Ready to Dispatch
                  </span>
                ) : (
                  <span className="text-xs px-3 py-1 rounded-full bg-earth/10 text-earth font-semibold">
                    {product.comingSoon ? 'Coming Soon' : 'Wholesale on Request'}
                  </span>
                )}
              </div>
            </div>

            <p className="text-base text-ink leading-relaxed">
              {product.description[locale] || product.description.en}
            </p>

            {/* Soap Ingredients / Benefits if applicable */}
            {product.ingredients && product.ingredients.length > 0 && (
              <div className="p-5 rounded-2xl bg-cream-warm border border-forest/15 space-y-3">
                <h2 className="font-serif font-bold text-sm text-forest-dark uppercase tracking-wider">
                  Pure Botanicals &amp; Ingredients
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-ink">
                  {product.ingredients.map((ing, i) => (
                    <li key={i} className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-leaf shrink-0" />
                      <span>{ing}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Specs Table */}
            <div className="rounded-2xl border border-forest/15 overflow-hidden bg-cream-light shadow-sm">
              <div className="bg-forest px-4 py-2.5 text-cream text-xs font-bold tracking-wider uppercase">
                Technical Specifications
              </div>
              <dl className="divide-y divide-forest/10 text-sm">
                {Object.entries(product.specs).map(([key, val]) => (
                  <div key={key} className="px-4 py-2.5 grid grid-cols-3 gap-2">
                    <dt className="font-semibold text-forest-dark col-span-1">{key}</dt>
                    <dd className="text-ink-muted col-span-2">{val}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Pack sizes and MOQ */}
            {product.packSizes && (
              <div className="p-4 rounded-xl bg-cream-warm border border-forest/15">
                <span className="text-xs font-bold uppercase tracking-wider text-forest block mb-1">
                  Available Pack Options
                </span>
                <p className="text-sm font-medium text-ink">
                  {product.packSizes.join(' • ')}
                </p>
                <p className="text-xs text-ink-muted mt-1">
                  MOQ: {product.moq}
                </p>
              </div>
            )}

            {/* Dual Ordering Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full text-base font-bold text-cream bg-[#25D366] hover:bg-[#1EBE5D] shadow-md hover:shadow-lg transition-all"
              >
                <MessageCircle className="w-5 h-5 fill-cream" />
                <span>Order on WhatsApp</span>
              </a>

              <a
                href={getInstagramProfileUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full text-base font-bold text-forest bg-cream-warm hover:bg-forest/10 border-2 border-forest/20 shadow-sm hover:shadow transition-all"
              >
                <Instagram className="w-5 h-5 text-earth" />
                <span>Order on Instagram</span>
              </a>
            </div>

            {/* Trust Badges */}
            <div className="pt-4 grid grid-cols-3 gap-3 border-t border-forest/10 text-center">
              <div className="flex flex-col items-center p-2 rounded-xl bg-cream/70">
                <ShieldCheck className="w-4 h-4 text-forest mb-1" />
                <span className="text-[10px] font-bold text-forest-dark">Food-Grade / Safe</span>
              </div>
              <div className="flex flex-col items-center p-2 rounded-xl bg-cream/70">
                <Truck className="w-4 h-4 text-earth mb-1" />
                <span className="text-[10px] font-bold text-forest-dark">Pan-India Transit</span>
              </div>
              <div className="flex flex-col items-center p-2 rounded-xl bg-cream/70">
                <RefreshCw className="w-4 h-4 text-earth mb-1" />
                <span className="text-[10px] font-bold text-forest-dark">Eco-Friendly Packing</span>
              </div>
            </div>
          </div>
        </div>

        {/* Product FAQs */}
        {relevantFaqs.length > 0 && (
          <div className="mt-20 pt-12 border-t border-forest/15">
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-forest-dark mb-6 text-center">
              Frequently Asked Questions
            </h2>
            <div className="max-w-3xl mx-auto">
              <FAQAccordion items={relevantFaqs} locale={locale} />
            </div>
          </div>
        )}

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-20 pt-12 border-t border-forest/15">
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-forest-dark mb-8 text-center">
              More Eco-Friendly Products
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedProducts.map((p) => (
                <ProductCard key={p.slug} product={p} locale={locale} dict={dict} />
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
