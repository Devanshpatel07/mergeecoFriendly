import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Coffee, Droplets, Flame, Home } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { ComingSoonBanner } from '@/components/ComingSoonBanner';

interface CategoryCardsProps {
  locale: string;
  dict: any;
}

export function CategoryCards({ locale, dict }: CategoryCardsProps) {
  const categories: {
    id: string;
    parentLabel: string;
    title: string;
    desc: string;
    cta: string;
    href: string;
    icon: React.ElementType;
    badge: string;
    image?: string;
    isCutout?: boolean;
    banner?: {
      title: string;
      subtitle: string;
      icon: 'cup' | 'droplet';
    };
  }[] = [
    {
      id: 'paper-cups',
      parentLabel: 'Merge Eco-Friendly',
      title: dict.categories.cups.title,
      desc: dict.categories.cups.desc,
      cta: dict.categories.cups.cta,
      href: `/${locale}/products/paper-cups`,
      icon: Coffee,
      badge: dict.nav.paperCups,
      banner: {
        title: dict.catalog.photoComingSoon,
        subtitle: dict.catalog.cupBannerSubtitle,
        icon: 'cup' as const,
      },
    },
    {
      id: 'candles',
      parentLabel: dict.nav.rosette,
      title: dict.categories.candles.title,
      desc: dict.categories.candles.desc,
      cta: dict.categories.candles.cta,
      href: `/${locale}/products/rosette/candles`,
      image: '/images/categories/rosette-candles-cover.webp',
      isCutout: true,
      icon: Flame,
      badge: `${dict.nav.rosette} • ${dict.nav.candles}`,
    },
    {
      id: 'home-decor',
      parentLabel: dict.nav.rosette,
      title: dict.categories.decor?.title || 'Rosette Jasmonite Home Decor',
      desc:
        dict.categories.decor?.desc ||
        'Handcrafted Jasmonite trinket trays, carved platters, and seasonal pieces.',
      cta: dict.categories.decor?.cta || 'View Home Decor',
      href: `/${locale}/products/rosette/home-decor`,
      image: '/images/categories/rosette-home-decor-cover.webp',
      isCutout: true,
      icon: Home,
      badge: `${dict.nav.rosette} • ${dict.nav.homeDecor}`,
    },
    {
      id: 'soaps',
      parentLabel: dict.nav.rosette,
      title: dict.categories.soaps.title,
      desc: dict.categories.soaps.desc,
      cta: dict.categories.soaps.cta,
      href: `/${locale}/products/rosette/soaps`,
      icon: Droplets,
      badge: dict.catalog.comingSoonStatus,
      banner: {
        title: dict.catalog.soapsEmptyTitle,
        subtitle: dict.catalog.soapsComingSoonSubtitle,
        icon: 'droplet' as const,
      },
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-cream border-b border-forest/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge={dict.catalog.brandSectionBadge}
          title={dict.catalog.brandSectionTitle}
          subtitle={dict.catalog.brandSectionSubtitle}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 xl:gap-8">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <div
                key={cat.id}
                className="group relative rounded-3xl bg-cream-light border border-forest/15 overflow-hidden shadow-kraft hover:shadow-kraft-lg hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                {/* 4:3 Image or ComingSoonBanner Slot */}
                {cat.banner ? (
                  <ComingSoonBanner
                    title={cat.banner.title}
                    subtitle={cat.banner.subtitle}
                    icon={cat.banner.icon}
                    badge={cat.badge}
                    ratio="4/3"
                    className="rounded-none border-0 shadow-none"
                  />
                ) : (
                  <div
                    className={`relative aspect-[4/3] w-full overflow-hidden ${
                      cat.isCutout
                        ? 'bg-[radial-gradient(circle_at_center,_#FAF6EE_35%,_#EAE2D3_100%)]'
                        : 'bg-cream-warm'
                    }`}
                  >
                    <Image
                      src={cat.image!}
                      alt={cat.title}
                      fill
                      loading="lazy"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px"
                      className={`${
                        cat.isCutout ? 'object-contain p-3' : 'object-cover'
                      } group-hover:scale-105 transition-transform duration-500 motion-reduce:transition-none motion-reduce:group-hover:scale-100`}
                    />
                    <div className="absolute top-3 left-3">
                      <span className="px-3 py-1 rounded-full text-xs font-bold tracking-wide uppercase bg-cream/95 text-forest-dark border border-forest/20 shadow-sm">
                        {cat.badge}
                      </span>
                    </div>
                  </div>
                )}

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-9 h-9 rounded-xl bg-forest/10 text-forest flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-earth">
                        {cat.parentLabel}
                      </span>
                    </div>
                    <h3 className="text-xl font-serif font-bold text-forest-dark tracking-tight mb-2 group-hover:text-forest transition-colors">
                      {cat.title}
                    </h3>
                    <p className="text-sm text-ink-muted leading-relaxed mb-5">
                      {cat.desc}
                    </p>
                  </div>

                  <Link
                    href={cat.href}
                    className="inline-flex items-center gap-2 text-sm font-bold text-earth hover:text-earth-dark group-hover:translate-x-1 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest rounded-lg"
                  >
                    <span>{cat.cta}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Parent Hub Quick Links */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href={`/${locale}/products/rosette`}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold text-forest-dark bg-cream-warm hover:bg-forest/10 border border-forest/20 transition-all"
          >
            <span>{dict.catalog.browseRosetteCta}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href={`/${locale}/products`}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold text-cream bg-forest hover:bg-forest-dark shadow-sm transition-all"
          >
            <span>{dict.catalog.allProductsTab}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
