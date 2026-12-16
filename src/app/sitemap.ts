import { MetadataRoute } from 'next';
import { PAPER_CUP_PRODUCTS } from '@/data/products';
import { getAllCatalogProducts } from '@/lib/catalog';
import { locales } from '@/lib/i18n';
import { SITE_URL } from '@/lib/seo';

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
  const lastModified = new Date();

  locales.forEach((locale) => {
    staticPages.forEach((route) => {
      const isPrimary = route === '' || route === '/products' || route === '/products/rosette';
      const isCategory = route.startsWith('/products/');
      routes.push({
        url: `${SITE_URL}/${locale}${route}`,
        lastModified,
        changeFrequency: isPrimary || isCategory ? 'weekly' : 'monthly',
        priority: route === '' ? 1.0 : route === '/products' ? 0.95 : isCategory ? 0.85 : 0.7,
        alternates: buildAlternates(route),
      });
    });

    const seenSlugs = new Set<string>();
    catalogProducts.forEach((product) => {
      seenSlugs.add(product.slug);
      const productRoute = `/products/${product.slug}`;
      routes.push({
        url: `${SITE_URL}/${locale}${productRoute}`,
        lastModified,
        changeFrequency: 'weekly',
        priority: 0.85,
        alternates: buildAlternates(productRoute),
      });
    });

    PAPER_CUP_PRODUCTS.forEach((product) => {
      if (!seenSlugs.has(product.slug)) {
        const productRoute = `/products/${product.slug}`;
        routes.push({
          url: `${SITE_URL}/${locale}${productRoute}`,
          lastModified,
          changeFrequency: 'weekly',
          priority: product.featured ? 0.9 : 0.8,
          alternates: buildAlternates(productRoute),
        });
      }
    });
  });

  return routes;
}
