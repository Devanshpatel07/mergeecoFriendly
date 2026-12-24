import { MetadataRoute } from 'next';
import redirectsData from '@/data/redirects';
import { PAPER_CUP_PRODUCTS } from '@/data/products';
import { getAllCatalogProducts } from '@/lib/catalog';
import { locales } from '@/lib/i18n';
import { SITE_URL } from '@/lib/seo';

interface RedirectEntry {
  source: string;
  has?: unknown[];
}

// Excludes unconditional 301 redirect sources from the sitemap automatically.
const REDIRECTED_PATHS = new Set(
  (redirectsData as RedirectEntry[])
    .filter((rule) => !rule.has || rule.has.length === 0)
    .map((rule) => rule.source)
);

function buildAlternates(route: string) {
  return {
    languages: {
      en: `${SITE_URL}/en${route}`,
      hi: `${SITE_URL}/hi${route}`,
      'x-default': `${SITE_URL}/en${route}`,
    },
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: MetadataRoute.Sitemap = [];

  // Only public, indexable pages are listed (excludes /cart [noindex], /home [alias canonical], /api/*, error & redirected pages).
  const staticPages = [
    '',
    '/products',
    '/products/paper-cups',
    '/products/rosette',
    '/products/rosette/candles',
    '/products/rosette/home-decor',
    '/products/rosette/soaps',
    '/about',
    '/factory',
    '/contact',
    '/refund-policy',
    '/privacy',
    '/terms',
  ];

  const catalogProducts = getAllCatalogProducts();

  locales.forEach((locale) => {
    const pushEntry = (
      route: string,
      changeFrequency: 'weekly' | 'monthly',
      priority: number
    ) => {
      const path = `/${locale}${route}`;
      if (REDIRECTED_PATHS.has(path)) return;
      routes.push({
        url: `${SITE_URL}${path}`,
        changeFrequency,
        priority,
        alternates: buildAlternates(route),
      });
    };

    staticPages.forEach((route) => {
      const isPrimary = route === '' || route === '/products' || route === '/products/rosette';
      const isCategory = route.startsWith('/products/');
      pushEntry(
        route,
        isPrimary || isCategory ? 'weekly' : 'monthly',
        route === '' ? 1.0 : route === '/products' ? 0.95 : isCategory ? 0.85 : 0.7
      );
    });

    const seenSlugs = new Set<string>();
    catalogProducts.forEach((product) => {
      seenSlugs.add(product.slug);
      pushEntry(`/products/${product.slug}`, 'weekly', 0.85);
    });

    PAPER_CUP_PRODUCTS.forEach((product) => {
      if (!seenSlugs.has(product.slug)) {
        pushEntry(`/products/${product.slug}`, 'weekly', product.featured ? 0.9 : 0.8);
      }
    });
  });

  return routes;
}
