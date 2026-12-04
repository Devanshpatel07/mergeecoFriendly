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
    path: '/products/rosette/home-decor',
    title:
      locale === 'hi'
        ? 'रोसेट जैस्मोनाइट होम डेकोर — ट्रिंकेट ट्रे एवं सजावटी उत्पाद'
        : 'Rosette Jasmonite Home Decor — Trinket Trays & Platters | Bhopal',
    description:
      locale === 'hi'
        ? 'भोपाल में हस्तनिर्मित रोसेट जैस्मोनाइट स्टारफिश ट्रे, राउंड बबल ट्रे, स्टोरेज बॉक्स और त्योहारों के लिए सजावटी उपहार देखें।'
        : 'Explore Rosette handcrafted Jasmonite trinket trays, bubble platters, carved platters, storage jars, and festive decor crafted in Bhopal.',
    imagePath:
      '/images/website-ready-images/06_Other_Website_Images/Jasmonite_Home_Decor/product-1200x1200/roshat-starfish-trinket-tray.webp',
    keywords:
      locale === 'hi'
        ? [
            'रोसेट जैस्मोनाइट होम डेकोर',
            'ट्रिंकेट ट्रे भारत',
            'सजावटी थाली भोपाल',
            'हस्तनिर्मित होम डेकोर उपहार',
          ]
        : [
            'jasmonite home decor india',
            'handcrafted trinket trays bhopal',
            'starfish trinket tray',
            'round bubble decoration tray',
            'lotus jewellery storage box jasmonite',
            'rosette aesthetic home decor gifts',
          ],
  });
}

export default function RosetteHomeDecorPage({
  params,
}: {
  params: { locale: string };
}) {
  const locale = (params.locale === 'hi' ? 'hi' : 'en') as 'en' | 'hi';
  const dict = getDictionary(locale);
  const decor = getCatalogProductsByCategory('home-decor');

  const breadcrumbJsonLd = getBreadcrumbJsonLd(
    [
      { name: dict.catalog.breadcrumbs.home, path: '' },
      { name: dict.catalog.breadcrumbs.products, path: '/products' },
      { name: dict.catalog.breadcrumbs.rosette, path: '/products/rosette' },
      { name: dict.catalog.breadcrumbs.homeDecor, path: '/products/rosette/home-decor' },
    ],
    locale
  );

  const collectionJsonLd = getCollectionPageJsonLd({
    locale,
    path: '/products/rosette/home-decor',
    name: dict.catalog.decorTitle,
    description: dict.catalog.decorSubtitle,
    items: decor.map((d) => ({
      name: d.name,
      path: `/products/${d.slug}`,
      image: d.mainImage,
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
            { label: dict.catalog.breadcrumbs.homeDecor },
          ]}
        />

        <SectionHeading
          as="h1"
          badge={`${decor.length} ${dict.catalog.productCountPlural} • ${dict.catalog.decorBadge}`}
          title={dict.catalog.decorTitle}
          subtitle={dict.catalog.decorSubtitle}
        />

        <div className="mb-12">
          <CatalogFilterChips
            locale={locale}
            dict={dict}
            activeParent="rosette"
            activeChild="home-decor"
          />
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
      </div>

      <div className="mt-16">
        <BulkOrderCTA locale={locale} dict={dict} />
      </div>
    </div>
  );
}
