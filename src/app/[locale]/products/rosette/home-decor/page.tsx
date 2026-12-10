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
    path: '/products/rosette/home-decor',
    title:
      locale === 'hi'
        ? 'रोसेट जैस्मोनाइट होम डेकोर — ट्रिंकेट ट्रे एवं सजावटी उत्पाद'
        : 'Rosette Jasmonite Home Decor — Trinket Trays & Platters | Bhopal',
    description:
      locale === 'hi'
        ? 'भोपाल में हस्तनिर्मित रोसेट जैस्मोनाइट स्टारफिश ट्रे, राउंड बबल ट्रे, स्टोरेज बॉक्स और त्योहारों के लिए सजावटी उपहार देखें।'
        : 'Explore Rosette handcrafted Jasmonite trinket trays, bubble platters, carved platters, storage jars, and festive decor crafted in Bhopal.',
    imagePath: '/assets/images/home-decor/product/rosette-starfish-trinket-tray.webp',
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

export default function RosetteHomeDecorPage({ params }: { params: { locale: string } }) {
  const locale = (params.locale === 'hi' ? 'hi' : 'en') as 'en' | 'hi';
  const dict = getDictionary(locale);
  const decor = getCatalogProductsByCategory('home-decor');

  return (
    <CategoryCatalogView
      locale={locale}
      dict={dict}
      products={decor}
      activeChild="home-decor"
      routePath="/products/rosette/home-decor"
      breadcrumbLabel={dict.catalog.breadcrumbs.homeDecor}
      badgeText={`${decor.length} ${dict.catalog.productCountPlural} • ${dict.catalog.decorBadge}`}
      title={dict.catalog.decorTitle}
      subtitle={dict.catalog.decorSubtitle}
    />
  );
}
