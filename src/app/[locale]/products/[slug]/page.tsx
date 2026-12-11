import React from 'react';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getDictionary, locales } from '@/lib/i18n';
import { JsonLd } from '@/components/layout/JsonLd';
import { CatalogProductDetailView } from '@/components/catalog/CatalogProductDetailView';
import { PaperCupDetailView } from '@/components/catalog/PaperCupDetailView';
import {
  buildPageMetadata,
  getBreadcrumbJsonLd,
  getCatalogProductJsonLd,
  getFaqJsonLd,
  getProductJsonLd,
} from '@/lib/seo';
import { getAllCatalogProducts } from '@/lib/catalog';
import { PAPER_CUP_PRODUCTS, FAQItem } from '@/data/products';
import faqData from '@/data/faq.json';

interface ProductDetailPageProps {
  params: {
    locale: string;
    slug: string;
  };
}

export async function generateStaticParams() {
  const paths: { locale: string; slug: string }[] = [];
  const seen = new Set<string>();
  const catalogProducts = getAllCatalogProducts();

  locales.forEach((locale) => {
    catalogProducts.forEach((product) => {
      const key = `${locale}:${product.slug}`;
      if (!seen.has(key)) {
        seen.add(key);
        paths.push({ locale, slug: product.slug });
      }
    });
    PAPER_CUP_PRODUCTS.forEach((product) => {
      const key = `${locale}:${product.slug}`;
      if (!seen.has(key)) {
        seen.add(key);
        paths.push({ locale, slug: product.slug });
      }
    });
  });

  return paths;
}

export async function generateMetadata({
  params,
}: ProductDetailPageProps): Promise<Metadata> {
  const locale = (params.locale === 'hi' ? 'hi' : 'en') as 'en' | 'hi';

  const catalogProduct = getAllCatalogProducts().find((p) => p.slug === params.slug);
  if (catalogProduct) {
    const categoryKeywords =
      catalogProduct.category === 'candles'
        ? ['handcrafted soy wax candles bhopal', 'rosette candles india', 'sculpted gifting candles mp']
        : ['jasmonite home decor india', 'handcrafted trinket tray bhopal', 'rosette home decor gifts'];

    return buildPageMetadata({
      locale,
      path: `/products/${catalogProduct.slug}`,
      title: `${catalogProduct.name} — ${catalogProduct.brandLabel}`,
      description: catalogProduct.description,
      keywords: [
        catalogProduct.name.toLowerCase(),
        catalogProduct.brandLabel.toLowerCase(),
        'rosette bhopal',
        'merge eco friendly bhopal',
        ...categoryKeywords,
      ],
      ogTitle: `${catalogProduct.name} handmade by ${catalogProduct.brandLabel}`,
      imagePath: catalogProduct.mainImage,
    });
  }

  const cup = PAPER_CUP_PRODUCTS.find((p) => p.slug === params.slug);
  if (!cup) return {};

  const name = cup.name[locale] || cup.name.en;
  const description = cup.shortDescription[locale] || cup.shortDescription.en;

  return buildPageMetadata({
    locale,
    path: `/products/${cup.slug}`,
    title: `${name} — Merge Eco-Friendly`,
    description,
    keywords: [
      name.toLowerCase(),
      '250 ml paper cup bhopal',
      'food grade paper cup manufacturer madhya pradesh',
      'disposable tea coffee paper cups wholesale india',
      'merge eco friendly pvt ltd',
    ],
    ogTitle: `${name} | Merge Eco-Friendly Bhopal`,
    imagePath: cup.images[0],
  });
}

export default function ProductDetailPage({ params }: ProductDetailPageProps) {
  const locale = (params.locale === 'hi' ? 'hi' : 'en') as 'en' | 'hi';
  const dict = getDictionary(locale);

  const allCatalog = getAllCatalogProducts();
  const catalogProduct = allCatalog.find((p) => p.slug === params.slug);
  if (catalogProduct) {
    const related = allCatalog
      .filter((p) => p.slug !== catalogProduct.slug && p.category === catalogProduct.category)
      .slice(0, 4);

    const catPath =
      catalogProduct.category === 'candles'
        ? '/products/rosette/candles'
        : catalogProduct.category === 'soaps'
          ? '/products/rosette/soaps'
          : catalogProduct.category === 'paper-cups'
            ? '/products/paper-cups'
            : '/products/rosette/home-decor';

    const catLabel =
      catalogProduct.category === 'candles'
        ? dict.catalog.breadcrumbs.candles
        : catalogProduct.category === 'soaps'
          ? dict.catalog.breadcrumbs.soaps
          : catalogProduct.category === 'paper-cups'
            ? dict.catalog.breadcrumbs.paperCups
            : dict.catalog.breadcrumbs.homeDecor;

    const productJsonLd = getCatalogProductJsonLd(catalogProduct, locale);
    const breadcrumbJsonLd = getBreadcrumbJsonLd(
      [
        { name: dict.catalog.breadcrumbs.home, path: '' },
        { name: dict.catalog.breadcrumbs.products, path: '/products' },
        { name: dict.catalog.breadcrumbs.rosette, path: '/products/rosette' },
        { name: catLabel, path: catPath },
        { name: catalogProduct.name, path: `/products/${catalogProduct.slug}` },
      ],
      locale
    );

    return (
      <>
        <JsonLd data={productJsonLd} />
        <JsonLd data={breadcrumbJsonLd} />
        <CatalogProductDetailView
          product={catalogProduct}
          relatedProducts={related}
          locale={locale}
          dict={dict}
        />
      </>
    );
  }

  const cup = PAPER_CUP_PRODUCTS.find((p) => p.slug === params.slug);
  if (!cup) {
    notFound();
  }

  const productName = cup.name[locale] || cup.name.en;
  const jsonLd = getProductJsonLd(cup, locale);
  const breadcrumbJsonLd = getBreadcrumbJsonLd(
    [
      { name: dict.catalog.breadcrumbs.home, path: '' },
      { name: dict.catalog.breadcrumbs.products, path: '/products' },
      { name: dict.catalog.breadcrumbs.paperCups, path: '/products/paper-cups' },
      { name: productName, path: `/products/${cup.slug}` },
    ],
    locale
  );

  const relevantFaqs = (faqData as FAQItem[]).filter(
    (f) => f.category === 'cups' || f.category === 'general'
  );
  const faqJsonLd = relevantFaqs.length > 0 ? getFaqJsonLd(relevantFaqs, locale) : null;
  const related = PAPER_CUP_PRODUCTS.filter((p) => p.slug !== cup.slug).slice(0, 3);

  return (
    <>
      <JsonLd data={jsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      {faqJsonLd && <JsonLd data={faqJsonLd} />}
      <PaperCupDetailView
        product={cup}
        relatedProducts={related}
        relevantFaqs={relevantFaqs}
        locale={locale}
        dict={dict}
      />
    </>
  );
}
