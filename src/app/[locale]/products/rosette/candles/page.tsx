import React from 'react';
import { Metadata } from 'next';
import { getDictionary } from '@/lib/i18n';
import { getCatalogProductsByCategory } from '@/lib/catalog';
import { buildPageMetadata } from '@/lib/seo';
import { CategoryCatalogView } from '@/components/catalog/CategoryCatalogView';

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
    imagePath: '/assets/images/candles/product/rosette-rose-pillar-candle-blush-pink.webp',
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

export default function RosetteCandlesPage({ params }: { params: { locale: string } }) {
  const locale = (params.locale === 'hi' ? 'hi' : 'en') as 'en' | 'hi';
  const dict = getDictionary(locale);
  const candles = getCatalogProductsByCategory('candles');

  return (
    <CategoryCatalogView
      locale={locale}
      dict={dict}
      products={candles}
      activeChild="candles"
      routePath="/products/rosette/candles"
      breadcrumbLabel={dict.catalog.breadcrumbs.candles}
      badgeText={`${candles.length} ${dict.catalog.productCountPlural} • ${dict.catalog.candlesBadge}`}
      title={dict.catalog.candlesTitle}
      subtitle={dict.catalog.candlesSubtitle}
    />
  );
}
