import type { Metadata } from 'next';

const DEFAULT_SITE_URL = 'https://mergeecofriendlypvtltd.com';

function normalizeSiteUrl(rawUrl?: string): string {
  const trimmed = (rawUrl || '').trim().replace(/\/+$/, '');
  if (!trimmed) return DEFAULT_SITE_URL;
  const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    return new URL(withProtocol).origin;
  } catch {
    return DEFAULT_SITE_URL;
  }
}

export const SITE_URL = normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);

export const DEFAULT_OG_IMAGE = `${SITE_URL}/assets/images/brand/logo-square.png`;

export const SITE_ICONS: Metadata['icons'] = {
  icon: [
    { url: '/favicon.ico', sizes: '48x48', type: 'image/x-icon' },
    { url: '/assets/images/brand/favicon-192.png', sizes: '192x192', type: 'image/png' },
    { url: '/assets/images/brand/logo-square.png', sizes: '512x512', type: 'image/png' },
  ],
  shortcut: '/favicon.ico',
  apple: [{ url: '/assets/images/brand/logo-180.png', sizes: '180x180', type: 'image/png' }],
};

interface PageMetadataInput {
  locale: string;
  /** Route path relative to locale root, e.g. '', '/products', '/products/rosette/candles' */
  path: string;
  /** Optional canonical override path (relative to locale root) for alias routes such as `/home`. */
  canonicalPath?: string;
  title: string;
  description: string;
  keywords?: string[];
  ogTitle?: string;
  ogDescription?: string;
  imagePath?: string;
}

export function resolveSiteImage(imagePath?: string | null): string {
  if (!imagePath) return DEFAULT_OG_IMAGE;
  if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
    return imagePath;
  }
  return `${SITE_URL}${imagePath.startsWith('/') ? '' : '/'}${imagePath}`;
}

export function buildPageMetadata({
  locale,
  path,
  canonicalPath,
  title,
  description,
  keywords,
  ogTitle,
  ogDescription,
  imagePath,
}: PageMetadataInput): Metadata {
  const cleanLocale = locale === 'hi' ? 'hi' : 'en';
  const norm = (p: string) => (p ? (p.startsWith('/') ? p : `/${p}`) : '');
  const normalizedPath = norm(path);
  const resolvedCanonical = norm(canonicalPath ?? path);

  const canonicalUrl = `${SITE_URL}/${cleanLocale}${resolvedCanonical}`;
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
      url: `${SITE_URL}/${cleanLocale}${normalizedPath}`,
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
