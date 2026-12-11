'use client';

import React from 'react';
import type { CatalogProduct } from '@/data/products';
import type { Dictionary } from '@/lib/i18n';
import { getAddToCartLabels } from './AddToCartControls';
import { ProductCard } from './ProductCard';

interface CatalogProductCardProps {
  product: CatalogProduct;
  locale: string;
  dict?: Dictionary;
  priceComingSoonLabel: string;
  comingSoonLabel?: string;
  showComingSoonRibbon?: boolean;
}

export function CatalogProductCard({
  product,
  locale,
  dict,
  priceComingSoonLabel,
  comingSoonLabel = 'Coming soon',
  showComingSoonRibbon = false,
}: CatalogProductCardProps) {
  const imageLoader = ({ width }: { width: number }) =>
    `${width <= 700 ? product.thumbnail : product.mainImage}?w=${width}`;

  return (
    <ProductCard
      id={product.id}
      slug={product.slug}
      name={product.name}
      brandLabel={product.brandLabel}
      category={product.category}
      image={product.thumbnail}
      imageAlt={`${product.name} handmade by ${product.brandLabel}`}
      imageAspect="square"
      imageLoader={imageLoader}
      href={`/${locale}/products/${product.slug}`}
      variantCount={product.variants?.length}
      price={product.price}
      priceLabel={priceComingSoonLabel || product.priceLabel}
      unit={dict?.cart?.unitPiece || 'unit'}
      inStock={true}
      topLeftBadge={product.brandLabel}
      topRightBadge={
        showComingSoonRibbon ? { label: comingSoonLabel, tone: 'gold' } : undefined
      }
      cartLabels={getAddToCartLabels(dict)}
    />
  );
}
