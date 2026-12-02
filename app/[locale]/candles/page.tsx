import React from 'react';
import { Metadata } from 'next';
import { getDictionary } from '@/lib/i18n';
import { getCatalogProductsByCategory } from '@/lib/catalog-scanner';
import { SectionHeading } from '@/components/SectionHeading';
import { CatalogProductCard } from '@/components/CatalogProductCard';
import { BulkOrderCTA } from '@/components/BulkOrderCTA';

export const metadata: Metadata = {
  title: 'Rosette Handcrafted Candles — Floral & Decorative Soy Wax Collection',
  description:
    'Explore handcrafted Rosette decorative candles, sculptural peony and rose pillars, festive number sets, and floral trays made in Bhopal.',
};

export default function CandlesPage({ params }: { params: { locale: string } }) {
  const locale = params.locale || 'en';
  const dict = getDictionary(locale);
  const candles = getCatalogProductsByCategory('candle');

  return (
    <div className="py-12 md:py-20 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge={dict.catalog.candlesBadge}
          title={dict.catalog.candlesTitle}
          subtitle={dict.catalog.candlesSubtitle}
        />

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

      <div className="mt-20">
        <BulkOrderCTA locale={locale} dict={dict} />
      </div>
    </div>
  );
}
