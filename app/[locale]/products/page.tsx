import React from 'react';
import { Metadata } from 'next';
import { getDictionary } from '@/lib/i18n';
import { SectionHeading } from '@/components/SectionHeading';
import { ProductGrid } from '@/components/ProductGrid';
import { BulkOrderCTA } from '@/components/BulkOrderCTA';
import { getAllCatalogProducts } from '@/lib/catalog-scanner';
import productsData from '@/data/products.json';
import { Product } from '@/lib/types';

export const metadata: Metadata = {
  title: 'Sustainable Products Catalog — Paper Cups, Rosette Soaps, Candles & Home Decor',
  description:
    'Explore our complete range of Zero Plastic food-grade paper cups alongside Rosette handcrafted candles, Jasmonite home decor, soaps, and upcoming glass collections in Bhopal, India.',
};

export default function ProductsPage({
  params,
  searchParams,
}: {
  params: { locale: string };
  searchParams: { category?: string };
}) {
  const locale = params.locale || 'en';
  const dict = getDictionary(locale);
  const products = productsData as unknown as Product[];
  const catalogProducts = getAllCatalogProducts();

  return (
    <div className="py-12 md:py-20 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Product Catalog"
          title={dict.nav.products}
          subtitle={
            locale === 'hi'
              ? 'भोपाल विनिर्माण इकाई में निर्मित शून्य प्लास्टिक 250 मिली पेपर कप, रोसेट मोमबत्तियां, जैस्मोनाइट होम डेकोर और प्राकृतिक साबुन।'
              : 'Thoughtfully crafted Zero Plastic paper cups alongside Rosette handcrafted candles, Jasmonite home decor, natural soaps, and upcoming glass collections for everyday living and wholesale supply.'
          }
        />

        <ProductGrid
          products={products}
          catalogProducts={catalogProducts}
          locale={locale}
          dict={dict}
          initialCategory={searchParams.category || 'all'}
        />
      </div>

      <div className="mt-16">
        <BulkOrderCTA locale={locale} dict={dict} />
      </div>
    </div>
  );
}
