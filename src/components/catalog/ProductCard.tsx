'use client';

import React from 'react';
import Link from 'next/link';
import Image, { type ImageLoader } from 'next/image';
import { AddToCartControls } from './AddToCartControls';
import type { AddToCartLabels } from '@/types/cart';

export interface ProductCardProps {
  id: string;
  slug: string;
  name: string;
  brandLabel: string;
  category: string;
  categoryLabel?: string;
  stockText?: string;
  image: string;
  imageAlt: string;
  imageAspect?: 'square' | '4/3';
  imageLoader?: ImageLoader;
  href: string;
  description?: string;
  specBadge?: string;
  variantCount?: number;
  price: number | null;
  priceLabel: string;
  unit: string;
  inStock?: boolean;
  topLeftBadge?: string;
  topRightBadge?: {
    label: string;
    tone?: 'gold' | 'forest' | 'earth';
  };
  customMedia?: React.ReactNode;
  secondaryActions?: React.ReactNode;
  viewDetailsLabel?: string;
  cartLabels: AddToCartLabels;
}

export function ProductCard({
  id,
  slug,
  name,
  brandLabel,
  category,
  categoryLabel,
  stockText,
  image,
  imageAlt,
  imageAspect = 'square',
  imageLoader,
  href,
  description,
  specBadge,
  variantCount,
  price,
  priceLabel,
  unit,
  inStock = true,
  topLeftBadge,
  topRightBadge,
  customMedia,
  secondaryActions,
  viewDetailsLabel,
  cartLabels,
}: ProductCardProps) {
  const formattedPrice =
    price !== null ? `₹${price.toLocaleString('en-IN')}` : priceLabel;

  const badgeToneClass =
    topRightBadge?.tone === 'forest'
      ? 'bg-forest text-cream border-forest/20'
      : topRightBadge?.tone === 'earth'
        ? 'bg-earth text-cream border-earth/20'
        : 'bg-gold-light text-forest-deep border-gold-dark/30';

  return (
    <article className="group relative rounded-3xl bg-cream-light border border-forest/15 overflow-hidden shadow-kraft hover:shadow-kraft-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
      <div>
        <Link
          href={href}
          className={`block relative w-full overflow-hidden bg-cream-warm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-forest ${
            imageAspect === '4/3' ? 'aspect-[4/3]' : 'aspect-square'
          }`}
        >
          {customMedia ? (
            customMedia
          ) : (
            <Image
              loader={imageLoader}
              src={image}
              alt={imageAlt}
              fill={!imageLoader}
              width={imageLoader ? 600 : undefined}
              height={imageLoader ? 600 : undefined}
              loading="lazy"
              sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 380px"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
          )}

          {topLeftBadge && (
            <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-bold bg-cream/95 text-forest-dark border border-forest/20 shadow-sm">
              {topLeftBadge}
            </span>
          )}

          {topRightBadge && (
            <span
              className={`absolute top-3 right-3 px-3 py-1 rounded-full text-[11px] font-extrabold shadow-md border uppercase tracking-wide ${badgeToneClass}`}
            >
              {topRightBadge.label}
            </span>
          )}

          {variantCount && variantCount > 1 && !topRightBadge && (
            <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-bold bg-forest text-cream shadow-sm">
              {variantCount} Variants
            </span>
          )}
        </Link>

        <div className="p-5 pb-3 flex flex-col gap-2">
          {(categoryLabel || stockText) && (
            <div className="flex items-center justify-between text-xs font-semibold text-leaf-dark uppercase tracking-wider">
              <span>{categoryLabel}</span>
              {stockText && (
                <span className={inStock ? 'text-forest-dark' : 'text-earth'}>{stockText}</span>
              )}
            </div>
          )}

          <h3 className="text-lg sm:text-xl font-serif font-bold text-forest-dark group-hover:text-forest transition-colors leading-snug line-clamp-2">
            <Link
              href={href}
              className="hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest rounded"
            >
              {name}
            </Link>
          </h3>

          {description && (
            <p className="text-xs sm:text-sm text-ink-muted line-clamp-2 leading-relaxed">
              {description}
            </p>
          )}

          {specBadge && (
            <div className="pt-2 flex items-center justify-between">
              <span className="text-xs px-2.5 py-1 rounded-md bg-cream-warm text-ink font-semibold border border-forest/10">
                {specBadge}
              </span>
              {viewDetailsLabel && (
                <Link
                  href={href}
                  className="text-xs font-semibold text-forest-dark hover:underline"
                >
                  {viewDetailsLabel} &rarr;
                </Link>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="px-5 pb-5 pt-2 flex flex-col gap-3">
        <div className="pt-2 border-t border-forest/10 flex items-center justify-between">
          <span
            className={`text-sm font-bold ${
              price !== null ? 'text-forest-dark' : 'text-earth-dark'
            }`}
          >
            {formattedPrice}
          </span>
          <Link
            href={href}
            aria-label={`View ${name}`}
            className="text-xs font-semibold text-forest hover:translate-x-0.5 transition-transform"
          >
            &rarr;
          </Link>
        </div>

        <AddToCartControls
          item={{
            id,
            slug,
            name,
            image,
            category,
            unit,
            price,
          }}
          inStock={inStock}
          labels={cartLabels}
          variant="compact"
        />

        {secondaryActions}
      </div>
    </article>
  );
}
