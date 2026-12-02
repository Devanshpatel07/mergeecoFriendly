'use client';

import React, { useEffect, useState } from 'react';
import { Product } from '@/lib/types';
import { CatalogProduct } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';
import { CatalogProductCard } from '@/components/CatalogProductCard';
import { WHATSAPP_NUMBER } from '@/lib/whatsapp';
import { Coffee, Droplets, Flame, Home, LayoutGrid, MessageCircle } from 'lucide-react';

interface ProductGridProps {
  products: Product[];
  catalogProducts: CatalogProduct[];
  locale: string;
  dict: any;
  initialCategory?: string;
}

export function ProductGrid({
  products,
  catalogProducts,
  locale,
  dict,
  initialCategory = 'all',
}: ProductGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);

  useEffect(() => {
    setSelectedCategory(initialCategory || 'all');
  }, [initialCategory]);

  const categories = [
    { id: 'all', label: dict.catalog?.allProductsTab || 'All Products', icon: LayoutGrid },
    { id: 'cups', label: dict.catalog?.cupsTab || 'Paper Cups', icon: Coffee },
    { id: 'candles', label: dict.catalog?.groupCandles || 'Candles', icon: Flame },
    { id: 'decor', label: dict.catalog?.groupDecor || 'Home Decor', icon: Home },
    { id: 'soaps', label: dict.catalog?.groupSoaps || 'Soaps', icon: Droplets },
    { id: 'glass', label: dict.nav?.glass || 'Glass Products', icon: LayoutGrid },
  ];

  const candles = catalogProducts.filter((p) => p.category === 'candle');
  const decor = catalogProducts.filter((p) => p.category === 'decor');
  const soaps = catalogProducts.filter((p) => p.category === 'soap');
  const glass = catalogProducts.filter((p) => p.category === 'glass');

  const glassWhatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Hello Merge Eco-Friendly! Please notify me when your Glass Products collection launches.'
  )}`;

  const soapWhatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Hello Merge Eco-Friendly! Please notify me when Rosette Natural Soaps launch.'
  )}`;

  return (
    <div className="space-y-10">
      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3" role="tablist">
        {categories.map((cat) => {
          const Icon = cat.icon;
          const active = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(cat.id)}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest ${
                active
                  ? 'bg-forest text-cream shadow-md scale-105'
                  : 'bg-cream text-ink hover:text-forest hover:bg-forest/10 border border-forest/15'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* Paper Cups Section (shown on All or Cups tab) */}
      {(selectedCategory === 'all' || selectedCategory === 'cups') && (
        <div className="space-y-5">
          {selectedCategory === 'all' && (
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-forest-dark border-b border-forest/15 pb-2">
              Disposable Paper Cups
            </h2>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {products.map((product) => (
              <ProductCard key={product.slug} product={product} locale={locale} />
            ))}
          </div>
        </div>
      )}

      {/* Rosette Candles Tab View */}
      {(selectedCategory === 'all' || selectedCategory === 'candles') && candles.length > 0 && (
        <div className="space-y-5">
          {selectedCategory === 'all' && (
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-forest-dark border-b border-forest/15 pb-2">
              {dict.catalog?.candlesTitle || 'Rosette Handcrafted Candles'}
            </h2>
          )}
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
      )}

      {/* Rosette Jasmonite Home Decor View */}
      {(selectedCategory === 'all' || selectedCategory === 'decor') && decor.length > 0 && (
        <div className="space-y-5">
          {selectedCategory === 'all' && (
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-forest-dark border-b border-forest/15 pb-2">
              {dict.categories?.decor?.title || dict.catalog?.groupDecor || 'Rosette Jasmonite Home Decor'}
            </h2>
          )}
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
      )}

      {/* Rosette Soaps Tab View */}
      {selectedCategory === 'soaps' && (
        soaps.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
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
          <div className="max-w-3xl mx-auto rounded-3xl bg-cream-light border-2 border-forest/20 p-10 text-center shadow-kraft space-y-4">
            <span className="inline-block px-3.5 py-1 rounded-full bg-gold-light text-forest-deep text-xs font-extrabold uppercase tracking-wider">
              {dict.catalog.comingSoonUpper}
            </span>
            <h3 className="text-2xl font-serif font-bold text-forest-dark">
              {dict.catalog.soapsEmptyTitle}
            </h3>
            <p className="text-sm sm:text-base text-ink max-w-xl mx-auto leading-relaxed">
              {dict.catalog.soapsEmptyDesc}
            </p>
            <a
              href={soapWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-bold text-cream bg-[#25D366] hover:bg-[#1EBE5D] shadow-md transition-all"
            >
              <MessageCircle className="w-4 h-4 fill-cream" />
              <span>{dict.catalog.notifyWhatsapp}</span>
            </a>
          </div>
        )
      )}

      {/* Glass Products Tab View — Full-Width COMING SOON Banner */}
      {selectedCategory === 'glass' && (
        <div className="space-y-8">
          <div className="rounded-3xl bg-forest text-white border-t-4 border-gold-light shadow-2xl p-8 sm:p-12 text-center space-y-4">
            <span className="inline-block px-4 py-1.5 rounded-full bg-gold-light text-forest-deep text-xs font-extrabold uppercase tracking-widest">
              {dict.catalog.comingSoonUpper}
            </span>
            <div className="h-1 w-20 rounded-full bg-gold-light mx-auto" />
            <h3 className="text-3xl sm:text-4xl font-serif font-black text-white">
              {dict.catalog.glassBannerTitle}
            </h3>
            <p className="text-base sm:text-lg text-white/90 max-w-2xl mx-auto">
              {dict.catalog.glassBannerSubtitle}
            </p>
            <div className="pt-2">
              <a
                href={glassWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm sm:text-base font-bold text-cream bg-[#25D366] hover:bg-[#1EBE5D] shadow-lg transition-all"
              >
                <MessageCircle className="w-5 h-5 fill-cream" />
                <span>{dict.catalog.notifyWhatsapp}</span>
              </a>
            </div>
          </div>

          {glass.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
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
      )}
    </div>
  );
}
