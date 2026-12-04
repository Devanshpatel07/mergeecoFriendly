import { MetadataRoute } from 'next';
import productsData from '@/data/products.json';
import { getAllCatalogProducts } from '@/lib/catalog-scanner';
import { locales } from '@/lib/i18n';
import { SITE_URL } from '@/lib/seo';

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
      });
    });

    const seenSlugs = new Set<string>();
    catalogProducts.forEach((product) => {
      seenSlugs.add(product.slug);
      routes.push({
        url: `${SITE_URL}/${locale}/products/${product.slug}`,
        lastModified,
        changeFrequency: 'weekly',
        priority: 0.85,
      });
    });

    productsData.forEach((product) => {
      if (!seenSlugs.has(product.slug)) {
        routes.push({
          url: `${SITE_URL}/${locale}/products/${product.slug}`,
          lastModified,
          changeFrequency: 'weekly',
          priority: product.featured ? 0.9 : 0.8,
        });
      }
    });
  });

  return routes;
}
