'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import type { CatalogProduct } from '@/data/products';
import type { Dictionary } from '@/lib/i18n';
import { CatalogProductCard } from './CatalogProductCard';
import { AddToCartControls } from './AddToCartControls';
import { getAddToCartLabels } from '@/types/cart';
import { ProductGallery } from './ProductGallery';
import { ProductSpecsTable } from './ProductSpecsTable';
import { ProductPolicyNote } from './ProductPolicyNote';
import { Breadcrumbs, BreadcrumbItem } from '@/components/layout/Breadcrumbs';
import { buildWhatsAppOrderUrl } from '@/lib/whatsapp';
import { getInstagramProfileUrl } from '@/lib/instagram';
import { ArrowLeft, MessageCircle, Instagram, ShieldCheck } from 'lucide-react';

interface CatalogProductDetailViewProps {
  product: CatalogProduct;
  relatedProducts: CatalogProduct[];
  locale: string;
  dict: Dictionary;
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
          <ProductGallery
            productName={product.name}
            brandLabel={product.brandLabel}
            displayedImg={displayedImg}
            showCutout={showCutout}
            hasCutout={Boolean(activeCutoutImg)}
            galleryImages={product.galleryImages}
            selectedGalleryImg={selectedGalleryImg}
            galleryViewLabel={dict.catalog.galleryView}
            cutoutViewLabel={dict.catalog.cutoutView}
            onSelectStudio={() => {
              setShowCutout(false);
              setSelectedGalleryImg(null);
            }}
            onSelectCutout={() => setShowCutout(true)}
            onSelectGalleryImg={(img) => {
              setSelectedGalleryImg(img);
              setShowCutout(false);
            }}
          />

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

            <p className="text-base text-ink leading-relaxed">{product.description}</p>

            {product.specs && (
              <ProductSpecsTable
                specs={product.specs}
                titleLabel={dict.catalog.specTitle || 'Specifications'}
                dimensionsLabel={dict.catalog.specDimensions || 'Item Dimensions'}
                weightLabel={dict.catalog.specWeight || 'Weight'}
                colorsLabel={dict.catalog.specColors || 'Available Colours'}
              />
            )}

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

            <div className="pt-2 space-y-3">
              <AddToCartControls
                item={{
                  id: activeVariant
                    ? `${product.id}::${activeVariant.label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`
                    : product.id,
                  slug: product.slug,
                  name: activeVariant ? `${product.name} (${activeVariant.label})` : product.name,
                  image: activeMainImg,
                  category: product.category,
                  unit: dict.cart.unitPiece,
                  price: product.price,
                  ...(activeVariant ? { note: activeVariant.label } : {}),
                }}
                inStock={true}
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
            </div>

            <div className="pt-4 border-t border-forest/15 flex flex-wrap items-center justify-between gap-3 text-xs text-ink">
              <span className="inline-flex items-center gap-1.5 font-semibold text-forest-dark">
                <ShieldCheck className="w-4 h-4 text-earth shrink-0" />
                Eco-Friendly Packaging • Bhopal, India
              </span>
              <Link
                href={categoryBackHref}
                className="inline-flex items-center gap-1 font-bold text-forest hover:underline whitespace-nowrap shrink-0"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{dict.catalog.backToCollection}</span>
              </Link>
            </div>

            <ProductPolicyNote locale={locale} dict={dict} />
          </div>
        </div>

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
                  dict={dict}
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
