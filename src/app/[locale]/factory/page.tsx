import React from 'react';
import { Metadata } from 'next';
import { getDictionary } from '@/lib/i18n';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { JsonLd } from '@/components/layout/JsonLd';
import { FactoryGallery } from '@/components/factory/FactoryGallery';
import { FactoryPaperCupsSection } from '@/components/factory/FactoryPaperCupsSection';
import { FactorySoapSection } from '@/components/factory/FactorySoapSection';
import { FactoryRosetteSections } from '@/components/factory/FactoryRosetteSections';
import { FactoryTraditionalSkillsSection } from '@/components/factory/FactoryTraditionalSkillsSection';
import { buildPageMetadata, getBreadcrumbJsonLd, getFactoryPageJsonLd } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const locale = (params.locale === 'hi' ? 'hi' : 'en') as 'en' | 'hi';
  return buildPageMetadata({
    locale,
    path: '/factory',
    title:
      locale === 'hi'
        ? 'हमारी विनिर्माण इकाई एवं मशीनरी — भोपाल उत्पादन केंद्र'
        : 'Our Manufacturing Unit & Machines - Bhopal Production Facility',
    description:
      locale === 'hi'
        ? 'भोपाल स्थित मर्ज इको-फ्रेंडली की विनिर्माण इकाई। स्वचालित पर्यावरण-अनुकूल पेपर कप मशीनरी, रोसेट साबुन क्योरिंग रैक और गुणवत्ता परीक्षण देखें।'
        : 'Inside Merge Eco-Friendly Pvt. Ltd. manufacturing unit in Bhopal. Inspect our automated eco-friendly paper cup forming units, Rosette soap curing racks, and strict quality assurance bench.',
    keywords:
      locale === 'hi'
        ? [
          'पेपर कप विनिर्माण इकाई भोपाल',
          'ऑटोमैटिक पेपर कप मशीनरी मध्य प्रदेश',
          'मर्ज इको-फ्रेंडली फैक्ट्री त्रिलंगा',
        ]
        : [
          'paper cup manufacturing unit bhopal',
          'paper cup forming factory madhya pradesh',
          'ultrasonic sealed paper cups bhopal',
          'rosette artisan workshop shahpura bhopal',
        ],
  });
}

export default function FactoryPage({ params }: { params: { locale: string } }) {
  const locale = params.locale === 'hi' ? 'hi' : 'en';
  const dict = getDictionary(locale);
  const factoryJsonLd = getFactoryPageJsonLd(locale);
  const breadcrumbJsonLd = getBreadcrumbJsonLd(
    [
      { name: dict.catalog.breadcrumbs.home, path: '' },
      { name: dict.nav.factory, path: '/factory' },
    ],
    locale
  );

  return (
    <div className="bg-cream">
      <JsonLd data={factoryJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      <div className="bg-cream-warm/40 pt-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: dict.catalog.breadcrumbs.home, href: `/${locale}` },
              { label: dict.nav.factory },
            ]}
          />
        </div>
      </div>

      <FactoryGallery locale={locale} dict={dict} />
      <FactoryTraditionalSkillsSection locale={locale} dict={dict} />
      <FactoryPaperCupsSection locale={locale} />
      <FactorySoapSection locale={locale} dict={dict} />
      <FactoryRosetteSections locale={locale} dict={dict} />
    </div>
  );
}
