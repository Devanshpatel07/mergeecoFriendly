import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { MessageCircle } from 'lucide-react';
import { getDictionary } from '@/lib/i18n';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { JsonLd } from '@/components/layout/JsonLd';
import { CatalogFilterChips } from '@/components/catalog/CatalogFilterChips';
import { ComingSoonBanner } from '@/components/catalog/ComingSoonBanner';
import { CatalogProductCard } from '@/components/catalog/CatalogProductCard';
import { AddToCartControls } from '@/components/catalog/AddToCartControls';
import { getAddToCartLabels } from '@/types/cart';
import { getCatalogProductsByCategory } from '@/lib/catalog';
import { buildPageMetadata, getBreadcrumbJsonLd, getCollectionPageJsonLd } from '@/lib/seo';
import { WHATSAPP_NUMBER } from '@/lib/whatsapp';

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const locale = (params.locale === 'hi' ? 'hi' : 'en') as 'en' | 'hi';
  return buildPageMetadata({
    locale,
    path: '/products/rosette/soaps',
    title:
      locale === 'hi'
        ? 'रोसेट प्राकृतिक साबुन — शीघ्र उपलब्ध | भोपाल'
        : 'Rosette Natural Soaps — Coming Soon | Bhopal',
    description:
      locale === 'hi'
        ? 'रोसेट प्राकृतिक हस्तनिर्मित साबुन (नीम, कॉफी और वन शहद) की तस्वीरें और उत्पाद सूची शीघ्र उपलब्ध होगी।'
        : 'Rosette handmade natural bathing bars crafted by artisans in Bhopal. Botanical photos and online catalog arriving soon.',
    keywords:
      locale === 'hi'
        ? ['रोसेट प्राकृतिक साबुन भोपाल', 'हस्तनिर्मित हर्बल साबुन', 'नीम और शहद साबुन भारत']
        : [
            'rosette natural soaps bhopal',
            'handmade cold process soap india',
            'herbal bathing bar bhopal',
            'artisan soaps madhya pradesh',
          ],
  });
}

export default function RosetteSoapsPage({ params }: { params: { locale: string } }) {
  const locale = (params.locale === 'hi' ? 'hi' : 'en') as 'en' | 'hi';
  const dict = getDictionary(locale);
  const soaps = getCatalogProductsByCategory('soaps');

  const soapWhatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Hello Merge Eco-Friendly! Please notify me when Rosette Natural Soaps catalog photos & items go live.'
  )}`;

  const breadcrumbJsonLd = getBreadcrumbJsonLd(
    [
      { name: dict.catalog.breadcrumbs.home, path: '' },
      { name: dict.catalog.breadcrumbs.products, path: '/products' },
      { name: dict.catalog.breadcrumbs.rosette, path: '/products/rosette' },
      { name: dict.catalog.breadcrumbs.soaps, path: '/products/rosette/soaps' },
    ],
    locale
  );

  const collectionJsonLd = getCollectionPageJsonLd({
    locale,
    path: '/products/rosette/soaps',
    name: dict.catalog.soapsTitle,
    description: dict.catalog.soapsSubtitle,
    items: soaps.map((s) => ({
      name: s.name,
      path: `/products/${s.slug}`,
      image: s.mainImage,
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
            { label: dict.catalog.breadcrumbs.soaps },
          ]}
        />

        <SectionHeading
          as="h1"
          badge={dict.catalog.soapsBadge}
          title={dict.catalog.soapsTitle}
          subtitle={dict.catalog.soapsSubtitle}
        />

        <div className="mb-12">
          <CatalogFilterChips locale={locale} dict={dict} activeParent="rosette" activeChild="soaps" />
        </div>

        {soaps.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
            {soaps.map((product) => (
              <CatalogProductCard
                key={product.id}
                product={product}
                locale={locale}
                dict={dict}
                priceComingSoonLabel={dict.catalog.priceComingSoon}
                comingSoonLabel={dict.catalog.comingSoon}
              />
            ))}
          </div>
        ) : (
          <div className="max-w-3xl mx-auto space-y-6 text-center">
            <ComingSoonBanner
              title={dict.catalog.soapsEmptyTitle}
              subtitle={dict.catalog.soapsEmptyDesc}
              badge={dict.catalog.comingSoonUpper}
              icon="droplet"
              ratio="16/10"
              className="border-t-4 border-t-gold-light shadow-2xl"
            />

            <div className="max-w-md mx-auto pt-2">
              <AddToCartControls
                item={{
                  id: 'rosette-soaps-enquiry',
                  slug: 'rosette/soaps',
                  name: dict.categories.soaps.title,
                  image: '/assets/images/categories/rosette-soaps-cover.webp',
                  category: 'soaps',
                  unit: dict.cart.unitPiece,
                  price: null,
                  note: dict.cart.comingSoon,
                }}
                inStock={true}
                labels={getAddToCartLabels(dict)}
                variant="full"
              />
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <a
                href={soapWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm sm:text-base font-bold text-cream bg-[#25D366] hover:bg-[#1EBE5D] shadow-md transition-all"
              >
                <MessageCircle className="w-5 h-5 fill-cream" />
                <span>{dict.catalog.notifyWhatsapp}</span>
              </a>
              <Link
                href={`/${locale}/products/rosette/candles`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-bold text-forest-dark bg-cream-warm hover:bg-forest/10 border border-forest/20 transition-all"
              >
                <span>{dict.catalog.exploreCandles}</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
