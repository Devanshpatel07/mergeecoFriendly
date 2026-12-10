import React from 'react';
import { Metadata } from 'next';
import { getDictionary } from '@/lib/i18n';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { JsonLd } from '@/components/layout/JsonLd';
import { FactoryGallery } from '@/components/factory/FactoryGallery';
import { BulkOrderCTA } from '@/components/home/BulkOrderCTA';
import { buildPageMetadata, getBreadcrumbJsonLd, getFactoryPageJsonLd } from '@/lib/seo';
import { ShieldCheck, CheckCircle2, Cog } from 'lucide-react';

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
        : 'Our Manufacturing Unit & Machines — Bhopal Production Facility',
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
  const isHi = locale === 'hi';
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
    <div className="py-12 md:py-20 bg-cream">
      <JsonLd data={factoryJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: dict.catalog.breadcrumbs.home, href: `/${locale}` },
            { label: dict.nav.factory },
          ]}
        />
        <SectionHeading
          as="h1"
          badge={isHi ? 'विनिर्माण इकाई उत्कृष्टता' : 'Manufacturing Unit Excellence'}
          title={dict.nav.factory}
          subtitle={
            isHi
              ? 'त्रिलंगा, भोपाल स्थित हमारी विनिर्माण इकाई में आधुनिक मशीनरी और स्वच्छ गुणवत्ता मानकों का संगम।'
              : 'Precision engineering meets hygienic food-grade manufacturing standards at our Bhopal manufacturing unit in Trilanga.'
          }
        />

        <div className="mb-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-3xl bg-cream-warm border border-forest/15 shadow-sm flex items-start gap-4">
            <div className="p-3 rounded-2xl bg-forest text-cream shrink-0">
              <Cog className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-serif font-bold text-lg text-forest-dark">Automated Forming</h2>
              <p className="text-xs sm:text-sm text-ink-muted mt-1 leading-relaxed">
                High-speed forming machines ensuring accurate rim curling and uniform wall thickness.
              </p>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-cream-warm border border-forest/15 shadow-sm flex items-start gap-4">
            <div className="p-3 rounded-2xl bg-earth text-cream shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-serif font-bold text-lg text-forest-dark">Thermal Leak Testing</h2>
              <p className="text-xs sm:text-sm text-ink-muted mt-1 leading-relaxed">
                Random batch boiling water stress tests at 95°C to guarantee zero bottom or side leaks.
              </p>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-cream-warm border border-forest/15 shadow-sm flex items-start gap-4">
            <div className="p-3 rounded-2xl bg-leaf-dark text-cream shrink-0">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-serif font-bold text-lg text-forest-dark">Hygienic Packing</h2>
              <p className="text-xs sm:text-sm text-ink-muted mt-1 leading-relaxed">
                Dust-proof, moisture-barrier cartons packed under strict hygienic sanitization protocols.
              </p>
            </div>
          </div>
        </div>
      </div>

      <FactoryGallery locale={locale} dict={dict} />

      <div className="mt-16">
        <BulkOrderCTA dict={dict} />
      </div>
    </div>
  );
}
