import React from 'react';
import { Metadata } from 'next';
import { getDictionary } from '@/lib/i18n';
import { getCatalogProductsByCategory } from '@/lib/catalog-scanner';
import { SectionHeading } from '@/components/SectionHeading';
import { CatalogProductCard } from '@/components/CatalogProductCard';
import { BulkOrderCTA } from '@/components/BulkOrderCTA';
import { WHATSAPP_NUMBER } from '@/lib/whatsapp';
import { MessageCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Glass Products - Coming Soon | Merge Eco-Friendly',
  description:
    'Handmade glass candle holders and decor are on the way from Merge Eco-Friendly Pvt. Ltd. & Rosette.',
};

export default function GlassProductsPage({ params }: { params: { locale: string } }) {
  const locale = params.locale || 'en';
  const dict = getDictionary(locale);
  const glassProducts = getCatalogProductsByCategory('glass');

  const notifyWhatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Hello Merge Eco-Friendly! Please notify me when your Glass Products collection launches.'
  )}`;

  return (
    <div className="py-12 md:py-20 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge={dict.catalog.glassBadge}
          title={dict.catalog.glassTitle}
          subtitle={dict.catalog.glassBannerSubtitle}
        />

        {/* 1. Full-Width COMING SOON Banner (Medium Purple + White Text + Golden Accent Line) */}
        <div className="mb-12 rounded-3xl bg-forest text-white border-t-4 border-gold-light shadow-2xl p-8 sm:p-12 relative overflow-hidden">
          <div className="max-w-4xl mx-auto text-center space-y-5 relative z-10">
            <span className="inline-block px-4 py-1.5 rounded-full bg-gold-light text-forest-deep text-xs font-extrabold uppercase tracking-widest shadow-sm">
              {dict.catalog.comingSoonUpper}
            </span>
            <div className="h-1 w-24 rounded-full bg-gold-light mx-auto" />
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-white leading-tight">
              {dict.catalog.glassBannerTitle}
            </h2>
            <p className="text-base sm:text-lg text-white/90 max-w-2xl mx-auto leading-relaxed">
              {dict.catalog.glassBannerSubtitle}
            </p>
            <div className="pt-3">
              <a
                href={notifyWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full text-sm sm:text-base font-bold text-cream bg-[#25D366] hover:bg-[#1EBE5D] shadow-lg hover:shadow-xl transition-all"
              >
                <MessageCircle className="w-5 h-5 fill-cream" />
                <span>{dict.catalog.notifyWhatsapp}</span>
              </a>
            </div>
          </div>
        </div>

        {/* 2. Scanned Glass Products Grid with Golden Coming Soon Ribbon (if available) */}
        {glassProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
            {glassProducts.map((product) => (
              <CatalogProductCard
                key={product.id}
                product={product}
                locale={locale}
                priceComingSoonLabel={dict.catalog.priceComingSoon}
                comingSoonLabel={dict.catalog.comingSoon}
                showComingSoonRibbon={product.price === null}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl bg-cream-light border border-forest/15 p-8 sm:p-10 text-center shadow-sm max-w-3xl mx-auto">
            <p className="text-base text-ink leading-relaxed">
              {dict.catalog.glassEmptyDesc}
            </p>
          </div>
        )}
      </div>

      <div className="mt-20">
        <BulkOrderCTA locale={locale} dict={dict} />
      </div>
    </div>
  );
}
