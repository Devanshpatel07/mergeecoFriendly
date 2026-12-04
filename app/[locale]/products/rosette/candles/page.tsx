import React from 'react';
import { Metadata } from 'next';
import { getDictionary } from '@/lib/i18n';
import { SectionHeading } from '@/components/SectionHeading';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CatalogFilterChips } from '@/components/CatalogFilterChips';
import { CatalogProductCard } from '@/components/CatalogProductCard';
import { BulkOrderCTA } from '@/components/BulkOrderCTA';
import { getCatalogProductsByCategory } from '@/lib/catalog-scanner';
import {
  buildPageMetadata,
  getBreadcrumbJsonLd,
  getCollectionPageJsonLd,
} from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const locale = (params.locale === 'hi' ? 'hi' : 'en') as 'en' | 'hi';
  return buildPageMetadata({
    locale,
    path: '/products/rosette/candles',
    title:
      locale === 'hi'
        ? 'रोसेट हस्तनिर्मित सोया मोमबत्तियां — भोपाल संग्रह'
        : 'Rosette Handcrafted Candles — Soy Wax & Floral Gifting | Bhopal',
    description:
      locale === 'hi'
        ? 'भोपाल की महिला कारीगरों द्वारा निर्मित रोसेट हस्तनिर्मित फूलों वाली ट्रे, रोज़ पिलर और सजावटी सोया मोमबत्तियां देखें।'
        : 'Explore Rosette handcrafted rose pillar candles, seashell candles, daisy tins, and floral trays poured by women artisans in Bhopal.',
    imagePath:
      '/images/website-ready-images/02_Candle_Products/product-1200x1200/roshat-rose-pillar-candle-blush-pink.webp',
    keywords:
      locale === 'hi'
        ? [
            'रोसेट हस्तनिर्मित सोया मोमबत्तियां',
            'रोज़ पिलर मोमबत्ती भोपाल',
            'फूलों वाली सजावटी मोमबत्तियां',
            'रिटर्न गिफ्ट कैंडल्स भारत',
          ]
        : [
            'handcrafted soy wax candles bhopal',
            'rosette floral candles india',
            'rose pillar candle gift',
            'seashell floral candles',
            'daisy candles wedding return gift india',
            'sculpted soy candles madhya pradesh',
          ],
  });
}

export default function RosetteCandlesPage({
  params,
}: {
  params: { locale: string };
}) {
  const locale = (params.locale === 'hi' ? 'hi' : 'en') as 'en' | 'hi';
  const dict = getDictionary(locale);
  const candles = getCatalogProductsByCategory('candles');

  const breadcrumbJsonLd = getBreadcrumbJsonLd(
    [
      { name: dict.catalog.breadcrumbs.home, path: '' },
      { name: dict.catalog.breadcrumbs.products, path: '/products' },
      { name: dict.catalog.breadcrumbs.rosette, path: '/products/rosette' },
      { name: dict.catalog.breadcrumbs.candles, path: '/products/rosette/candles' },
    ],
    locale
  );

  const collectionJsonLd = getCollectionPageJsonLd({
    locale,
    path: '/products/rosette/candles',
    name: dict.catalog.candlesTitle,
    description: dict.catalog.candlesSubtitle,
    items: candles.map((c) => ({
      name: c.name,
      path: `/products/${c.slug}`,
      image: c.mainImage,
    })),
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
            { label: dict.catalog.breadcrumbs.products, href: `/${locale}/products` },
            { label: dict.catalog.breadcrumbs.rosette, href: `/${locale}/products/rosette` },
            { label: dict.catalog.breadcrumbs.candles },
          ]}
        />

        <SectionHeading
          as="h1"
          badge={`${candles.length} ${dict.catalog.productCountPlural} • ${dict.catalog.candlesBadge}`}
          title={dict.catalog.candlesTitle}
          subtitle={dict.catalog.candlesSubtitle}
        />

        <div className="mb-12">
          <CatalogFilterChips
            locale={locale}
            dict={dict}
            activeParent="rosette"
            activeChild="candles"
          />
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
      </div>

      <div className="mt-16">
        <BulkOrderCTA locale={locale} dict={dict} />
      </div>
    </div>
  );
}
