import React from 'react';
import { Metadata } from 'next';
import { getDictionary } from '@/lib/i18n';
import { SectionHeading } from '@/components/SectionHeading';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CatalogFilterChips } from '@/components/CatalogFilterChips';
import { ProductCard } from '@/components/ProductCard';
import { BulkOrderCTA } from '@/components/BulkOrderCTA';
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
    path: '/products/paper-cups',
    title:
      locale === 'hi'
        ? 'डिस्पोजेबल पेपर कप (250 मिली) — मर्ज इको-फ्रेंडली भोपाल'
        : 'Disposable Paper Cups (250 ml & Bulk Sizes) — Merge Eco-Friendly',
    description:
      locale === 'hi'
        ? 'भोपाल की महिलाओं द्वारा संचालित इकाई में निर्मित पर्यावरण-अनुकूल फूड-ग्रेड 250 मिली पेपर कप।'
        : 'Eco-friendly food-grade 250 ml paper cups engineered in Bhopal for chai stalls, cafés, events, and wholesale buyers.',
    keywords:
      locale === 'hi'
        ? [
            '250 मिली पेपर कप भोपाल',
            'डिस्पोजेबल चाय कॉफी कप थोक',
            'पेपर कप निर्माता मध्य प्रदेश',
            'फूड ग्रेड पेपर कप भारत',
          ]
        : [
            '250 ml paper cup manufacturer bhopal',
            'disposable tea coffee paper cups wholesale',
            'food grade paper cups madhya pradesh',
            'custom printed paper cups india',
            'catering disposable cups bhopal',
          ],
  });
}

export default function PaperCupsPage({
  params,
}: {
  params: { locale: string };
}) {
  const locale = (params.locale === 'hi' ? 'hi' : 'en') as 'en' | 'hi';
  const dict = getDictionary(locale);
  const paperCups = (productsData as unknown as Product[]).filter(
    (p) => p.category === 'paper-cups'
  );

  const breadcrumbJsonLd = getBreadcrumbJsonLd(
    [
      { name: dict.catalog.breadcrumbs.home, path: '' },
      { name: dict.catalog.breadcrumbs.products, path: '/products' },
      { name: dict.catalog.breadcrumbs.paperCups, path: '/products/paper-cups' },
    ],
    locale
  );

  const collectionJsonLd = getCollectionPageJsonLd({
    locale,
    path: '/products/paper-cups',
    name: dict.catalog.paperCupsTitle,
    description: dict.catalog.paperCupsSubtitle,
    items: paperCups.map((p) => ({
      name: p.name[locale] || p.name.en,
      path: `/products/${p.slug}`,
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
            { label: dict.catalog.breadcrumbs.paperCups },
          ]}
        />

        <SectionHeading
          as="h1"
          badge={`${paperCups.length} ${
            paperCups.length === 1 ? dict.catalog.productCountSingular : dict.catalog.productCountPlural
          } • ${dict.catalog.paperCupsBadge}`}
          title={dict.catalog.paperCupsTitle}
          subtitle={dict.catalog.paperCupsSubtitle}
        />

        <div className="mb-12">
          <CatalogFilterChips locale={locale} dict={dict} activeParent="paper-cups" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {paperCups.map((product) => (
            <ProductCard
              key={product.slug}
              product={product}
              locale={locale}
              dict={dict}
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
