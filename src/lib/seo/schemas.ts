import type { CatalogProduct, FAQItem, PaperCupProduct } from '@/data/products';
import { DEFAULT_OG_IMAGE, SITE_URL, resolveSiteImage } from './metadata';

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
      width: 512,
      height: 512,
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
    publisher: { '@id': `${SITE_URL}/#organization` },
  };
}

export function getLocalBusinessJsonLd(locale: string = 'en') {
  const lang = locale === 'hi' ? 'hi' : 'en';
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${SITE_URL}/#localbusiness`,
    additionalType: 'https://schema.org/ManufacturingBusiness',
    parentOrganization: { '@id': `${SITE_URL}/#organization` },
    name: 'Merge Eco-Friendly Pvt. Ltd.',
    description:
      'Women-led manufacturer of food-grade disposable paper cups alongside Rosette handcrafted candles, Jasmonite home decor, and upcoming natural soaps in Bhopal, Madhya Pradesh, India.',
    url: `${SITE_URL}/${lang}`,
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
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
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
          name: 'Disposable Paper Cups (150 ml, 250 ml & 350 ml)',
          url: `${SITE_URL}/${lang}/products/paper-cups`,
        },
        {
          '@type': 'OfferCatalog',
          name: 'Rosette Handcrafted Candles',
          url: `${SITE_URL}/${lang}/products/rosette/candles`,
        },
        {
          '@type': 'OfferCatalog',
          name: 'Rosette Jasmonite Home Decor',
          url: `${SITE_URL}/${lang}/products/rosette/home-decor`,
        },
        {
          '@type': 'OfferCatalog',
          name: 'Rosette Natural Soaps',
          url: `${SITE_URL}/${lang}/products/rosette/soaps`,
        },
      ],
    },
    sameAs: [
      'https://www.instagram.com/mergeecofriendlypvtltd/',
      'https://www.youtube.com/@MergeEcoFriendlyPvtLtd',
    ],
  };
}

export function getProductJsonLd(product: PaperCupProduct, locale: 'en' | 'hi' = 'en') {
  const safeImages = product.images.map((img) => resolveSiteImage(img)).filter(Boolean);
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
    brand: { '@type': 'Brand', name: product.brandLabel || 'Merge Eco-Friendly' },
    manufacturer: { '@id': `${SITE_URL}/#organization` },
    countryOfOrigin: { '@type': 'Country', name: 'India' },
    ...(additionalProperty.length > 0 ? { additionalProperty } : {}),
    url: `${SITE_URL}/${locale}/products/${product.slug}`,
  };
}

export function getCatalogProductJsonLd(product: CatalogProduct, locale: 'en' | 'hi' = 'en') {
  const categoryLabel =
    product.category === 'candles'
      ? 'Rosette Candles'
      : product.category === 'home-decor'
        ? 'Rosette Jasmonite Home Decor'
        : 'Rosette Soaps';

  const additionalProperty: { '@type': string; name: string; value: string }[] = [];
  if (product.specs?.dimensions) {
    additionalProperty.push({ '@type': 'PropertyValue', name: 'Dimensions', value: product.specs.dimensions });
  }
  if (product.specs?.weight) {
    additionalProperty.push({ '@type': 'PropertyValue', name: 'Weight', value: product.specs.weight });
  }
  if (product.specs?.colors) {
    additionalProperty.push({ '@type': 'PropertyValue', name: 'Available Colours', value: product.specs.colors });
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
    brand: { '@type': 'Brand', name: product.brandLabel },
    manufacturer: { '@id': `${SITE_URL}/#organization` },
    countryOfOrigin: { '@type': 'Country', name: 'India' },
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
        url: item.path.startsWith('http') ? item.path : `${SITE_URL}/${cleanLocale}${item.path}`,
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
  return {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    url: `${SITE_URL}/${cleanLocale}/about`,
    inLanguage: cleanLocale === 'hi' ? 'hi-IN' : 'en-IN',
    isPartOf: { '@id': `${SITE_URL}/#website` },
    mainEntity: { '@id': `${SITE_URL}/#organization` },
  };
}

export function getContactPageJsonLd(locale: string = 'en') {
  const cleanLocale = locale === 'hi' ? 'hi' : 'en';
  return {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    url: `${SITE_URL}/${cleanLocale}/contact`,
    inLanguage: cleanLocale === 'hi' ? 'hi-IN' : 'en-IN',
    isPartOf: { '@id': `${SITE_URL}/#website` },
    mainEntity: { '@id': `${SITE_URL}/#localbusiness` },
  };
}

export function getFactoryPageJsonLd(locale: string = 'en') {
  const cleanLocale = locale === 'hi' ? 'hi' : 'en';
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    url: `${SITE_URL}/${cleanLocale}/factory`,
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
      embedUrl: 'https://www.youtube-nocookie.com/embed/videoseries?list=UUz6rN38nB96E_v62XmU9vXg',
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
  };
}

export function getBreadcrumbJsonLd(items: { name: string; path: string }[], locale: string) {
  const cleanLocale = locale === 'hi' ? 'hi' : 'en';
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.path.startsWith('http') ? item.path : `${SITE_URL}/${cleanLocale}${item.path}`,
    })),
  };
}
