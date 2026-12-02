import React from 'react';
import Link from 'next/link';
import { CatalogProduct } from '@/data/products';
import { CatalogProductCard } from '@/components/CatalogProductCard';
import { SectionHeading } from '@/components/SectionHeading';
import { WHATSAPP_NUMBER } from '@/lib/whatsapp';
import { ArrowRight, Flame, Droplets, Home, MessageCircle } from 'lucide-react';

interface BrandShowcaseProps {
  products: CatalogProduct[];
  locale: string;
  dict: any;
}

export function BrandShowcase({ products, locale, dict }: BrandShowcaseProps) {
  const candles = products.filter((p) => p.category === 'candle');
  const soaps = products.filter((p) => p.category === 'soap');
  const glass = products.filter((p) => p.category === 'glass');
  const decor = products.filter((p) => p.category === 'decor');

  const glassWhatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Hello Merge Eco-Friendly! Please notify me when your Glass Products collection launches.'
  )}`;

  return (
    <section id="brand-collections" className="py-16 md:py-24 bg-cream-warm/40 border-y border-forest/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <SectionHeading
          badge={dict.catalog.brandSectionBadge}
          title={dict.catalog.brandSectionTitle}
          subtitle={dict.catalog.brandSectionSubtitle}
        />

        {/* 1. Candles Group */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-forest/15 pb-3">
            <div className="flex items-center gap-2.5">
              <Flame className="w-6 h-6 text-earth" />
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-forest-dark">
                {dict.catalog.groupCandles} ({candles.length})
              </h3>
            </div>
            <Link
              href={`/${locale}/candles`}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-forest hover:text-forest-dark"
            >
              <span>{dict.catalog.exploreCandles}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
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

        {/* 2. Soaps Group */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-forest/15 pb-3">
            <div className="flex items-center gap-2.5">
              <Droplets className="w-6 h-6 text-earth" />
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-forest-dark">
                {dict.catalog.groupSoaps}
              </h3>
            </div>
            <Link
              href={`/${locale}/soaps`}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-forest hover:text-forest-dark"
            >
              <span>{dict.nav.soaps}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {soaps.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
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
            <div className="rounded-3xl bg-cream border border-forest/15 p-8 text-center shadow-sm">
              <h4 className="font-serif font-bold text-xl text-forest-dark mb-2">
                {dict.catalog.soapsEmptyTitle}
              </h4>
              <p className="text-sm text-ink max-w-xl mx-auto">
                {dict.catalog.soapsEmptyDesc}
              </p>
            </div>
          )}
        </div>

        {/* 3. Glass Group — Full-Width Coming Soon Banner */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-forest/15 pb-3">
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-forest-dark">
              {dict.catalog.groupGlass}
            </h3>
            <Link
              href={`/${locale}/glass`}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-forest hover:text-forest-dark"
            >
              <span>{dict.nav.glass}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="rounded-3xl bg-forest text-white border-t-4 border-gold-light shadow-2xl p-8 sm:p-12 text-center space-y-4">
            <span className="inline-block px-4 py-1.5 rounded-full bg-gold-light text-forest-deep text-xs font-extrabold uppercase tracking-widest shadow-sm">
              {dict.catalog.comingSoonUpper}
            </span>
            <div className="h-1 w-24 rounded-full bg-gold-light mx-auto" />
            <h4 className="text-2xl sm:text-4xl font-serif font-black text-white">
              {dict.catalog.glassBannerTitle}
            </h4>
            <p className="text-base sm:text-lg text-white/90 max-w-2xl mx-auto leading-relaxed">
              {dict.catalog.glassBannerSubtitle}
            </p>
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={glassWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm sm:text-base font-bold text-cream bg-[#25D366] hover:bg-[#1EBE5D] shadow-lg transition-all"
              >
                <MessageCircle className="w-5 h-5 fill-cream" />
                <span>{dict.catalog.notifyWhatsapp}</span>
              </a>
              <Link
                href={`/${locale}/glass`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm sm:text-base font-bold bg-white text-forest-dark hover:bg-gold-light hover:text-forest-deep transition-colors shadow-md"
              >
                <span>{dict.nav.glass}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {glass.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pt-2">
              {glass.map((product) => (
                <CatalogProductCard
                  key={product.id}
                  product={product}
                  locale={locale}
                  priceComingSoonLabel={dict.catalog.priceComingSoon}
                  comingSoonLabel={dict.catalog.comingSoon}
                  showComingSoonRibbon
                />
              ))}
            </div>
          )}
        </div>

        {/* 4. Home Decor (Jasmonite) Group */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-forest/15 pb-3">
            <div className="flex items-center gap-2.5">
              <Home className="w-6 h-6 text-earth" />
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-forest-dark">
                {dict.catalog.groupDecor} ({decor.length})
              </h3>
            </div>
            <Link
              href={`/${locale}/products?category=decor`}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-forest hover:text-forest-dark"
            >
              <span>{dict.catalog.exploreDecor || dict.catalog.groupDecor}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {decor.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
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
          ) : (
            <div className="rounded-3xl bg-cream border border-forest/15 p-8 text-center shadow-sm">
              <h4 className="font-serif font-bold text-xl text-forest-dark mb-2">
                {dict.catalog.groupDecor} &mdash; {dict.catalog.comingSoon}
              </h4>
              <p className="text-sm text-ink max-w-xl mx-auto">
                {dict.catalog.decorEmptyDesc}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
