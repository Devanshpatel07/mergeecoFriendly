import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getDictionary } from '@/lib/i18n';
import { SectionHeading } from '@/components/SectionHeading';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CatalogFilterChips } from '@/components/CatalogFilterChips';
import { ProductCard } from '@/components/ProductCard';
import { CatalogProductCard } from '@/components/CatalogProductCard';
import { ComingSoonBanner } from '@/components/ComingSoonBanner';
import { BulkOrderCTA } from '@/components/BulkOrderCTA';
import { getAllCatalogProducts } from '@/lib/catalog-scanner';
import {
  buildPageMetadata,
  getBreadcrumbJsonLd,
  getCollectionPageJsonLd,
} from '@/lib/seo';
import productsData from '@/data/products.json';
import { Product } from '@/lib/types';

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const locale = (params.locale === 'hi' ? 'hi' : 'en') as 'en' | 'hi';
  return buildPageMetadata({
    locale,
    path: '/products',
    title:
      locale === 'hi'
        ? 'उत्पाद संग्रह — पेपर कप एवं रोसेट (मोमबत्तियां, होम डेकोर, साबुन)'
        : 'Products — Paper Cups & Rosette (Candles, Home Decor, Soaps)',
    description:
      locale === 'hi'
        ? 'भोपाल में निर्मित पर्यावरण-अनुकूल पेपर कप और रोसेट हस्तनिर्मित सोया मोमबत्तियां, जैस्मोनाइट होम डेकोर और प्राकृतिक साबुन देखें।'
        : 'Browse eco-friendly paper cups manufactured by Merge Eco-Friendly alongside the Rosette collection of handcrafted candles, Jasmonite home decor, and natural soaps.',
    imagePath:
      '/images/website-ready-images/02_Candle_Products/product-1200x1200/roshat-rose-pillar-candle-blush-pink.webp',
    keywords:
      locale === 'hi'
        ? [
            'पेपर कप उत्पाद सूची भोपाल',
            'रोसेट हस्तनिर्मित मोमबत्तियां',
            'जैस्मोनाइट होम डेकोर',
            'रोसेट प्राकृतिक साबुन',
            'मर्ज इको-फ्रेंडली कैटलॉग',
          ]
        : [
            'merge eco friendly product catalog',
            '250 ml disposable paper cups bhopal',
            'rosette soy wax candles collection',
            'rosette jasmonite home decor trays',
            'rosette handmade soaps bhopal',
            'eco friendly wholesale products india',
          ],
  });
}

export default function ProductsPage({
  params,
}: {
  params: { locale: string };
}) {
  const locale = (params.locale === 'hi' ? 'hi' : 'en') as 'en' | 'hi';
  const dict = getDictionary(locale);

  const paperCupProducts = (productsData as unknown as Product[]).filter(
    (p) => p.category === 'paper-cups'
  );
  const catalogProducts = getAllCatalogProducts();
  const candles = catalogProducts.filter((p) => p.category === 'candles');
  const decor = catalogProducts.filter((p) => p.category === 'home-decor');
  const soaps = catalogProducts.filter((p) => p.category === 'soaps');

  const breadcrumbJsonLd = getBreadcrumbJsonLd(
    [
      { name: dict.catalog.breadcrumbs.home, path: '' },
      { name: dict.catalog.breadcrumbs.products, path: '/products' },
    ],
    locale
  );

  const collectionJsonLd = getCollectionPageJsonLd({
    locale,
    path: '/products',
    name: dict.catalog.productsHubTitle,
    description: dict.catalog.productsHubSubtitle,
    items: [
      ...paperCupProducts.map((cup) => ({
        name: cup.name[locale] || cup.name.en,
        path: `/products/${cup.slug}`,
      })),
      ...catalogProducts.map((item) => ({
        name: item.name,
        path: `/products/${item.slug}`,
        image: item.mainImage,
      })),
    ],
  });

  return (
    <div className="py-12 md:py-16 bg-cream">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: dict.catalog.breadcrumbs.home, href: `/${locale}` },
            { label: dict.catalog.breadcrumbs.products },
          ]}
        />

        <SectionHeading
          as="h1"
          badge={dict.catalog.brandSectionBadge}
          title={dict.catalog.productsHubTitle}
          subtitle={dict.catalog.productsHubSubtitle}
        />

        <div className="mb-12">
          <CatalogFilterChips
            locale={locale}
            dict={dict}
            activeParent="all"
            activeChild="all"
          />
        </div>

        <div className="space-y-16">
          {/* 1. Paper Cups Section */}
          <section aria-labelledby="section-paper-cups" className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-forest/15 pb-3">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-earth block mb-1">
                  {dict.catalog.paperCupsBadge}
                </span>
                <h2
                  id="section-paper-cups"
                  className="text-2xl sm:text-3xl font-serif font-bold text-forest-dark"
                >
                  {dict.catalog.paperCupsTitle}
                </h2>
              </div>
              <Link
                href={`/${locale}/products/paper-cups`}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-earth hover:text-earth-dark transition-colors"
              >
                <span>{dict.catalog.browseCupsCta}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {paperCupProducts.map((product) => (
                <ProductCard
                  key={product.slug}
                  product={product}
                  locale={locale}
                  dict={dict}
                />
              ))}
            </div>
          </section>

          {/* 2. Rosette Candles Section */}
          {candles.length > 0 && (
            <section aria-labelledby="section-candles" className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-forest/15 pb-3">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-earth block mb-1">
                    {dict.nav.rosette} &bull; {candles.length} {dict.catalog.productCountPlural}
                  </span>
                  <h2
                    id="section-candles"
                    className="text-2xl sm:text-3xl font-serif font-bold text-forest-dark"
                  >
                    {dict.catalog.candlesTitle}
                  </h2>
                </div>
                <Link
                  href={`/${locale}/products/rosette/candles`}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-earth hover:text-earth-dark transition-colors"
                >
                  <span>{dict.catalog.exploreCandles}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
                {candles.map((product) => (
                  <CatalogProductCard
                    key={product.id}
                    product={product}
                    locale={locale}
                    priceComingSoonLabel={dict.catalog.priceComingSoon}
                    comingSoonLabel={dict.catalog.comingSoon}
                  />
                ))}
              </div>
            </section>
          )}

          {/* 3. Rosette Jasmonite Home Decor Section */}
          {decor.length > 0 && (
            <section aria-labelledby="section-home-decor" className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-forest/15 pb-3">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-earth block mb-1">
                    {dict.nav.rosette} &bull; {decor.length} {dict.catalog.productCountPlural}
                  </span>
                  <h2
                    id="section-home-decor"
                    className="text-2xl sm:text-3xl font-serif font-bold text-forest-dark"
                  >
                    {dict.catalog.decorTitle}
                  </h2>
                </div>
                <Link
                  href={`/${locale}/products/rosette/home-decor`}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-earth hover:text-earth-dark transition-colors"
                >
                  <span>{dict.catalog.exploreDecor}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
                {decor.map((product) => (
                  <CatalogProductCard
                    key={product.id}
                    product={product}
                    locale={locale}
                    priceComingSoonLabel={dict.catalog.priceComingSoon}
                    comingSoonLabel={dict.catalog.comingSoon}
                  />
                ))}
              </div>
            </section>
          )}

          {/* 4. Rosette Soaps Section */}
          <section aria-labelledby="section-soaps" className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-forest/15 pb-3">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-earth block mb-1">
                  {dict.nav.rosette} &bull; {dict.catalog.soapsBadge}
                </span>
                <h2
                  id="section-soaps"
                  className="text-2xl sm:text-3xl font-serif font-bold text-forest-dark"
                >
                  {dict.catalog.soapsTitle}
                </h2>
              </div>
              <Link
                href={`/${locale}/products/rosette/soaps`}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-earth hover:text-earth-dark transition-colors"
              >
                <span>{dict.catalog.exploreSoaps}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {soaps.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
                {soaps.map((product) => (
                  <CatalogProductCard
                    key={product.id}
                    product={product}
                    locale={locale}
                    priceComingSoonLabel={dict.catalog.priceComingSoon}
                    comingSoonLabel={dict.catalog.comingSoon}
                  />
                ))}
              </div>
            ) : (
              <div className="max-w-2xl">
                <ComingSoonBanner
                  title={dict.catalog.soapsEmptyTitle}
                  subtitle={dict.catalog.soapsComingSoonSubtitle}
                  badge={dict.catalog.comingSoonUpper}
                  icon="droplet"
                  ratio="16/10"
                />
              </div>
            )}
          </section>
        </div>
      </div>

      <div className="mt-16">
        <BulkOrderCTA locale={locale} dict={dict} />
      </div>
    </div>
  );
}
