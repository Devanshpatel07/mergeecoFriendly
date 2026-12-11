import React from 'react';
import type { Metadata } from 'next';
import { HomePageContent } from '@/components/home/HomePageContent';
import { buildPageMetadata } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const locale = (params.locale === 'hi' ? 'hi' : 'en') as 'en' | 'hi';
  return buildPageMetadata({
    locale,
    path: '/home',
    canonicalPath: '',
    title:
      locale === 'hi'
        ? 'मर्ज इको-फ्रेंडली प्रा. लि. — 250 मिली पेपर कप, रोसेट प्राकृतिक साबुन एवं मोमबत्तियां'
        : 'Merge Eco-Friendly Pvt. Ltd. — Paper Cups, Rosette Natural Soaps & Candles | Bhopal',
    description:
      locale === 'hi'
        ? 'भोपाल की महिलाओं द्वारा संचालित विनिर्माण इकाई। पर्यावरण-अनुकूल 250 मिली फूड-ग्रेड पेपर कप, रोसेट हस्तनिर्मित मोमबत्तियां, जैस्मोनाइट होम डेकोर और प्राकृतिक साबुन।'
        : 'Women-led eco-friendly manufacturing unit in Bhopal, India. Eco-friendly 250 ml food-grade paper cups alongside Rosette handcrafted candles, Jasmonite home decor, and natural soaps.',
    imagePath: '/assets/images/hero/rosette-candles-collection.webp',
  });
}

/** Dedicated `/[locale]/home` page matching `/about`, `/factory`, and `/contact` inside `app/[locale]/`. */
export default function HomeRoutePage({ params }: { params: { locale: string } }) {
  return <HomePageContent locale={params.locale || 'en'} />;
}
