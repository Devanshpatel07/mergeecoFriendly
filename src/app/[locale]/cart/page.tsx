import React from 'react';
import type { Metadata } from 'next';
import { getDictionary } from '@/lib/i18n';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CartView } from '@/components/cart/CartView';
import { buildPageMetadata } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const locale = (params.locale === 'hi' ? 'hi' : 'en') as 'en' | 'hi';
  return {
    ...buildPageMetadata({
      locale,
      path: '/cart',
      title: locale === 'hi' ? 'आपका कार्ट — मर्ज इको-फ्रेंडली' : 'Your Cart — Merge Eco-Friendly',
      description:
        locale === 'hi'
          ? 'चयनित पेपर कप और रोसेट उत्पादों की समीक्षा करें और व्हाट्सएप या ईमेल पर ऑर्डर भेजें।'
          : 'Review selected paper cups and Rosette products and send your order request via WhatsApp or email.',
    }),
    robots: {
      index: false,
      follow: true,
    },
  };
}

export default function CartPage({ params }: { params: { locale: string } }) {
  const locale = params.locale === 'hi' ? 'hi' : 'en';
  const dict = getDictionary(locale);

  return (
    <div className="py-12 md:py-16 bg-cream">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: dict.catalog.breadcrumbs.home, href: `/${locale}` },
            { label: dict.cart.title },
          ]}
        />

        <SectionHeading
          as="h1"
          badge={dict.nav.products}
          title={dict.cart.title}
          subtitle={dict.cart.unpricedNote}
        />

        <CartView locale={locale} dict={dict} mode="page" />
      </div>
    </div>
  );
}
