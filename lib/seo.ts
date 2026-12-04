import type { Metadata } from 'next';
import type { CatalogProduct } from '@/data/products';
import type { Product } from '@/lib/types';

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://mergeecofriendly.vercel.app'
).replace(/\/+$/, '');

export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/logo/logo-square.png`;

export interface PageMetadataInput {
  locale: string;
  /** Route path relative to locale root, e.g. '', '/products', '/products/rosette/candles' */
  path: string;
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
  imagePath?: string;
}

export function resolveSiteImage(imagePath?: string | null): string {
  if (!imagePath) return DEFAULT_OG_IMAGE;
  // Fall back when legacy placeholder assets are omitted or deprecated
  if (imagePath.startsWith('/images/products/')) {
    return DEFAULT_OG_IMAGE;
  }
  if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
    return imagePath;
  }
  return `${SITE_URL}${imagePath.startsWith('/') ? '' : '/'}${imagePath}`;
}

export function buildPageMetadata({
  locale,
  path,
  title,
  description,
  ogTitle,
  ogDescription,
  imagePath,
}: PageMetadataInput): Metadata {
  const cleanLocale = locale === 'hi' ? 'hi' : 'en';
  const normalizedPath = path ? (path.startsWith('/') ? path : `/${path}`) : '';
  const canonicalUrl = `${SITE_URL}/${cleanLocale}${normalizedPath}`;
  const enUrl = `${SITE_URL}/en${normalizedPath}`;
  const hiUrl = `${SITE_URL}/hi${normalizedPath}`;
  const resolvedImage = resolveSiteImage(imagePath);

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: enUrl,
        hi: hiUrl,
      },
    },
    openGraph: {
      type: 'website',
      locale: cleanLocale === 'hi' ? 'hi_IN' : 'en_IN',
      url: canonicalUrl,
      title: ogTitle || title,
      description: ogDescription || description,
      siteName: 'Merge Eco-Friendly Pvt. Ltd.',
      images: [
        {
          url: resolvedImage,
          alt: ogTitle || title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: ogTitle || title,
      description: ogDescription || description,
      images: [resolvedImage],
    },
  };
}

export function getLocalBusinessJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Merge Eco-Friendly Pvt. Ltd.',
    description:
      'Women-led manufacturer of food-grade disposable paper cups alongside Rosette handcrafted candles, Jasmonite home decor, and upcoming natural soaps in Bhopal, Madhya Pradesh, India.',
    url: SITE_URL,
    telephone: '+919303744922',
    email: 'mergeecofriendlypvt@gmail.com',
    image: DEFAULT_OG_IMAGE,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Shop No. 362 B, E8, Trilanga, Shahpura',
      addressLocality: 'Bhopal',
      addressRegion: 'Madhya Pradesh',
      postalCode: '462039',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '23.1923',
      longitude: '77.4278',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '10:00',
        closes: '20:00',
      },
    ],
    sameAs: [
      'https://www.instagram.com/mergeecofriendlypvtltd/',
      'https://www.youtube.com/@MergeEcoFriendlyPvtLtd',
    ],
  };
}

export function getProductJsonLd(product: Product, locale: 'en' | 'hi' = 'en') {
  const safeImages = product.images
    .map((img) => resolveSiteImage(img))
    .filter(Boolean);
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name[locale] || product.name.en,
    description: product.shortDescription[locale] || product.shortDescription.en,
    image: safeImages.length > 0 ? safeImages : [DEFAULT_OG_IMAGE],
    category: 'Paper Cups',
    brand: {
      '@type': 'Brand',
      name: product.brandLabel || 'Merge Eco-Friendly',
    },
    url: `${SITE_URL}/${locale}/products/${product.slug}`,
  };
}

export function getCatalogProductJsonLd(
  product: CatalogProduct,
  locale: 'en' | 'hi' = 'en'
) {
  const categoryLabel =
    product.category === 'candles'
      ? 'Rosette Candles'
      : product.category === 'home-decor'
        ? 'Rosette Jasmonite Home Decor'
        : 'Rosette Soaps';

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: [resolveSiteImage(product.mainImage)],
    category: categoryLabel,
    brand: {
      '@type': 'Brand',
      name: product.brandLabel,
    },
    url: `${SITE_URL}/${locale}/products/${product.slug}`,
  };
}

export function getBreadcrumbJsonLd(
  items: { name: string; path: string }[],
  locale: string
) {
  const cleanLocale = locale === 'hi' ? 'hi' : 'en';
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.path.startsWith('http')
        ? item.path
        : `${SITE_URL}/${cleanLocale}${item.path}`,
    })),
  };
}
