import React from 'react';
import Image from 'next/image';
import { SizeGuide } from './SizeGuide';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Badge } from '@/components/ui/Badge';
import { AddToCartControls } from '@/components/catalog/AddToCartControls';
import { getAddToCartLabels } from '@/types/cart';
import { buildWhatsAppOrderUrl } from '@/lib/whatsapp';
import { getInstagramProfileUrl } from '@/lib/instagram';
import { MessageCircle, Instagram, CheckCircle2 } from 'lucide-react';
import { PAPER_CUP_PRODUCTS } from '@/data/products';
import type { Dictionary } from '@/lib/i18n';

interface FeaturedProductProps {
  locale: string;
  dict: Dictionary;
}

export function FeaturedProduct({ locale, dict }: FeaturedProductProps) {
  const product = PAPER_CUP_PRODUCTS.find((p) => p.slug === '250ml-paper-cup') || PAPER_CUP_PRODUCTS[0];
  const lang = (locale === 'hi' ? 'hi' : 'en') as 'en' | 'hi';

  const whatsappUrl = buildWhatsAppOrderUrl({
    productName: product.name.en,
    category: 'Paper Cups',
    size: '250 ml',
    quantity: '1 Carton (1,000 cups)',
  });

  return (
    <section className="py-16 md:py-24 bg-cream-warm/60 border-y border-forest/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge={dict.featured.badge}
          title={dict.featured.title}
          subtitle={dict.featured.subtitle}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-6">
            <div className="relative rounded-3xl overflow-hidden border-2 border-forest/20 shadow-kraft-lg bg-cream">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-cream-warm">
                <Image
                  src="/assets/images/paper-cups/paper-cup-manufacturing.webp"
                  alt={product.name[lang] || product.name.en}
                  fill
                  sizes="(max-width: 1024px) 100vw, 520px"
                  className="object-cover"
                />
                <div className="absolute top-3 left-3">
                  <span className="px-3 py-1 rounded-full text-xs font-bold tracking-wide uppercase bg-cream/95 text-forest-dark border border-forest/20 shadow-sm">
                    In Stock • Primary Product
                  </span>
                </div>
              </div>
              <div className="px-5 py-3 bg-cream-light border-t border-forest/15 flex flex-wrap items-center gap-2">
                <Badge label="In Stock" variant="forest" icon="leaf" />
                <Badge label="100% Recyclable" variant="leaf" icon="recycle" />
              </div>
            </div>

            <SizeGuide cupCapacity="250 ml" />
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-bold text-earth uppercase tracking-widest">
                  Food-Grade Certified Paper
                </span>
                <span>•</span>
                <span className="text-xs font-semibold text-leaf-dark">Bhopal Plant Output</span>
              </div>
              <h3 className="text-3xl sm:text-4xl font-serif font-black text-forest-dark">
                {product.name[lang] || product.name.en}
              </h3>
              <p className="mt-3 text-base text-ink leading-relaxed">
                {product.description[lang] || product.description.en}
              </p>
            </div>

            <div className="rounded-2xl border border-forest/15 overflow-hidden bg-cream-light shadow-sm">
              <div className="bg-forest px-4 py-2.5 text-cream text-xs font-bold tracking-wider uppercase">
                {dict.featured.specTitle}
              </div>
              <dl className="divide-y divide-forest/10 text-sm">
                {Object.entries(product.specs).map(([key, value]) => (
                  <div key={key} className="px-4 py-2.5 sm:grid sm:grid-cols-3 sm:gap-4 hover:bg-forest/5">
                    <dt className="font-semibold text-forest-dark">{key}</dt>
                    <dd className="text-ink-muted sm:col-span-2">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-cream border border-forest/15">
                <span className="text-xs font-bold text-forest uppercase tracking-wider block mb-1.5">
                  {dict.featured.packSizesTitle}
                </span>
                <ul className="space-y-1 text-sm text-ink font-medium">
                  {product.packSizes.map((pack) => (
                    <li key={pack} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-leaf shrink-0" />
                      <span>{pack}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-xl bg-cream border border-forest/15">
                <span className="text-xs font-bold text-earth uppercase tracking-wider block mb-1.5">
                  {dict.featured.moqLabel}
                </span>
                <p className="text-sm text-ink-muted leading-snug">{product.moq}</p>
              </div>
            </div>

            <div className="pt-2 space-y-3">
              <AddToCartControls
                item={{
                  id: product.slug,
                  slug: product.slug,
                  name: product.name[lang] || product.name.en,
                  image: product.images[0] || '/assets/images/paper-cups/paper-cup-manufacturing.webp',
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
                  className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-bold text-cream bg-[#25D366] hover:bg-[#1EBE5D] shadow-md hover:shadow-lg transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]"
                >
                  <MessageCircle className="w-5 h-5 fill-cream" />
                  <span>{dict.featured.orderWhatsapp}</span>
                </a>
                <a
                  href={getInstagramProfileUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-bold text-forest bg-cream hover:bg-forest/10 border-2 border-forest/20 shadow-sm hover:shadow transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
                >
                  <Instagram className="w-5 h-5 text-earth" />
                  <span>{dict.featured.orderInstagram}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
