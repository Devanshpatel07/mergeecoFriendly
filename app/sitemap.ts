import { MetadataRoute } from 'next';
import productsData from '@/data/products.json';
import { getAllCatalogProducts } from '@/lib/catalog-scanner';
import { locales } from '@/lib/i18n';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://mergeecofriendlypvtltd.com';
  const routes: MetadataRoute.Sitemap = [];

  const staticPages = [
    '',
    '/products',
    '/candles',
    '/soaps',
    '/glass',
    '/about',
    '/factory',
    '/contact',
    '/privacy',
    '/terms',
  ];

  const catalogProducts = getAllCatalogProducts();

  locales.forEach((locale) => {
    staticPages.forEach((route) => {
      routes.push({
        url: `${baseUrl}/${locale}${route}`,
        lastModified: new Date(),
        changeFrequency: route === '' || route === '/products' || route === '/candles' ? 'weekly' : 'monthly',
        priority: route === '' ? 1.0 : route === '/products' || route === '/candles' ? 0.9 : 0.7,
      });
    });

    const seenSlugs = new Set<string>();
    catalogProducts.forEach((product) => {
      seenSlugs.add(product.slug);
      routes.push({
        url: `${baseUrl}/${locale}/products/${product.slug}`,
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: 0.85,
      });
    });

    productsData.forEach((product) => {
      if (!seenSlugs.has(product.slug)) {
        routes.push({
          url: `${baseUrl}/${locale}/products/${product.slug}`,
          lastModified: new Date(),
          changeFrequency: 'weekly',
          priority: product.featured ? 0.9 : 0.8,
        });
      }
    });
  });

  return routes;
}
