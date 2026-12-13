import React from 'react';
import { Flame, Home } from 'lucide-react';
import { FactoryProductShowcaseSection } from '@/components/factory/FactoryProductShowcaseSection';
import { WHATSAPP_NUMBER } from '@/lib/whatsapp';
import type { Dictionary } from '@/lib/i18n';

interface FactoryRosetteSectionsProps {
  locale: string;
  dict: Dictionary;
}

/** Candles and Jasmonite Home Decor showcase sections in the same unified 2-column table layout. */
export function FactoryRosetteSections({ locale, dict }: FactoryRosetteSectionsProps) {
  const isHi = locale === 'hi';
  const candlesCopy = dict.factorySections.candlesShowcase;
  const decorCopy = dict.factorySections.decorShowcase;
  const waLabel = dict.factorySections.enquireWhatsapp;

  const candleRows = [
    {
      key: 'oval-purple',
      cells: [
        'Oval Tray Candle with Purple Roses',
        isHi ? 'फ्लोरल ओवल ट्रे' : 'Floral oval tray display',
      ],
    },
    {
      key: 'infinity',
      cells: [
        'Infinity Candle',
        isHi ? 'दो-बाती वाली सजावटी ट्रे' : 'Dual-wick silhouette tray',
      ],
    },
    {
      key: 'double-tray',
      cells: [
        'Double Tray Floral Candles',
        isHi ? 'क्रीम और पिंक फ्लोरल विकल्प' : 'Twin bowl tray (Cream & Pink)',
      ],
    },
    {
      key: '2027-candles',
      cells: [
        '2027 Number Candles',
        isHi ? 'टेराकोटा और पिंक फ्लोरल सेट' : '4-piece sculpted numerals',
      ],
    },
    {
      key: 'rose-pillar',
      cells: [
        'Rose Pillar Candle - Blush Pink',
        isHi ? 'हाथ से तराशी पिलर मोमबत्ती' : 'Sculpted rose petal pillar',
      ],
    },
    {
      key: 'seashell',
      cells: [
        'Seashell Floral Candles',
        isHi ? 'दो सीप-आकार की सजावटी जोड़ी' : 'Twin conch-shell decor pair',
      ],
    },
  ];

  const decorRows = [
    {
      key: 'starfish',
      cells: [
        'Rosette Starfish',
        isHi ? 'ट्रिंकेट ट्रे एवं ज्वैलरी होल्डर' : 'Trinket tray & jewellery holder',
        '12.6 × 7.7 × 2.6 cm',
      ],
    },
    {
      key: 'flower-box',
      cells: [
        'Rosette Flower Shape Storage Box',
        isHi ? 'ढक्कनदार स्टोरेज बॉक्स' : 'Lidded floral storage jar',
        '7.8 × 7.7 × 4.9 cm',
      ],
    },
    {
      key: 'oval-tray',
      cells: [
        'Rosette Oval Decoration Tray',
        isHi ? 'सजावटी डिस्प्ले ट्रे' : 'Display & vanity tray',
        '10 × 10.2 × 10 cm',
      ],
    },
    {
      key: 'double-mouth',
      cells: [
        'Rosette Double Mouth Decoration Tray',
        isHi ? 'टू-कंपार्टमेंट होल्डर' : 'Twin-bowl decor organizer',
        '18.1 × 8.8 × 3.7 cm',
      ],
    },
    {
      key: 'round-bubble',
      cells: [
        'Rosette Round Bubble Decoration Tray',
        isHi ? 'राउंड बबल कोस्टर / ट्रे' : 'Sculpted bubble accent tray',
        '12 × 2 cm',
      ],
    },
  ];

  return (
    <>
      <FactoryProductShowcaseSection
        id="candles-section"
        altBackground
        badge={candlesCopy.badge}
        title={candlesCopy.title}
        subtitle={candlesCopy.subtitle}
        card={{
          image: '/assets/images/categories/rosette-candles-cover.webp',
          imageAlt: candlesCopy.cardImgAlt,
          imageIsCutout: true,
          statusPill: dict.factorySections.specialty.candles.status,
          icon: Flame,
          eyebrow: candlesCopy.cardEyebrow,
          heading: candlesCopy.cardHeading,
          description: candlesCopy.cardDesc,
          catalogHref: `/${locale}/products/rosette/candles`,
          catalogLabel: candlesCopy.cardCta,
          whatsappUrl: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
            'Hi, I am interested in Handcrafted Decorative Candles'
          )}`,
          whatsappLabel: waLabel,
        }}
        table={{
          heading: candlesCopy.tableHeading,
          columns: [
            { label: candlesCopy.colProduct },
            { label: candlesCopy.colCategory },
          ],
          rows: candleRows,
        }}
        callout={{
          title: candlesCopy.calloutTitle,
          text: candlesCopy.calloutText,
        }}
      />

      <FactoryProductShowcaseSection
        id="jasmonite-section"
        badge={decorCopy.badge}
        title={decorCopy.title}
        subtitle={decorCopy.subtitle}
        card={{
          image: '/assets/images/categories/rosette-home-decor-cover.webp',
          imageAlt: decorCopy.cardImgAlt,
          imageIsCutout: true,
          statusPill: dict.factorySections.specialty.decor.status,
          icon: Home,
          eyebrow: decorCopy.cardEyebrow,
          heading: decorCopy.cardHeading,
          description: decorCopy.cardDesc,
          catalogHref: `/${locale}/products/rosette/home-decor`,
          catalogLabel: decorCopy.cardCta,
          whatsappUrl: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
            'Hi, I am interested in Handmade Jesmonite Home Decor'
          )}`,
          whatsappLabel: waLabel,
        }}
        table={{
          heading: decorCopy.tableHeading,
          columns: [
            { label: decorCopy.colPiece },
            { label: decorCopy.colUse },
            { label: decorCopy.colSize, nowrap: true },
          ],
          rows: decorRows,
        }}
        callout={{
          title: decorCopy.calloutTitle,
          text: decorCopy.calloutText,
        }}
      />
    </>
  );
}
