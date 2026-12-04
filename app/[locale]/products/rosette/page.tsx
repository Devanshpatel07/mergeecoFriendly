import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Flame, Home, Droplets } from 'lucide-react';
import { getDictionary } from '@/lib/i18n';
import { SectionHeading } from '@/components/SectionHeading';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CatalogFilterChips } from '@/components/CatalogFilterChips';
import { ComingSoonBanner } from '@/components/ComingSoonBanner';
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
    path: '/products/rosette',
    title:
      locale === 'hi'
        ? 'रोसेट (Rosette) संग्रह — मोमबत्तियां, होम डेकोर एवं प्राकृतिक साबुन'
        : 'Rosette Collection — Handcrafted Candles, Home Decor & Natural Soaps',
    description:
      locale === 'hi'
        ? 'भोपाल में स्थानीय महिला कारीगरों द्वारा निर्मित रोसेट संग्रह: हस्तनिर्मित सोया मोमबत्तियां, जैस्मोनाइट होम डेकोर और आगामी प्राकृतिक साबुन।'
        : 'Explore Rosette by Merge Eco-Friendly — handcrafted soy wax candles, sculpted Jasmonite home decor trays, and upcoming natural bath soaps made in Bhopal.',
    imagePath:
      '/images/website-ready-images/01_Hero_Images/roshat-hero-candles-collection.webp',
    keywords:
      locale === 'hi'
        ? [
            'रोसेट संग्रह भोपाल',
            'रोसेट हस्तनिर्मित मोमबत्तियां',
            'रोसेट जैस्मोनाइट होम डेकोर',
            'रोसेट प्राकृतिक साबुन',
          ]
        : [
            'rosette by merge eco friendly',
            'rosette handcrafted candles bhopal',
            'rosette jasmonite home decor india',
            'rosette natural soaps bhopal',
            'women crafted decor gifts mp',
          ],
  });
}

export default function RosetteLandingPage({
  params,
}: {
  params: { locale: string };
}) {
  const locale = (params.locale === 'hi' ? 'hi' : 'en') as 'en' | 'hi';
  const dict = getDictionary(locale);

  const candles = getCatalogProductsByCategory('candles');
  const decor = getCatalogProductsByCategory('home-decor');
  const soaps = getCatalogProductsByCategory('soaps');

  const breadcrumbJsonLd = getBreadcrumbJsonLd(
    [
      { name: dict.catalog.breadcrumbs.home, path: '' },
      { name: dict.catalog.breadcrumbs.products, path: '/products' },
      { name: dict.catalog.breadcrumbs.rosette, path: '/products/rosette' },
    ],
    locale
  );

  const collectionJsonLd = getCollectionPageJsonLd({
    locale,
    path: '/products/rosette',
    name: dict.catalog.rosetteTitle,
    description: dict.catalog.rosetteSubtitle,
    items: [
      { name: dict.catalog.candlesTitle, path: '/products/rosette/candles', image: candles[0]?.mainImage },
      { name: dict.catalog.decorTitle, path: '/products/rosette/home-decor', image: decor[0]?.mainImage },
      { name: dict.catalog.soapsTitle, path: '/products/rosette/soaps' },
    ],
  });

  const childCollections = [
    {
      id: 'candles',
      title: dict.catalog.candlesTitle,
      desc: dict.catalog.candlesSubtitle,
      cta: dict.catalog.exploreCandles,
      href: `/${locale}/products/rosette/candles`,
      countLabel: `${candles.length} ${dict.catalog.productCountPlural}`,
      coverImage:
        candles[0]?.thumbnail ||
        '/images/website-ready-images/02_Candle_Products/thumbnails-600x600/roshat-rose-pillar-candle-blush-pink-thumb.webp',
      icon: Flame,
    },
    {
      id: 'home-decor',
      title: dict.catalog.decorTitle,
      desc: dict.catalog.decorSubtitle,
      cta: dict.catalog.exploreDecor,
      href: `/${locale}/products/rosette/home-decor`,
      countLabel: `${decor.length} ${dict.catalog.productCountPlural}`,
      coverImage:
        decor[0]?.thumbnail ||
        '/images/website-ready-images/06_Other_Website_Images/Jasmonite_Home_Decor/thumbnails-600x600/roshat-starfish-trinket-tray-thumb.webp',
      icon: Home,
    },
    {
      id: 'soaps',
      title: dict.catalog.soapsTitle,
      desc: dict.catalog.soapsSubtitle,
      cta: dict.catalog.exploreSoaps,
      href: `/${locale}/products/rosette/soaps`,
      countLabel:
        soaps.length > 0
          ? `${soaps.length} ${dict.catalog.productCountPlural}`
          : dict.catalog.comingSoonStatus,
      banner: {
        title: dict.catalog.soapsEmptyTitle,
        subtitle: dict.catalog.soapsComingSoonSubtitle,
      },
      icon: Droplets,
    },
  ];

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
            { label: dict.catalog.breadcrumbs.rosette },
          ]}
        />

        <SectionHeading
          as="h1"
          badge={dict.catalog.rosetteBadge}
          title={dict.catalog.rosetteTitle}
          subtitle={dict.catalog.rosetteSubtitle}
        />

        <div className="mb-12">
          <CatalogFilterChips
            locale={locale}
            dict={dict}
            activeParent="rosette"
            activeChild="all"
          />
        </div>

        {/* 3 Child Category Cards (Candles, Home Decor, Soaps) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {childCollections.map((col) => {
            const Icon = col.icon;
            return (
              <div
                key={col.id}
                className="group rounded-3xl bg-cream-light border-2 border-forest/15 overflow-hidden shadow-kraft hover:shadow-kraft-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {col.banner ? (
                    <ComingSoonBanner
                      title={col.banner.title}
                      subtitle={col.banner.subtitle}
                      badge={col.countLabel}
                      icon="droplet"
                      ratio="4/3"
                      className="rounded-none border-0 shadow-none"
                    />
                  ) : (
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-cream-warm">
                      <Image
                        src={col.coverImage!}
                        alt={col.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 380px"
                        className="object-cover group-hover:scale-105 transition-transform duration-500 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                      />
                      <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold bg-cream/95 text-forest-dark border border-forest/20 shadow-sm">
                        {col.countLabel}
                      </span>
                    </div>
                  )}

                  <div className="p-6 sm:p-7 space-y-3">
                    <div className="flex items-center gap-2 text-earth text-xs font-bold uppercase tracking-wider">
                      <Icon className="w-4 h-4" />
                      <span>{dict.nav.rosette}</span>
                    </div>
                    <h2 className="text-2xl font-serif font-bold text-forest-dark group-hover:text-forest transition-colors">
                      {col.title}
                    </h2>
                    <p className="text-sm text-ink-muted leading-relaxed">
                      {col.desc}
                    </p>
                  </div>
                </div>

                <div className="px-6 sm:px-7 pb-6 sm:pb-7">
                  <Link
                    href={col.href}
                    className="inline-flex items-center gap-2 text-sm font-bold text-earth hover:text-earth-dark group-hover:translate-x-1 transition-all"
                  >
                    <span>{col.cta}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-16">
        <BulkOrderCTA locale={locale} dict={dict} />
      </div>
    </div>
  );
}
