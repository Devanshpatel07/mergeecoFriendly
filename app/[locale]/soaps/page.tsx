import React from 'react';
import { Metadata } from 'next';
import { getDictionary } from '@/lib/i18n';
import { getCatalogProductsByCategory, getAllCatalogProducts } from '@/lib/catalog-scanner';
import { SectionHeading } from '@/components/SectionHeading';
import { CatalogProductCard } from '@/components/CatalogProductCard';
import { BrandShowcase } from '@/components/BrandShowcase';
import { BulkOrderCTA } from '@/components/BulkOrderCTA';
import { WHATSAPP_NUMBER } from '@/lib/whatsapp';
import { Droplets, MessageCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Rosette Natural Soaps — Coming Soon | Bhopal',
  description:
    'Handcrafted Rosette natural cold-process soaps crafted in Bhopal. Upcoming catalog and wholesale supply.',
};

export default function SoapsPage({ params }: { params: { locale: string } }) {
  const locale = params.locale || 'en';
  const dict = getDictionary(locale);
  const allCatalogProducts = getAllCatalogProducts();
  const soaps = getCatalogProductsByCategory('soap');

  const notifyWhatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Hello Merge Eco-Friendly! Please notify me when Rosette Natural Soaps launch or share wholesale soap details.'
  )}`;

  return (
    <div className="py-12 md:py-20 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge={dict.catalog.soapsBadge}
          title={dict.catalog.soapsTitle}
          subtitle={dict.catalog.soapsSubtitle}
        />

        {soaps.length > 0 ? (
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
          <div className="max-w-3xl mx-auto rounded-3xl bg-cream-light border-2 border-forest/20 p-10 sm:p-14 text-center shadow-kraft-lg space-y-6">
            <div className="w-16 h-16 rounded-2xl bg-forest/10 text-forest flex items-center justify-center mx-auto">
              <Droplets className="w-8 h-8 text-earth" />
            </div>
            <span className="inline-block px-3.5 py-1 rounded-full bg-gold-light text-forest-deep text-xs font-extrabold uppercase tracking-wider">
              {dict.catalog.comingSoonUpper}
            </span>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-forest-dark">
              {dict.catalog.soapsEmptyTitle}
            </h3>
            <p className="text-base text-ink leading-relaxed max-w-xl mx-auto">
              {dict.catalog.soapsEmptyDesc}
            </p>
            <div className="pt-2">
              <a
                href={notifyWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full text-sm sm:text-base font-bold text-cream bg-[#25D366] hover:bg-[#1EBE5D] shadow-md hover:shadow-lg transition-all"
              >
                <MessageCircle className="w-5 h-5 fill-cream" />
                <span>{dict.catalog.notifyWhatsapp}</span>
              </a>
            </div>
          </div>
        )}
      </div>

      <div className="mt-20">
        <BrandShowcase products={allCatalogProducts} locale={locale} dict={dict} />
      </div>

      <div className="mt-16">
        <BulkOrderCTA locale={locale} dict={dict} />
      </div>
    </div>
  );
}
