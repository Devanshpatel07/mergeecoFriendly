import React from 'react';
import type { CatalogProduct } from '@/data/products';
import type { Dictionary } from '@/lib/i18n';
import { getBreadcrumbJsonLd, getCollectionPageJsonLd } from '@/lib/seo';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { JsonLd } from '@/components/layout/JsonLd';
import { BulkOrderCTA } from '@/components/home/BulkOrderCTA';
import { CatalogFilterChips, FilterRosetteChild } from './CatalogFilterChips';
import { CatalogProductCard } from './CatalogProductCard';

interface CategoryCatalogViewProps {
  locale: string;
  dict: Dictionary;
  products: CatalogProduct[];
  activeChild: Exclude<FilterRosetteChild, 'all'>;
  routePath: string;
  breadcrumbLabel: string;
  badgeText: string;
  title: string;
  subtitle: string;
}

/** Shared view for Rosette category listing routes (`/candles`, `/home-decor`). */
export function CategoryCatalogView({
  locale,
  dict,
  products,
  activeChild,
  routePath,
  breadcrumbLabel,
  badgeText,
  title,
  subtitle,
}: CategoryCatalogViewProps) {
  const breadcrumbJsonLd = getBreadcrumbJsonLd(
    [
      { name: dict.catalog.breadcrumbs.home, path: '' },
      { name: dict.catalog.breadcrumbs.products, path: '/products' },
      { name: dict.catalog.breadcrumbs.rosette, path: '/products/rosette' },
      { name: breadcrumbLabel, path: routePath },
    ],
    locale
  );

  const collectionJsonLd = getCollectionPageJsonLd({
    locale,
    path: routePath,
    name: title,
    description: subtitle,
    items: products.map((p) => ({
      name: p.name,
      path: `/products/${p.slug}`,
      image: p.mainImage,
    })),
  });

  return (
    <div className="py-12 md:py-16 bg-cream">
      <JsonLd data={breadcrumbJsonLd} />
      <JsonLd data={collectionJsonLd} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: dict.catalog.breadcrumbs.home, href: `/${locale}` },
            { label: dict.catalog.breadcrumbs.products, href: `/${locale}/products` },
            { label: dict.catalog.breadcrumbs.rosette, href: `/${locale}/products/rosette` },
            { label: breadcrumbLabel },
          ]}
        />

        <SectionHeading as="h1" badge={badgeText} title={title} subtitle={subtitle} />

        <div className="mb-12">
          <CatalogFilterChips
            locale={locale}
            dict={dict}
            activeParent="rosette"
            activeChild={activeChild}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
          {products.map((product) => (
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
        <BulkOrderCTA dict={dict} />
      </div>
    </div>
  );
}
