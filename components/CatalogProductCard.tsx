'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { CatalogProduct } from '@/data/products';

interface CatalogProductCardProps {
  product: CatalogProduct;
  locale: string;
  priceComingSoonLabel: string;
  comingSoonLabel?: string;
  showComingSoonRibbon?: boolean;
}

export function CatalogProductCard({
  product,
  locale,
  priceComingSoonLabel,
  comingSoonLabel = 'Coming soon',
  showComingSoonRibbon = false,
}: CatalogProductCardProps) {
  const imageLoader = ({ width }: { width: number }) =>
    `${width <= 700 ? product.thumbnail : product.mainImage}?w=${width}`;

  const formattedPrice =
    product.price !== null
      ? `₹${product.price.toLocaleString('en-IN')}`
      : priceComingSoonLabel || product.priceLabel;

  const hasVariants = product.variants && product.variants.length > 1;

  return (
    <Link
      href={`/${locale}/products/${product.slug}`}
      className="group relative rounded-3xl bg-cream-light border border-forest/15 overflow-hidden shadow-kraft hover:shadow-kraft-lg hover:-translate-y-1 transition-all duration-300 flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
    >
      {/* 600x600 Thumbnail with 1200x1200 Retina srcSet */}
      <div className="relative aspect-square w-full overflow-hidden bg-cream-warm">
        <Image
          loader={imageLoader}
          src={product.thumbnail}
          width={600}
          height={600}
          loading="lazy"
          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 380px"
          alt={`${product.name} handmade by ${product.brand}`}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Brand Pill */}
        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-bold bg-cream/95 text-forest-dark border border-forest/20 shadow-sm">
          {product.brand}
        </span>

        {/* Optional Golden Coming Soon Ribbon (for upcoming glass products) */}
        {(showComingSoonRibbon || (product.category === 'glass' && product.price === null)) && (
          <span className="absolute top-3 right-3 px-3 py-1 rounded-full text-[11px] font-extrabold bg-gold-light text-forest-deep shadow-md border border-gold-dark/30 uppercase tracking-wide">
            {comingSoonLabel}
          </span>
        )}

        {/* Variants Count Indicator */}
        {hasVariants && !showComingSoonRibbon && (
          <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-bold bg-forest text-cream shadow-sm">
            {product.variants!.length} Variants
          </span>
        )}
      </div>

      {/* Product Name & Price Label Under Image */}
      <div className="p-5 flex flex-col flex-grow justify-between gap-2">
        <h3 className="text-lg font-serif font-bold text-forest-dark group-hover:text-forest transition-colors leading-snug line-clamp-2">
          {product.name}
        </h3>

        <div className="pt-2 border-t border-forest/10 flex items-center justify-between">
          <span
            className={`text-sm font-bold ${
              product.price !== null ? 'text-forest-dark' : 'text-earth-dark'
            }`}
          >
            {formattedPrice}
          </span>
          <span className="text-xs font-semibold text-forest group-hover:translate-x-0.5 transition-transform">
            &rarr;
          </span>
        </div>
      </div>
    </Link>
  );
}
