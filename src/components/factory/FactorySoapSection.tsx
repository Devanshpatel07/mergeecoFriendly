import React from 'react';
import { Droplets } from 'lucide-react';
import { FactoryProductShowcaseSection } from '@/components/factory/FactoryProductShowcaseSection';
import { WHATSAPP_NUMBER } from '@/lib/whatsapp';
import type { Dictionary } from '@/lib/i18n';

interface FactorySoapSectionProps {
  locale: string;
  dict: Dictionary;
}

const INGREDIENTS_EN = [
  'Besan',
  'Masoor dal',
  'Coffee',
  'Haldi',
  'Mulethi',
  'Fitkari',
  'Rice flour',
  'Rose petals',
  'Multani mitti',
  'Coconut oil',
];

const INGREDIENTS_HI = [
  'बेसन',
  'मसूर दाल',
  'कॉफी',
  'हल्दी',
  'मुलेठी',
  'फिटकरी',
  'चावल का आटा',
  'गुलाब की पंखुड़ियाँ',
  'मुल्तानी मिट्टी',
  'नारियल तेल',
];

/** Soap production section aligned to the unified 2-column showcase card + table design. */
export function FactorySoapSection({ locale, dict }: FactorySoapSectionProps) {
  const isHi = locale === 'hi';
  const copy = dict.factorySections.soapShowcase;

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Hi, I am interested in Somya Sundar Handmade Soaps'
  )}`;

  const rows = [
    {
      key: 'glycerine',
      cells: [
        isHi ? 'ग्लिसरीन सोप' : 'Glycerine',
        isHi
          ? 'दैनिक कोमल त्वचा देखभाल और प्राकृतिक नमी के लिए हाइड्रेटिंग साबुन।'
          : 'Hydrating and gentle daily care bar crafted to nourish skin.',
      ],
    },
    {
      key: 'detan',
      cells: [
        isHi ? 'डी-टैन सोप' : 'De-Tan',
        isHi
          ? 'टैनिंग कम करने और त्वचा की रंगत निखारने के लिए प्राकृतिक एक्सफोलिएशन।'
          : 'Gentle botanical exfoliation to help remove tan and revive skin.',
      ],
    },
    {
      key: 'ubtan',
      cells: [
        isHi ? 'उबटन सोप' : 'Ubtan',
        isHi
          ? 'प्राकृतिक चमकती और मुलायम त्वचा के लिए पारंपरिक उबटन बार।'
          : 'Traditional herbal care for naturally glowing, smooth everyday skin.',
      ],
    },
    {
      key: 'rose',
      cells: [
        isHi ? 'रोज़ सोप (सौम्या सुंदर)' : 'Rose Soap (Somya Sundar)',
        isHi
          ? 'त्वचा को टोन करने और प्राकृतिक ताज़गी देने के लिए गुलाब की पंखुड़ियों से निर्मित।'
          : 'Made with rose petals to tone the skin and add natural freshness.',
      ],
    },
  ];

  return (
    <FactoryProductShowcaseSection
      id="handmade-soaps"
      badge={copy.badge}
      title={copy.title}
      subtitle={copy.subtitle}
      card={{
        image: '/assets/images/factory/rosette-soap-bar.webp',
        imageAlt: copy.cardImgAlt,
        imageIsCutout: true,
        statusPill: copy.statusNext,
        icon: Droplets,
        eyebrow: copy.cardEyebrow,
        heading: copy.cardHeading,
        description: copy.cardDesc,
        whatsappUrl,
        whatsappLabel: dict.factorySections.enquireWhatsapp,
      }}
      table={{
        heading: copy.tableHeading,
        columns: [
          { label: copy.colVariety },
          { label: copy.colBenefit },
        ],
        rows,
      }}
      callout={{
        title: copy.ingredientsTitle,
        text: copy.ingredientsIntro,
        badges: isHi ? INGREDIENTS_HI : INGREDIENTS_EN,
      }}
    />
  );
}
