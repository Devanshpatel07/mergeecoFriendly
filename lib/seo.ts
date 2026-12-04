import type { Metadata } from 'next';
import type { CatalogProduct } from '@/data/products';
import type { Product, FAQItem } from '@/lib/types';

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
  keywords?: string[];
  ogTitle?: string;
  ogDescription?: string;
  imagePath?: string;
}

export function resolveSiteImage(imagePath?: string | null): string {
  if (!imagePath) return DEFAULT_OG_IMAGE;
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
  keywords,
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
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: enUrl,
        hi: hiUrl,
        'x-default': enUrl,
      },
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
    openGraph: {
      type: 'website',
      locale: cleanLocale === 'hi' ? 'hi_IN' : 'en_IN',
      alternateLocale: cleanLocale === 'hi' ? ['en_IN'] : ['hi_IN'],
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

export function getOrganizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: 'Merge Eco-Friendly Pvt. Ltd.',
    alternateName: ['Merge Eco-Friendly', 'Rosette by Merge Eco-Friendly'],
    url: SITE_URL,
    logo: {
      '@type': 'ImageObject',
      url: DEFAULT_OG_IMAGE,
      width: 1024,
      height: 1024,
    },
    image: DEFAULT_OG_IMAGE,
    description:
      'Women-led manufacturing enterprise in Bhopal, Madhya Pradesh, India producing food-grade disposable paper cups alongside handcrafted Rosette candles, Jasmonite home decor, and natural soaps.',
    telephone: '+919303744922',
    email: 'mergeecofriendlypvt@gmail.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Shop No. 362 B, E8, Trilanga, Shahpura',
      addressLocality: 'Bhopal',
      addressRegion: 'Madhya Pradesh',
      postalCode: '462039',
      addressCountry: 'IN',
    },
    areaServed: [
      { '@type': 'City', name: 'Bhopal' },
      { '@type': 'State', name: 'Madhya Pradesh' },
      { '@type': 'Country', name: 'India' },
    ],
    knowsAbout: [
      'Disposable Paper Cups',
      '250 ml Food-Grade Paper Cups',
      'Custom Printed Paper Cups',
      'Handcrafted Soy Wax Candles',
      'Jasmonite Home Decor',
      'Cold-Process Natural Soaps',
    ],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: '+91-9303744922',
        contactType: 'sales',
        areaServed: 'IN',
        availableLanguage: ['English', 'Hindi'],
      },
      {
        '@type': 'ContactPoint',
        telephone: '+91-9303744922',
        contactType: 'customer service',
        areaServed: 'IN',
        availableLanguage: ['English', 'Hindi'],
      },
    ],
    sameAs: [
      'https://www.instagram.com/mergeecofriendlypvtltd/',
      'https://www.youtube.com/@MergeEcoFriendlyPvtLtd',
    ],
  };
}

export function getWebSiteJsonLd(locale: string = 'en') {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: `${SITE_URL}/${locale === 'hi' ? 'hi' : 'en'}`,
    name: 'Merge Eco-Friendly Pvt. Ltd.',
    alternateName: 'Merge Eco-Friendly & Rosette',
    inLanguage: locale === 'hi' ? 'hi-IN' : 'en-IN',
    publisher: {
      '@id': `${SITE_URL}/#organization`,
    },
  };
}

export function getLocalBusinessJsonLd(locale: string = 'en') {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${SITE_URL}/#localbusiness`,
    additionalType: 'https://schema.org/ManufacturingBusiness',
    parentOrganization: {
      '@id': `${SITE_URL}/#organization`,
    },
    name: 'Merge Eco-Friendly Pvt. Ltd.',
    description:
      'Women-led manufacturer of food-grade disposable paper cups alongside Rosette handcrafted candles, Jasmonite home decor, and upcoming natural soaps in Bhopal, Madhya Pradesh, India.',
    url: `${SITE_URL}/${locale === 'hi' ? 'hi' : 'en'}`,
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
      latitude: 23.1923,
      longitude: 77.4278,
    },
    areaServed: [
      { '@type': 'City', name: 'Bhopal' },
      { '@type': 'State', name: 'Madhya Pradesh' },
      { '@type': 'Country', name: 'India' },
    ],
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
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Merge Eco-Friendly & Rosette Product Catalog',
      itemListElement: [
        {
          '@type': 'OfferCatalog',
          name: 'Disposable Paper Cups (250 ml & Bulk Sizes)',
          url: `${SITE_URL}/${locale === 'hi' ? 'hi' : 'en'}/products/paper-cups`,
        },
        {
          '@type': 'OfferCatalog',
          name: 'Rosette Handcrafted Candles',
          url: `${SITE_URL}/${locale === 'hi' ? 'hi' : 'en'}/products/rosette/candles`,
        },
        {
          '@type': 'OfferCatalog',
          name: 'Rosette Jasmonite Home Decor',
          url: `${SITE_URL}/${locale === 'hi' ? 'hi' : 'en'}/products/rosette/home-decor`,
        },
        {
          '@type': 'OfferCatalog',
          name: 'Rosette Natural Soaps',
          url: `${SITE_URL}/${locale === 'hi' ? 'hi' : 'en'}/products/rosette/soaps`,
        },
      ],
    },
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

  const additionalProperty = Object.entries(product.specs || {}).map(([name, value]) => ({
    '@type': 'PropertyValue',
    name,
    value,
  }));

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    sku: product.slug,
    name: product.name[locale] || product.name.en,
    description: product.shortDescription[locale] || product.shortDescription.en,
    image: safeImages.length > 0 ? safeImages : [DEFAULT_OG_IMAGE],
    category: 'Paper Cups',
    inLanguage: locale === 'hi' ? 'hi-IN' : 'en-IN',
    brand: {
      '@type': 'Brand',
      name: product.brandLabel || 'Merge Eco-Friendly',
    },
    manufacturer: {
      '@id': `${SITE_URL}/#organization`,
    },
    countryOfOrigin: {
      '@type': 'Country',
      name: 'India',
    },
    ...(additionalProperty.length > 0 ? { additionalProperty } : {}),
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

  const additionalProperty: { '@type': string; name: string; value: string }[] = [];
  if (product.specs?.dimensions) {
    additionalProperty.push({
      '@type': 'PropertyValue',
      name: 'Dimensions',
      value: product.specs.dimensions,
    });
  }
  if (product.specs?.weight) {
    additionalProperty.push({
      '@type': 'PropertyValue',
      name: 'Weight',
      value: product.specs.weight,
    });
  }
  if (product.specs?.colors) {
    additionalProperty.push({
      '@type': 'PropertyValue',
      name: 'Available Colours',
      value: product.specs.colors,
    });
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    sku: product.slug,
    name: product.name,
    description: product.description,
    image: [resolveSiteImage(product.mainImage)],
    category: categoryLabel,
    inLanguage: locale === 'hi' ? 'hi-IN' : 'en-IN',
    ...(product.specs?.colors ? { color: product.specs.colors } : {}),
    brand: {
      '@type': 'Brand',
      name: product.brandLabel,
    },
    manufacturer: {
      '@id': `${SITE_URL}/#organization`,
    },
    countryOfOrigin: {
      '@type': 'Country',
      name: 'India',
    },
    ...(additionalProperty.length > 0 ? { additionalProperty } : {}),
    url: `${SITE_URL}/${locale}/products/${product.slug}`,
  };
}

export function getCollectionPageJsonLd({
  locale,
  path,
  name,
  description,
  items,
}: {
  locale: string;
  path: string;
  name: string;
  description: string;
  items: { name: string; path: string; image?: string }[];
}) {
  const cleanLocale = locale === 'hi' ? 'hi' : 'en';
  const normalizedPath = path ? (path.startsWith('/') ? path : `/${path}`) : '';
  const pageUrl = `${SITE_URL}/${cleanLocale}${normalizedPath}`;

  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${pageUrl}#collection`,
    url: pageUrl,
    name,
    description,
    inLanguage: cleanLocale === 'hi' ? 'hi-IN' : 'en-IN',
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': `${SITE_URL}/#organization` },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: items.length,
      itemListElement: items.map((item, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: item.name,
        url: item.path.startsWith('http')
          ? item.path
          : `${SITE_URL}/${cleanLocale}${item.path}`,
        ...(item.image ? { image: resolveSiteImage(item.image) } : {}),
      })),
    },
  };
}

export function getFaqJsonLd(faqs: FAQItem[], locale: 'en' | 'hi' = 'en') {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question[locale] || faq.question.en,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer[locale] || faq.answer.en,
      },
    })),
  };
}

export function getAboutPageJsonLd(locale: string = 'en') {
  const cleanLocale = locale === 'hi' ? 'hi' : 'en';
  const pageUrl = `${SITE_URL}/${cleanLocale}/about`;
  return {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    url: pageUrl,
    inLanguage: cleanLocale === 'hi' ? 'hi-IN' : 'en-IN',
    isPartOf: { '@id': `${SITE_URL}/#website` },
    mainEntity: { '@id': `${SITE_URL}/#organization` },
  };
}

export function getContactPageJsonLd(locale: string = 'en') {
  const cleanLocale = locale === 'hi' ? 'hi' : 'en';
  const pageUrl = `${SITE_URL}/${cleanLocale}/contact`;
  return {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    url: pageUrl,
    inLanguage: cleanLocale === 'hi' ? 'hi-IN' : 'en-IN',
    isPartOf: { '@id': `${SITE_URL}/#website` },
    mainEntity: { '@id': `${SITE_URL}/#localbusiness` },
  };
}

export function getFactoryPageJsonLd(locale: string = 'en') {
  const cleanLocale = locale === 'hi' ? 'hi' : 'en';
  const pageUrl = `${SITE_URL}/${cleanLocale}/factory`;
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    url: pageUrl,
    inLanguage: cleanLocale === 'hi' ? 'hi-IN' : 'en-IN',
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': `${SITE_URL}/#organization` },
    mainEntity: {
      '@type': 'VideoObject',
      name:
        cleanLocale === 'hi'
          ? 'मर्ज इको-फ्रेंडली विनिर्माण इकाई भोपाल'
          : 'Merge Eco-Friendly Manufacturing Unit in Bhopal',
      description:
        cleanLocale === 'hi'
          ? 'भोपाल की महिला-संचालित विनिर्माण इकाई में पेपर कप फॉर्मिंग और रोसेट हस्तशिल्प स्टूडियो।'
          : 'Tour of our women-led paper cup manufacturing facility and Rosette artisan studio in Trilanga, Shahpura, Bhopal.',
      thumbnailUrl: DEFAULT_OG_IMAGE,
      embedUrl:
        'https://www.youtube-nocookie.com/embed/videoseries?list=UUz6rN38nB96E_v62XmU9vXg',
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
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
