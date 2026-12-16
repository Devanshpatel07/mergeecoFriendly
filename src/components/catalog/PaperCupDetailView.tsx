import React from 'react';
import Image from 'next/image';
import type { PaperCupProduct, FAQItem } from '@/data/products';
import type { Dictionary } from '@/lib/i18n';
import { Badge } from '@/components/ui/Badge';
import { SizeGuide } from '@/components/home/SizeGuide';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { ComingSoonBanner } from './ComingSoonBanner';
import { AddToCartControls } from './AddToCartControls';
import { getAddToCartLabels } from '@/types/cart';
import { FAQAccordion } from './FAQAccordion';
import { PaperCupCard } from './PaperCupCard';
import { ProductPolicyNote } from './ProductPolicyNote';
import { buildWhatsAppOrderUrl } from '@/lib/whatsapp';
import { getInstagramProfileUrl } from '@/lib/instagram';
import { MessageCircle, Instagram, ShieldCheck, Truck, RefreshCw } from 'lucide-react';

interface PaperCupDetailViewProps {
  product: PaperCupProduct;
  relatedProducts: PaperCupProduct[];
  relevantFaqs: FAQItem[];
  locale: string;
  dict: Dictionary;
}

export function PaperCupDetailView({
  product,
  relatedProducts,
  relevantFaqs,
  locale,
  dict,
}: PaperCupDetailViewProps) {
  const lang = (locale === 'hi' ? 'hi' : 'en') as 'en' | 'hi';
  const productName = product.name[lang] || product.name.en;
  const showPhotoBanner = product.photoComingSoon || product.images.length === 0;

  const whatsappUrl = buildWhatsAppOrderUrl({
    productName: product.name.en,
    category: product.category,
    size: product.sizes[0],
    quantity: '1',
  });

  const breadcrumbItems = [
    { label: dict.catalog.breadcrumbs.home, href: `/${locale}` },
    { label: dict.catalog.breadcrumbs.products, href: `/${locale}/products` },
    { label: dict.catalog.breadcrumbs.paperCups, href: `/${locale}/products/paper-cups` },
    { label: productName },
  ];

  return (
    <article className="py-12 md:py-16 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={breadcrumbItems} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-6 space-y-6">
            {showPhotoBanner ? (
              <div className="rounded-3xl overflow-hidden border-2 border-forest/20 shadow-kraft-lg bg-cream">
                <ComingSoonBanner
                  title={dict.catalog.photoComingSoon}
                  subtitle={dict.catalog.cupBannerSubtitle}
                  badge={product.inStock ? 'In Stock' : dict.catalog.comingSoon}
                  icon="cup"
                  ratio="4/3"
                  className="rounded-none border-0 shadow-none"
                />
                {product.badges.length > 0 && (
                  <div className="px-5 py-3.5 bg-cream-light border-t border-forest/15 flex flex-wrap gap-2">
                    {product.badges.map((badge) => (
                      <Badge key={badge} label={badge} variant="cream" />
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="relative aspect-[4/3] w-full rounded-3xl overflow-hidden border-2 border-forest/20 shadow-kraft-lg bg-cream-warm">
                <Image
                  src={product.images[0]}
                  alt={product.name.en}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 540px"
                  className="object-cover"
                />
                <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                  {product.badges.map((badge) => (
                    <Badge key={badge} label={badge} variant="cream" />
                  ))}
                </div>
              </div>
            )}

            <SizeGuide cupCapacity="250 ml" />
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-earth mb-2">
                <span>{dict.nav.paperCups}</span>
                <span>•</span>
                <span className="text-leaf-dark">Made in Bhopal</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-forest-dark leading-tight">
                {productName}
              </h1>
              <div className="mt-3 flex items-baseline gap-3">
                {product.inStock ? (
                  <span className="text-xs px-3 py-1 rounded-full bg-forest/10 text-forest-dark font-semibold">
                    In Stock • Ready to Dispatch
                  </span>
                ) : (
                  <span className="text-xs px-3 py-1 rounded-full bg-earth/10 text-earth font-semibold">
                    {product.comingSoon ? 'Coming Soon' : 'Wholesale on Request'}
                  </span>
                )}
              </div>
            </div>

            <p className="text-base text-ink leading-relaxed">
              {product.description[lang] || product.description.en}
            </p>

            <div className="rounded-2xl border border-forest/15 overflow-hidden bg-cream-light shadow-sm">
              <div className="bg-forest px-4 py-2.5 text-cream text-xs font-bold tracking-wider uppercase">
                Technical Specifications
              </div>
              <dl className="divide-y divide-forest/10 text-sm">
                {Object.entries(product.specs).map(([key, val]) => (
                  <div key={key} className="px-4 py-2.5 grid grid-cols-3 gap-2">
                    <dt className="font-semibold text-forest-dark col-span-1">{key}</dt>
                    <dd className="text-ink-muted col-span-2">{val}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {product.packSizes.length > 0 && (
              <div className="p-4 rounded-xl bg-cream-warm border border-forest/15">
                <span className="text-xs font-bold uppercase tracking-wider text-forest block mb-1">
                  Available Pack Options
                </span>
                <p className="text-sm font-medium text-ink">{product.packSizes.join(' • ')}</p>
                <p className="text-xs text-ink-muted mt-1">MOQ: {product.moq}</p>
              </div>
            )}

            <div className="pt-2 space-y-3">
              <AddToCartControls
                item={{
                  id: product.slug,
                  slug: product.slug,
                  name: productName,
                  image: product.images[0] || '/assets/images/categories/paper-cups-cover.webp',
                  category: product.category,
                  unit: dict.cart.unitPiece,
                  price: null,
                }}
                inStock={product.inStock}
                labels={getAddToCartLabels(dict)}
                variant="full"
              />

              <div className="flex flex-col sm:flex-row items-center gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full text-base font-bold text-cream bg-[#25D366] hover:bg-[#1EBE5D] shadow-md hover:shadow-lg transition-all"
                >
                  <MessageCircle className="w-5 h-5 fill-cream" />
                  <span>Order on WhatsApp</span>
                </a>

                <a
                  href={getInstagramProfileUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full text-base font-bold text-forest bg-cream-warm hover:bg-forest/10 border-2 border-forest/20 shadow-sm hover:shadow transition-all"
                >
                  <Instagram className="w-5 h-5 text-earth" />
                  <span>Order on Instagram</span>
                </a>
              </div>
            </div>

            <div className="pt-4 grid grid-cols-3 gap-3 border-t border-forest/10 text-center">
              <div className="flex flex-col items-center p-2 rounded-xl bg-cream/70">
                <ShieldCheck className="w-4 h-4 text-forest mb-1" />
                <span className="text-[10px] font-bold text-forest-dark">Food-Grade / Safe</span>
              </div>
              <div className="flex flex-col items-center p-2 rounded-xl bg-cream/70">
                <Truck className="w-4 h-4 text-earth mb-1" />
                <span className="text-[10px] font-bold text-forest-dark">Pan-India Transit</span>
              </div>
              <div className="flex flex-col items-center p-2 rounded-xl bg-cream/70">
                <RefreshCw className="w-4 h-4 text-earth mb-1" />
                <span className="text-[10px] font-bold text-forest-dark">Eco-Friendly Packing</span>
              </div>
            </div>

            <ProductPolicyNote locale={locale} dict={dict} />
          </div>
        </div>

        {relevantFaqs.length > 0 && (
          <div className="mt-20 pt-12 border-t border-forest/15">
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-forest-dark mb-6 text-center">
              Frequently Asked Questions
            </h2>
            <div className="max-w-3xl mx-auto">
              <FAQAccordion items={relevantFaqs} locale={locale} />
            </div>
          </div>
        )}

        {relatedProducts.length > 0 && (
          <div className="mt-20 pt-12 border-t border-forest/15">
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-forest-dark mb-8 text-center">
              More Eco-Friendly Products
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedProducts.map((p) => (
                <PaperCupCard key={p.slug} product={p} locale={locale} dict={dict} />
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
