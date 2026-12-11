import React from 'react';
import type { PaperCupProduct } from '@/data/products';
import type { Dictionary } from '@/lib/i18n';
import { buildWhatsAppOrderUrl } from '@/lib/whatsapp';
import { getInstagramProfileUrl } from '@/lib/instagram';
import { MessageCircle, Instagram } from 'lucide-react';
import { ComingSoonBanner } from './ComingSoonBanner';
import { getAddToCartLabels } from './AddToCartControls';
import { ProductCard } from './ProductCard';

interface PaperCupCardProps {
  product: PaperCupProduct;
  locale: string;
  dict?: Dictionary;
}

export function PaperCupCard({ product, locale, dict }: PaperCupCardProps) {
  const whatsappUrl = buildWhatsAppOrderUrl({
    productName: product.name.en,
    category: product.category,
    size: product.sizes[0],
    quantity: '1',
  });

  const isComingSoon = product.comingSoon;
  const showPhotoBanner = product.photoComingSoon || product.images.length === 0;
  const photoComingSoonText = dict?.catalog?.photoComingSoon || 'Product photo coming soon';
  const bannerSubtitle =
    dict?.catalog?.cupBannerSubtitle || 'Product photo coming soon — unit specs verified in stock.';
  const lang = (locale === 'hi' ? 'hi' : 'en') as 'en' | 'hi';
  const displayName = product.name[lang] || product.name.en;
  const priceLabel = isComingSoon
    ? dict?.catalog?.comingSoon || 'Coming soon'
    : dict?.catalog?.priceComingSoon || product.price;

  return (
    <ProductCard
      id={product.slug}
      slug={product.slug}
      name={displayName}
      brandLabel={product.brandLabel}
      category={product.category}
      categoryLabel={dict?.nav?.paperCups || 'Paper Cups'}
      stockText={
        product.inStock
          ? 'In Stock'
          : isComingSoon
            ? dict?.catalog?.comingSoon || 'Coming Soon'
            : 'On Request'
      }
      image={product.images[0] || '/assets/images/categories/paper-cups-cover.webp'}
      imageAlt={`${product.name.en} - Merge Eco-Friendly Bhopal`}
      imageAspect="4/3"
      href={`/${locale}/products/${product.slug}`}
      description={product.shortDescription[lang] || product.shortDescription.en}
      specBadge={product.sizes[0]}
      price={null}
      priceLabel={priceLabel}
      unit={dict?.cart?.unitPiece || 'unit'}
      inStock={product.inStock}
      topRightBadge={
        showPhotoBanner
          ? undefined
          : isComingSoon
            ? { label: dict?.catalog?.comingSoon || 'Coming Soon', tone: 'gold' }
            : product.featured
              ? { label: 'Featured', tone: 'forest' }
              : undefined
      }
      customMedia={
        showPhotoBanner ? (
          <ComingSoonBanner
            title={photoComingSoonText}
            subtitle={bannerSubtitle}
            icon="cup"
            badge={product.inStock ? 'In Stock' : dict?.catalog?.comingSoon || 'Coming Soon'}
            ratio="4/3"
            className="rounded-none border-0 shadow-none"
          />
        ) : undefined
      }
      viewDetailsLabel={dict?.catalog?.viewDetails || 'View Details'}
      cartLabels={getAddToCartLabels(dict)}
      secondaryActions={
        <div className="grid grid-cols-2 gap-2 pt-1">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-cream bg-[#25D366] hover:bg-[#1EBE5D] shadow-sm transition-all text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]"
            aria-label={`Order ${product.name.en} on WhatsApp`}
          >
            <MessageCircle className="w-3.5 h-3.5 fill-cream shrink-0" />
            <span className="truncate">WhatsApp</span>
          </a>

          <a
            href={getInstagramProfileUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-forest bg-cream-warm hover:bg-forest/10 border border-forest/20 shadow-sm transition-all text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
            aria-label={`Order ${product.name.en} on Instagram`}
          >
            <Instagram className="w-3.5 h-3.5 text-earth shrink-0" />
            <span className="truncate">Instagram</span>
          </a>
        </div>
      }
    />
  );
}
