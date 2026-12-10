import React from 'react';
import { getDictionary } from '@/lib/i18n';
import { getLocalBusinessJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/layout/JsonLd';
import { Hero } from './Hero';
import { CategoryCards } from './CategoryCards';
import { FeaturedProduct } from './FeaturedProduct';
import { WhyChooseUs } from './WhyChooseUs';
import { BulkOrderCTA } from './BulkOrderCTA';
import { InstagramGrid } from './InstagramGrid';
import { HowToOrder } from './HowToOrder';

interface HomePageContentProps {
  locale: string;
}

/** Shared home view rendered cleanly by both `/[locale]` and `/[locale]/home`. */
export function HomePageContent({ locale }: HomePageContentProps) {
  const dict = getDictionary(locale);
  const localBusinessJsonLd = getLocalBusinessJsonLd(locale);

  return (
    <>
      <JsonLd data={localBusinessJsonLd} />
      <Hero locale={locale} dict={dict} />
      <CategoryCards locale={locale} dict={dict} />
      <FeaturedProduct locale={locale} dict={dict} />
      <WhyChooseUs dict={dict} />
      <BulkOrderCTA dict={dict} />
      <InstagramGrid dict={dict} />
      <HowToOrder dict={dict} />
    </>
  );
}
