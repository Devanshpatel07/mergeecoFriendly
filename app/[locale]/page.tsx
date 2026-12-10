import React from 'react';
import type { Metadata } from 'next';
import { getDictionary } from '@/lib/i18n';
import { Hero } from '@/components/Hero';
import { CategoryCards } from '@/components/CategoryCards';
import { FeaturedProduct } from '@/components/FeaturedProduct';
import { WhyChooseUs } from '@/components/WhyChooseUs';
import { BulkOrderCTA } from '@/components/BulkOrderCTA';
import { InstagramGrid } from '@/components/InstagramGrid';
import { HowToOrder } from '@/components/HowToOrder';
import { buildPageMetadata, getLocalBusinessJsonLd } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const locale = (params.locale === 'hi' ? 'hi' : 'en') as 'en' | 'hi';
  return buildPageMetadata({
    locale,
    path: '',
    title:
      locale === 'hi'
        ? 'मर्ज इको-फ्रेंडली प्रा. लि. — 250 मिली पेपर कप, रोसेट प्राकृतिक साबुन एवं मोमबत्तियां'
        : 'Merge Eco-Friendly Pvt. Ltd. — Paper Cups, Rosette Natural Soaps & Candles | Bhopal',
    description:
      locale === 'hi'
        ? 'भोपाल की महिलाओं द्वारा संचालित विनिर्माण इकाई। पर्यावरण-अनुकूल 250 मिली फूड-ग्रेड पेपर कप, रोसेट हस्तनिर्मित मोमबत्तियां, जैस्मोनाइट होम डेकोर और प्राकृतिक साबुन।'
        : 'Women-led eco-friendly manufacturing unit in Bhopal, India. Eco-friendly 250 ml food-grade paper cups alongside Rosette handcrafted candles, Jasmonite home decor, and natural soaps.',
    imagePath:
      '/images/website-ready-images/01_Hero_Images/roshat-hero-candles-collection.webp',
    keywords:
      locale === 'hi'
        ? [
            'पेपर कप निर्माता भोपाल',
            '250 मिली पेपर कप थोक',
            'पर्यावरण-अनुकूल डिस्पोजेबल कप भारत',
            'रोसेट हस्तनिर्मित मोमबत्तियां भोपाल',
            'रोसेट जैस्मोनाइट होम डेकोर',
            'मर्ज इको-फ्रेंडली भोपाल',
          ]
        : [
            'paper cup manufacturer bhopal',
            '250 ml paper cup wholesale bhopal',
            'disposable tea coffee cups madhya pradesh',
            'eco friendly paper cups supplier india',
            'rosette handmade soy candles bhopal',
            'jasmonite home decor trays india',
            'women led manufacturing unit bhopal',
            'merge eco friendly pvt ltd',
          ],
  });
}

export default function HomePage({
  params,
}: {
  params: { locale: string };
}) {
  const locale = params.locale || 'en';
  const dict = getDictionary(locale);
  const jsonLd = getLocalBusinessJsonLd(locale);

  return (
    <>
      {/* LocalBusiness Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero Section */}
      <Hero locale={locale} dict={dict} />

      {/* Product Collections by Parent/Child Category */}
      <CategoryCards locale={locale} dict={dict} />

      {/* Featured Product: 250 ml Paper Cup */}
      <FeaturedProduct locale={locale} dict={dict} />

      {/* Why Choose Merge (5 Icon Cards) */}
      <WhyChooseUs locale={locale} dict={dict} />

      {/* Wholesale and Bulk Orders CTA */}
      <BulkOrderCTA locale={locale} dict={dict} />

      {/* Instagram Feed Section (@mergeecofriendlypvtltd) */}
      <InstagramGrid locale={locale} dict={dict} />

      {/* How to Order (4 Steps Graphic) */}
      <HowToOrder locale={locale} dict={dict} />
    </>
  );
}
