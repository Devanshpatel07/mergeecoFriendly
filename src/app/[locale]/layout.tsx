import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import '@/styles/globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { FloatingOrderBar } from '@/components/layout/FloatingOrderBar';
import { JsonLd } from '@/components/layout/JsonLd';
import { CartProvider } from '@/context/CartContext';
import { CartDrawer } from '@/components/cart/CartDrawer';
import { CartToast } from '@/components/cart/CartToast';
import { getDictionary, locales, type Locale } from '@/lib/i18n';
import { SITE_URL, getOrganizationJsonLd, getWebSiteJsonLd } from '@/lib/seo';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';

export const dynamicParams = false;

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const locale = params.locale || 'en';
  const isHindi = locale === 'hi';

  const title = isHindi
    ? 'मर्ज इको-फ्रेंडली प्रा. लि. — 250 मिली पेपर कप, रोसेट प्राकृतिक साबुन एवं मोमबत्तियां'
    : 'Merge Eco-Friendly Pvt. Ltd. — Paper Cups, Rosette Natural Soaps & Candles | Bhopal';

  const description = isHindi
    ? 'भोपाल की महिलाओं द्वारा संचालित पर्यावरण-अनुकूल विनिर्माण इकाई। पर्यावरण-अनुकूल 250 मिली फूड-ग्रेड पेपर कप, रोसेट हस्तनिर्मित साबुन और रोसेट सोया वैक्स मोमबत्तियां।'
    : 'Women-led eco-friendly manufacturing unit in Bhopal, India. Eco-friendly 250 ml food-grade paper cups, Rosette cold-process natural soaps, and Rosette soy wax candles.';

  return {
    title: {
      default: title,
      template: '%s | Merge Eco-Friendly Pvt. Ltd.',
    },
    description,
    keywords: [
      'paper cups manufacturer bhopal',
      '250 ml paper cup',
      'food grade paper cups india',
      'rosette handmade soaps bhopal',
      'rosette soy wax candles madhya pradesh',
      'women led manufacturing unit bhopal',
      'merge eco friendly pvt ltd',
      'eco friendly disposables',
      'eco friendly tableware bhopal',
      'paper cup wholesale madhya pradesh',
      'rosette candles india',
      'jasmonite home decor india',
      'bhopal paper cup factory',
      'पेपर कप निर्माता भोपाल',
      'रोसेट मोमबत्तियां',
    ],
    authors: [{ name: 'Merge Eco-Friendly Pvt. Ltd.' }],
    creator: 'Merge Eco-Friendly Pvt. Ltd.',
    publisher: 'Merge Eco-Friendly Pvt. Ltd.',
    metadataBase: new URL(SITE_URL),
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
    ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
      ? {
          verification: {
            google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
          },
        }
      : {}),
    openGraph: {
      type: 'website',
      locale: isHindi ? 'hi_IN' : 'en_IN',
      siteName: 'Merge Eco-Friendly Pvt. Ltd.',
    },
    twitter: {
      card: 'summary_large_image',
    },
    icons: {
      icon: [
        { url: '/favicon.ico' },
        { url: '/favicon.svg', type: 'image/svg+xml' },
        { url: '/assets/images/brand/logo-square.png' },
      ],
      apple: '/assets/images/brand/logo-180.png',
    },
  };
}

export default function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  if (!locales.includes(params.locale as Locale)) {
    notFound();
  }
  const locale = params.locale;
  const dict = getDictionary(locale);
  const organizationJsonLd = getOrganizationJsonLd();
  const webSiteJsonLd = getWebSiteJsonLd(locale);

  return (
    <html lang={locale}>
      <body className="min-h-screen flex flex-col bg-cream text-ink antialiased">
        <JsonLd data={organizationJsonLd} />
        <JsonLd data={webSiteJsonLd} />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 z-50 px-4 py-2 bg-forest text-cream rounded-md text-sm font-semibold shadow-lg"
        >
          Skip to main content
        </a>

        <CartProvider>
          <Header locale={locale} dict={dict} />
          <main id="main-content" className="flex-grow">
            {children}
          </main>
          <Footer locale={locale} dict={dict} />
          <FloatingOrderBar dict={dict} />
          <CartDrawer locale={locale} dict={dict} />
          <CartToast dict={dict} />
        </CartProvider>

        {Boolean(process.env.VERCEL) && (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        )}
      </body>
    </html>
  );
}
