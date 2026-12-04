'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { CatalogProduct } from '@/data/products';
import { CatalogProductCard } from '@/components/CatalogProductCard';
import { Breadcrumbs, BreadcrumbItem } from '@/components/Breadcrumbs';
import { buildWhatsAppOrderUrl } from '@/lib/whatsapp';
import { getInstagramProfileUrl } from '@/lib/instagram';
import { ArrowLeft, MessageCircle, Instagram, ShieldCheck } from 'lucide-react';

interface CatalogProductDetailViewProps {
  product: CatalogProduct;
  relatedProducts: CatalogProduct[];
  locale: string;
  dict: any;
}

export function CatalogProductDetailView({
  product,
  relatedProducts,
  locale,
  dict,
}: CatalogProductDetailViewProps) {
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [selectedGalleryImg, setSelectedGalleryImg] = useState<string | null>(null);
  const [showCutout, setShowCutout] = useState(false);

  const activeVariant =
    product.variants && product.variants.length > 0
      ? product.variants[selectedVariantIdx] || product.variants[0]
      : null;

  const activeMainImg = selectedGalleryImg || (activeVariant ? activeVariant.mainImage : product.mainImage);
  const activeCutoutImg = activeVariant ? activeVariant.transparentPng : product.transparentPng;
  const displayedImg = showCutout && activeCutoutImg ? activeCutoutImg : activeMainImg;

  const formattedPrice =
    product.price !== null
      ? `₹${product.price.toLocaleString('en-IN')}`
      : dict.catalog.priceComingSoon || product.priceLabel;

  const categoryBackHref =
    product.category === 'candles'
      ? `/${locale}/products/rosette/candles`
      : product.category === 'soaps'
        ? `/${locale}/products/rosette/soaps`
        : product.category === 'paper-cups'
          ? `/${locale}/products/paper-cups`
          : `/${locale}/products/rosette/home-decor`;

  const categoryLabel =
    product.category === 'candles'
      ? dict.nav.candles
      : product.category === 'soaps'
        ? dict.nav.soaps
        : product.category === 'paper-cups'
          ? dict.nav.paperCups
          : dict.nav.homeDecor;

  const breadcrumbItems: BreadcrumbItem[] =
    product.parentCategory === 'rosette'
      ? [
          { label: dict.catalog.breadcrumbs.home, href: `/${locale}` },
          { label: dict.catalog.breadcrumbs.products, href: `/${locale}/products` },
          { label: dict.catalog.breadcrumbs.rosette, href: `/${locale}/products/rosette` },
          { label: categoryLabel, href: categoryBackHref },
          { label: product.name },
        ]
      : [
          { label: dict.catalog.breadcrumbs.home, href: `/${locale}` },
          { label: dict.catalog.breadcrumbs.products, href: `/${locale}/products` },
          { label: categoryLabel, href: categoryBackHref },
          { label: product.name },
        ];

  const whatsappUrl = buildWhatsAppOrderUrl({
    productName: `${product.brandLabel} ${product.name}${activeVariant ? ` (${activeVariant.label})` : ''}`,
    category: product.category,
    quantity: '1',
  });

  return (
    <article className="py-12 md:py-16 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={breadcrumbItems} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Main 1200x1200 Image + Gallery Strip */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative aspect-square w-full rounded-3xl overflow-hidden border-2 border-forest/20 shadow-kraft-lg bg-cream-warm">
              <Image
                src={displayedImg}
                alt={`${product.name} handmade by ${product.brandLabel}`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 560px"
                className={showCutout ? 'object-contain p-8' : 'object-cover'}
              />
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold bg-cream/95 text-forest-dark border border-forest/20 shadow-sm">
                {product.brandLabel}
              </span>
            </div>

            {/* Studio vs Cutout Switcher & Gallery Previews */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setShowCutout(false);
                  setSelectedGalleryImg(null);
                }}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-colors border ${
                  !showCutout
                    ? 'bg-forest text-cream border-forest'
                    : 'bg-cream text-forest-dark border-forest/20 hover:bg-forest/10'
                }`}
              >
                {dict.catalog.galleryView}
              </button>
              {activeCutoutImg && (
                <button
                  type="button"
                  onClick={() => setShowCutout(true)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-colors border ${
                    showCutout
                      ? 'bg-forest text-cream border-forest'
                      : 'bg-cream text-forest-dark border-forest/20 hover:bg-forest/10'
                  }`}
                >
                  {dict.catalog.cutoutView}
                </button>
              )}
            </div>

            {product.galleryImages.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                {product.galleryImages.map((galImg, idx) => (
                  <button
                    key={galImg}
                    type="button"
                    onClick={() => {
                      setSelectedGalleryImg(galImg);
                      setShowCutout(false);
                    }}
                    className={`relative aspect-[4/3] rounded-2xl overflow-hidden border-2 bg-cream-warm shadow-sm transition-all ${
                      selectedGalleryImg === galImg
                        ? 'border-forest ring-2 ring-forest/30'
                        : 'border-forest/15 hover:border-forest/40'
                    }`}
                  >
                    <Image
                      src={galImg}
                      alt={`${product.name} handmade by ${product.brandLabel} view ${idx + 1}`}
                      fill
                      loading="lazy"
                      sizes="(max-width: 640px) 45vw, 200px"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Title, Brand, Description, Price & CTAs */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-earth mb-2">
                <span>{product.brandLabel}</span>
                <span>&bull;</span>
                <span className="text-forest-dark">Handmade in Bhopal</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-forest-dark leading-tight">
                {product.name}
              </h1>
              <div className="mt-4 inline-flex items-center gap-3 px-4 py-2 rounded-2xl bg-cream-warm border border-forest/15">
                <span className="text-xl sm:text-2xl font-bold text-forest-dark">
                  {formattedPrice}
                </span>
                {product.price === null && (
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-gold-light text-forest-deep">
                    {dict.catalog.comingSoon}
                  </span>
                )}
              </div>
            </div>

            <p className="text-base text-ink leading-relaxed">
              {product.description}
            </p>

            {/* Product Specifications (Dimensions, Weight, Colours) */}
            {product.specs && (
              <div className="rounded-2xl border border-forest/15 overflow-hidden bg-cream-light shadow-sm">
                <div className="bg-forest px-4 py-2.5 text-cream text-xs font-bold tracking-wider uppercase">
                  {dict.catalog.specTitle || 'Specifications'}
                </div>
                <dl className="divide-y divide-forest/10 text-sm">
                  {product.specs.dimensions && (
                    <div className="px-4 py-2.5 grid grid-cols-3 gap-2">
                      <dt className="font-semibold text-forest-dark col-span-1">
                        {dict.catalog.specDimensions || 'Item Dimensions'}
                      </dt>
                      <dd className="text-ink col-span-2">{product.specs.dimensions}</dd>
                    </div>
                  )}
                  {product.specs.weight && (
                    <div className="px-4 py-2.5 grid grid-cols-3 gap-2">
                      <dt className="font-semibold text-forest-dark col-span-1">
                        {dict.catalog.specWeight || 'Weight'}
                      </dt>
                      <dd className="text-ink col-span-2">{product.specs.weight}</dd>
                    </div>
                  )}
                  {product.specs.colors && (
                    <div className="px-4 py-2.5 grid grid-cols-3 gap-2">
                      <dt className="font-semibold text-forest-dark col-span-1">
                        {dict.catalog.specColors || 'Available Colours'}
                      </dt>
                      <dd className="text-ink col-span-2">{product.specs.colors}</dd>
                    </div>
                  )}
                </dl>
              </div>
            )}

            {/* Variant Selector */}
            {product.variants && product.variants.length > 1 && (
              <div className="p-5 rounded-2xl bg-cream-warm border border-forest/15 space-y-3">
                <h2 className="font-serif font-bold text-sm text-forest-dark uppercase tracking-wider">
                  {dict.catalog.selectVariant}
                </h2>
                <div className="flex flex-wrap gap-2.5">
                  {product.variants.map((v, idx) => (
                    <button
                      key={v.label}
                      type="button"
                      onClick={() => {
                        setSelectedVariantIdx(idx);
                        setSelectedGalleryImg(null);
                        setShowCutout(false);
                      }}
                      className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all border ${
                        selectedVariantIdx === idx
                          ? 'bg-forest text-cream border-forest shadow-sm'
                          : 'bg-cream text-forest-dark border-forest/20 hover:bg-forest/10'
                      }`}
                    >
                      {v.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Ordering CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full text-base font-bold text-cream bg-[#25D366] hover:bg-[#1EBE5D] shadow-md hover:shadow-lg transition-all"
              >
                <MessageCircle className="w-5 h-5 fill-cream" />
                <span>Order / Enquire on WhatsApp</span>
              </a>

              <a
                href={getInstagramProfileUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full text-base font-bold text-forest-dark bg-cream-warm hover:bg-forest/10 border-2 border-forest/25 shadow-sm hover:shadow transition-all"
              >
                <Instagram className="w-5 h-5 text-earth" />
                <span>Order on Instagram</span>
              </a>
            </div>

            <div className="pt-4 border-t border-forest/15 flex items-center justify-between text-xs text-ink">
              <span className="inline-flex items-center gap-1.5 font-semibold text-forest-dark">
                <ShieldCheck className="w-4 h-4 text-earth" />
                Eco-Friendly Packaging • Bhopal, India
              </span>
              <Link
                href={categoryBackHref}
                className="inline-flex items-center gap-1 font-bold text-forest hover:underline"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{dict.catalog.backToCollection}</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-20 pt-12 border-t border-forest/15">
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-forest-dark mb-8 text-center">
              More From {product.brandLabel}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((rel) => (
                <CatalogProductCard
                  key={rel.id}
                  product={rel}
                  locale={locale}
                  priceComingSoonLabel={dict.catalog.priceComingSoon}
                  comingSoonLabel={dict.catalog.comingSoon}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
